'use strict';
// Single-engine adapter for br-fgts-saque backed by CalculatorKit + CalculatorDescriptor.
// All statutory calculations (7-tier Caixa Saque-Aniversario, 8%/2% deposits, 40% fine,
// and 12-month compounding projection) execute deterministically in BigInt minor units.

const _ckRoot = typeof globalThis !== 'undefined' ? globalThis : this;
const _CK = (typeof module === 'object' && module.exports)
  ? require('./calc-kit.js')
  : _ckRoot.CalculatorKit;
const _DESC = (typeof module === 'object' && module.exports)
  ? require('./calc-descriptor.js')
  : _ckRoot.CalculatorDescriptor;

if (!_CK || !_DESC) {
  throw new Error('br-fgts-saque: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
}

const _engine = _CK.createCalculatorEngine(_DESC);

const LAW_META = Object.freeze({
  region: _DESC.LAW_META.region,
  taxYear: _DESC.LAW_META.taxYear,
  effectiveFrom: _DESC.LAW_META.effectiveFrom,
  effectiveTo: _DESC.LAW_META.effectiveTo,
  reviewDue: _DESC.LAW_META.reviewDue,
  authority: _DESC.LAW_META.authority,
  officialUrl: _DESC.LAW_META.officialUrl,
  timeZone: _DESC.LAW_META.timeZone
});

const STORAGE_KEYS = Object.freeze({
  stateV2: 'br-fgts-saque.state.v2',
  stateV1: 'br-fgts-saque.state.v1',
  lang: 'br-fgts-saque.language'
});

const DEFAULT_EVAL_DATE = '2026-06-01';
const HORIZON_MONTHS = 12;

const _tierSamples = Object.freeze([400, 800, 3000, 8000, 12500, 17500, 25000]);
const SAQUE_TIERS = Object.freeze(_DESC.params.br2026.saqueTierMeta.map((row, idx) => Object.freeze({
  tier: Number(row.tier),
  min: idx === 0 ? 0 : (Number(row.min) + 1) / 100,
  max: row.max === null ? Infinity : Number(row.max) / 100,
  rate: Number(row.rateBps) / 10000,
  fixed: Number(row.fixedCents) / 100,
  sample: _tierSamples[idx]
})));

const DEPOSIT_RATES = Object.freeze({
  clt8: Number(_DESC.params.br2026.depositRates.clt8.bps) / 10000,
  aprendiz2: Number(_DESC.params.br2026.depositRates.aprendiz2.bps) / 10000
});

const YIELD_RATES = Object.freeze({
  base: 0.045,
  profit: 0.069,
  none: 0
});

function roundCents(value) {
  return Math.round((Number.isFinite(value) ? value : 0) * 100) / 100;
}

function clamp(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function centsToDecimalString(centsInt) {
  const c = Math.max(0, Math.round(Number(centsInt) || 0));
  const whole = Math.floor(c / 100);
  const frac = String(c % 100).padStart(2, '0');
  return `${whole}.${frac}`;
}

function minorToBrl(val) {
  return Number(val) / 100;
}

function checkReviewDue(now = new Date()) {
  if (!LAW_META.reviewDue) return { due: false, localDate: null };
  return _CK.checkLawReviewDue(LAW_META, now);
}

function normalizeConfig(input = {}) {
  const balance = roundCents(clamp(input.balance, 0, 2000000, 8000));
  const salary = roundCents(clamp(input.salary, 0, 200000, 5000));
  const monthsToBirthday = Math.round(clamp(input.monthsToBirthday, 0, 12, 6));
  const depositMode = Object.hasOwn(DEPOSIT_RATES, input.depositMode) ? input.depositMode : 'clt8';
  const yieldMode = Object.hasOwn(YIELD_RATES, input.yieldMode) ? input.yieldMode : 'base';
  return { balance, salary, monthsToBirthday, depositMode, yieldMode };
}

function findSaqueTier(balance) {
  const b = roundCents(Math.max(0, Number(balance) || 0));
  for (const row of SAQUE_TIERS) {
    if (b <= row.max) return row;
  }
  return SAQUE_TIERS[SAQUE_TIERS.length - 1];
}

function evaluate(input, options) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, reason: 'invalid-input', errorField: null };
  }
  const evalDate = (options && options.evaluationDate !== undefined)
    ? options.evaluationDate
    : DEFAULT_EVAL_DATE;
  const res = _engine.evaluate(input, { evaluationDate: evalDate });
  if (!res || !res.actionsAllowed) {
    return {
      ok: false,
      reason: res?.reason || 'invalid-calculation',
      errorField: res?.errorField || null
    };
  }
  const out = {
    ok: true,
    ruleSetId: res.snapshot.ruleSetId,
    evaluationDate: res.snapshot.evaluationDate,
    reviewNotice: res.snapshot.reviewNotice
  };
  for (const [k, v] of Object.entries(res.snapshot.outputs)) {
    out[k] = typeof v === 'bigint' ? Number(v) : v;
  }
  return out;
}

