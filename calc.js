'use strict';

// Official 7-tier Caixa Economica Federal / Law 8.036/1990 Saque-Aniversario table.
const SAQUE_TIERS = Object.freeze([
  Object.freeze({ tier: 1, min: 0,        max: 500,      rate: 0.50, fixed: 0,    sample: 400 }),
  Object.freeze({ tier: 2, min: 500.01,   max: 1000,     rate: 0.40, fixed: 50,   sample: 800 }),
  Object.freeze({ tier: 3, min: 1000.01,  max: 5000,     rate: 0.30, fixed: 150,  sample: 3000 }),
  Object.freeze({ tier: 4, min: 5000.01,  max: 10000,    rate: 0.20, fixed: 650,  sample: 8000 }),
  Object.freeze({ tier: 5, min: 10000.01, max: 15000,    rate: 0.15, fixed: 1150, sample: 12500 }),
  Object.freeze({ tier: 6, min: 15000.01, max: 20000,    rate: 0.10, fixed: 1900, sample: 17500 }),
  Object.freeze({ tier: 7, min: 20000.01, max: Infinity, rate: 0.05, fixed: 2900, sample: 25000 })
]);

const DEPOSIT_RATES = Object.freeze({
  clt8: 0.08,
  aprendiz2: 0.02
});

// Effective annual FGTS yield references:
// - base: TR (~1.45%) + 3.00% a.a. ~= 4.50% a.a.
// - profit: TR + 3% + annual profit distribution (2025/2026 official 6.90% a.a.)
// - none: 0% nominal (deposits only)
const YIELD_RATES = Object.freeze({
  base: 0.045,
  profit: 0.069,
  none: 0
});

const HORIZON_MONTHS = 12;

function roundCents(value) {
  return Math.round((Number.isFinite(value) ? value : 0) * 100) / 100;
}

function clamp(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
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

function computeSaqueAniversario(balance) {
  const b = roundCents(Math.max(0, Number(balance) || 0));
  const tier = findSaqueTier(b);
  if (b <= 0) {
    return {
      balance: 0,
      tier: tier.tier,
      rate: tier.rate,
      fixed: tier.fixed,
      withdrawal: 0,
      remaining: 0,
      effectiveRate: 0
    };
  }
  const rawWithdrawal = roundCents(b * tier.rate + tier.fixed);
  const withdrawal = Math.min(b, rawWithdrawal);
  const remaining = roundCents(Math.max(0, b - withdrawal));
  const effectiveRate = b > 0 ? withdrawal / b : 0;
  return {
    balance: b,
    tier: tier.tier,
    rate: tier.rate,
    fixed: tier.fixed,
    withdrawal,
    remaining,
    effectiveRate
  };
}

function projectFgts(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const depositRate = DEPOSIT_RATES[config.depositMode];
  const annualYield = YIELD_RATES[config.yieldMode];
  const monthlyRate = annualYield > 0 ? Math.pow(1 + annualYield, 1 / 12) - 1 : 0;
  const monthlyDeposit = roundCents(config.salary * depositRate);

  const m = config.monthsToBirthday;
  const rescisaoPoints = [{ month: 0, balance: config.balance }];
  let rBal = config.balance;
  let totalInterestToBirthday = 0;
  let totalDepositToBirthday = 0;

  for (let month = 1; month <= HORIZON_MONTHS; month++) {
    const interest = roundCents(rBal * monthlyRate);
    rBal = roundCents(rBal + interest + monthlyDeposit);
    rescisaoPoints.push({ month, balance: rBal });
    if (month <= m) {
      totalInterestToBirthday = roundCents(totalInterestToBirthday + interest);
      totalDepositToBirthday = roundCents(totalDepositToBirthday + monthlyDeposit);
    }
  }

  const birthdayBalance = rescisaoPoints[m].balance;
  const saque = computeSaqueAniversario(birthdayBalance);

  // Saque-Aniversario curve: identical until birthday month, drops by withdrawal at month m, then grows.
  const aniversarioPoints = [{ month: 0, balance: m === 0 ? saque.remaining : config.balance }];
  let aBal = m === 0 ? saque.remaining : config.balance;

  for (let month = 1; month <= HORIZON_MONTHS; month++) {
    const interest = roundCents(aBal * monthlyRate);
    aBal = roundCents(aBal + interest + monthlyDeposit);
    if (month === m) {
      aBal = saque.remaining;
    }
    aniversarioPoints.push({ month, balance: aBal });
  }

  const fine40 = roundCents(birthdayBalance * 0.40);
  const rescisaoEnd12 = rescisaoPoints[HORIZON_MONTHS].balance;
  const aniversarioEnd12 = aniversarioPoints[HORIZON_MONTHS].balance;

  return {
    config,
    depositRate,
    annualYield,
    monthlyRate,
    monthlyDeposit,
    birthdayBalance,
    totalDepositToBirthday,
    totalInterestToBirthday,
    saque,
    fine40,
    rescisaoEnd12,
    aniversarioEnd12,
    rescisaoPoints,
    aniversarioPoints
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    SAQUE_TIERS,
    DEPOSIT_RATES,
    YIELD_RATES,
    HORIZON_MONTHS,
    roundCents,
    normalizeConfig,
    findSaqueTier,
    computeSaqueAniversario,
    projectFgts
  };
}