function computeSaqueAniversario(balance) {
  const b = roundCents(Math.max(0, Number(balance) || 0));
  const clamped = Math.min(2000000, b);
  const res = _engine.evaluate({
    balance: centsToDecimalString(Math.round(clamped * 100)),
    salary: '0.00',
    monthsToBirthday: '0',
    depositMode: 'clt8',
    yieldMode: 'none'
  }, { evaluationDate: DEFAULT_EVAL_DATE });
  if (!res.actionsAllowed) {
    throw new Error(`FGTS calculation failed: ${res.reason}`);
  }
  const o = res.snapshot.outputs;
  const tierNum = Number(o.directSaqueTier);
  const tierMeta = SAQUE_TIERS[tierNum - 1];
  const withdrawal = minorToBrl(o.directSaqueCents);
  const remaining = minorToBrl(o.directRemainingCents);
  return {
    balance: clamped,
    tier: tierNum,
    rate: tierMeta.rate,
    fixed: tierMeta.fixed,
    withdrawal,
    remaining,
    effectiveRate: clamped > 0 ? withdrawal / clamped : 0
  };
}

function projectFgts(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const res = _engine.evaluate({
    balance: centsToDecimalString(Math.round(config.balance * 100)),
    salary: centsToDecimalString(Math.round(config.salary * 100)),
    monthsToBirthday: String(config.monthsToBirthday),
    depositMode: config.depositMode,
    yieldMode: config.yieldMode
  }, { evaluationDate: DEFAULT_EVAL_DATE });
  if (!res.actionsAllowed) {
    throw new Error(`FGTS projection failed: ${res.reason}`);
  }
  const o = res.snapshot.outputs;
  const depositRate = Number(o.depositRateBps) / 10000;
  const annualYield = YIELD_RATES[config.yieldMode];
  const monthlyRate = annualYield > 0 ? Math.pow(1 + annualYield, 1 / 12) - 1 : 0;
  const birthdayBalance = minorToBrl(o.birthdayBalanceCents);
  const tierNum = Number(o.saqueTier);
  const withdrawal = minorToBrl(o.saqueWithdrawalCents);
  const remaining = minorToBrl(o.saqueRemainingCents);

  const rescisaoPoints = [];
  const aniversarioPoints = [];
  for (let m = 0; m <= HORIZON_MONTHS; m++) {
    rescisaoPoints.push({ month: m, balance: minorToBrl(o[`rBal${m}`]) });
    aniversarioPoints.push({ month: m, balance: minorToBrl(o[`aBal${m}`]) });
  }

  return {
    config,
    depositRate,
    annualYield,
    monthlyRate,
    monthlyDeposit: minorToBrl(o.monthlyDepositCents),
    birthdayBalance,
    totalDepositToBirthday: minorToBrl(o.totalDepositToBirthdayCents),
    totalInterestToBirthday: minorToBrl(o.totalInterestToBirthdayCents),
    saque: {
      balance: birthdayBalance,
      tier: tierNum,
      rate: Number(o.saqueRateBps) / 10000,
      fixed: minorToBrl(o.saqueFixedCents),
      withdrawal,
      remaining,
      effectiveRate: birthdayBalance > 0 ? withdrawal / birthdayBalance : 0
    },
    fine40: minorToBrl(o.fine40Cents),
    rescisaoEnd12: minorToBrl(o.rescisaoEnd12Cents),
    aniversarioEnd12: minorToBrl(o.aniversarioEnd12Cents),
    rescisaoPoints,
    aniversarioPoints
  };
}

function isValidV2Record(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return false;
  if (obj.schemaVersion !== 2) return false;
  if (typeof obj.balance !== 'number' || !Number.isFinite(obj.balance) || obj.balance < 0 || obj.balance > 2000000) return false;
  if (typeof obj.salary !== 'number' || !Number.isFinite(obj.salary) || obj.salary < 0 || obj.salary > 200000) return false;
  if (!Number.isInteger(obj.monthsToBirthday) || obj.monthsToBirthday < 0 || obj.monthsToBirthday > 12) return false;
  if (!Object.hasOwn(DEPOSIT_RATES, obj.depositMode)) return false;
  if (!Object.hasOwn(YIELD_RATES, obj.yieldMode)) return false;
  return true;
}

function toV2Record(cfg) {
  const n = normalizeConfig(cfg);
  return {
    schemaVersion: 2,
    balance: n.balance,
    salary: n.salary,
    monthsToBirthday: n.monthsToBirthday,
    depositMode: n.depositMode,
    yieldMode: n.yieldMode
  };
}

function toV1Record(cfg) {
  const n = normalizeConfig(cfg);
  return {
    schemaVersion: 1,
    balance: n.balance,
    salary: n.salary,
    monthsToBirthday: n.monthsToBirthday,
    depositMode: n.depositMode,
    yieldMode: n.yieldMode
  };
}

// Non-destructive v1 -> v2 migration: never overwrites corrupt or future-schema v2 entries,
// keeps legacy v1 untouched during migration, and verifies write via read-back.
function migrateState(storage, defaults = {}) {
  const fallback = normalizeConfig(defaults);
  if (!storage || typeof storage.getItem !== 'function') {
    return { status: 'empty', config: fallback, migrated: false };
  }
  let existingV2Raw = null;
  try { existingV2Raw = storage.getItem(STORAGE_KEYS.stateV2); } catch {
    return { status: 'storage-read-error', config: fallback, migrated: false };
  }
  if (existingV2Raw !== null) {
    let parsedV2;
    try { parsedV2 = JSON.parse(existingV2Raw); } catch {
      return { status: 'corrupt-v2-preserved', config: fallback, migrated: false };
    }
    if (typeof parsedV2?.schemaVersion === 'number' && parsedV2.schemaVersion > 2) {
      return { status: 'unsupported-future-schema-preserved', config: fallback, migrated: false };
    }
    if (isValidV2Record(parsedV2)) {
      return { status: 'already-v2', config: normalizeConfig(parsedV2), migrated: false };
    }
    return { status: 'invalid-v2-preserved', config: fallback, migrated: false };
  }

  let rawV1 = null;
  try { rawV1 = storage.getItem(STORAGE_KEYS.stateV1); } catch {
    return { status: 'storage-read-error', config: fallback, migrated: false };
  }
  if (rawV1 === null) {
    return { status: 'empty', config: fallback, migrated: false };
  }
  let parsedV1;
  try { parsedV1 = JSON.parse(rawV1); } catch {
    return { status: 'invalid-v1-preserved', config: fallback, migrated: false };
  }
  if (!parsedV1 || typeof parsedV1 !== 'object' || Array.isArray(parsedV1)) {
    return { status: 'invalid-v1-preserved', config: fallback, migrated: false };
  }
  const candidateV2 = toV2Record(parsedV1);
  if (!isValidV2Record(candidateV2)) {
    return { status: 'validation-failed-preserved', config: fallback, migrated: false };
  }
  const serialized = JSON.stringify(candidateV2);
  try {
    storage.setItem(STORAGE_KEYS.stateV2, serialized);
    const back = storage.getItem(STORAGE_KEYS.stateV2);
    if (back !== serialized) {
      return { status: 'readback-mismatch-preserved', config: normalizeConfig(candidateV2), migrated: false };
    }
  } catch {
    return { status: 'storage-write-error-preserved', config: normalizeConfig(candidateV2), migrated: false };
  }
  return { status: 'migrated', config: normalizeConfig(candidateV2), migrated: true };
}

function saveStateDual(storage, cfg) {
  if (!storage || typeof storage.setItem !== 'function') return;
  const v2 = toV2Record(cfg);
  const v1 = toV1Record(cfg);
  try {
    storage.setItem(STORAGE_KEYS.stateV2, JSON.stringify(v2));
    storage.setItem(STORAGE_KEYS.stateV1, JSON.stringify(v1));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

if (typeof module === 'object' && module.exports) {
  module.exports = {
    LAW_META,
    STORAGE_KEYS,
    DEFAULT_EVAL_DATE,
    SAQUE_TIERS,
    DEPOSIT_RATES,
    YIELD_RATES,
    HORIZON_MONTHS,
    roundCents,
    checkReviewDue,
    normalizeConfig,
    findSaqueTier,
    evaluate,
    computeSaqueAniversario,
    projectFgts,
    isValidV2Record,
    toV2Record,
    toV1Record,
    migrateState,
    saveStateDual
  };
}
