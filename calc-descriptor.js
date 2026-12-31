'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "br-fgts-saque",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "BR",
    "jurisdiction": "BR-Federal",
    "taxYear": 2026,
    "effectiveFrom": "2020-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Caixa Econômica Federal / Ministério do Trabalho (Lei nº 8.036/1990 & Lei nº 13.932/2019)",
    "officialUrl": "https://www.fgts.gov.br/Pages/sou-trabalhador/saque-aniversario.aspx",
    "checkedAt": "2026-12-31",
    "timeZone": "America/Sao_Paulo",
    "sources": [
      "Caixa Econômica Federal — Saque-Aniversário do FGTS (7-tier table, S1)",
      "Lei nº 8.036/1990 & Lei nº 13.932/2019 — 8% CLT deposit, 40% dismissal fine (S2)",
      "Caixa Manual FGTS Movimentação da Conta Vinculada v25 (§9.2, effective 2025-03-05)"
    ],
    "exclusions": [
      "Excludes bank anticipation loan (antecipação) interest and fees",
      "Actual TR and annual FGTS profit-distribution coefficients vary by fiscal year"
    ],
    "assumptions": [
      "Deposits use 8% CLT (2% Jovem Aprendiz option); amounts rounded half-up to 2 decimal places (BRL cents)",
      "Tier 7 applies above R$ 20,000.00 (5% + R$ 2,900.00); R$ 20,000.01 treated as Tier 7 per fgts.gov.br"
    ]
  },
  "ruleSets": [
    {
      "id": "br-fgts-2020-2026",
      "from": "2020-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "br2026"
    }
  ],
  "format": {
    "currency": "BRL",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "balance",
      "type": "money",
      "min": "0",
      "max": "200000000",
      "default": "8000.00",
      "slider": true,
      "privacy": "private",
      "required": true
    },
    {
      "id": "salary",
      "type": "money",
      "min": "0",
      "max": "20000000",
      "default": "5000.00",
      "privacy": "private",
      "required": true
    },
    {
      "id": "monthsToBirthday",
      "type": "integer",
      "min": "0",
      "max": "12",
      "default": "6",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "depositMode",
      "type": "enum",
      "options": [
        "clt8",
        "aprendiz2"
      ],
      "default": "clt8",
      "privacy": "private",
      "required": true
    },
    {
      "id": "yieldMode",
      "type": "enum",
      "options": [
        "base",
        "profit",
        "none"
      ],
      "default": "base",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "default-clt8-8k",
      "kind": "synthetic",
      "values": {
        "balance": "8000.00",
        "salary": "5000.00",
        "monthsToBirthday": "6",
        "depositMode": "clt8",
        "yieldMode": "base"
      }
    },
    {
      "id": "aprendiz-2pct-1k",
      "kind": "synthetic",
      "values": {
        "balance": "1000.00",
        "salary": "1500.00",
        "monthsToBirthday": "12",
        "depositMode": "aprendiz2",
        "yieldMode": "profit"
      }
    }
  ],
  "params": {
    "br2026": {
      "maxBalanceCents": "200000000",
      "maxSalaryCents": "20000000",
      "fineRateBps": "4000",
      "yieldDen": "1000000000000000000000000",
      "depositRates": {
        "clt8": {
          "bps": "800"
        },
        "aprendiz2": {
          "bps": "200"
        }
      },
      "yieldMonthlyFactors": {
        "base": {
          "factor": "1003674809400436766676274"
        },
        "profit": {
          "factor": "1005575789844287715122639"
        },
        "none": {
          "factor": "1000000000000000000000000"
        }
      },
      "saqueTiers": [
        {
          "upTo": "50000",
          "rateNum": "5000",
          "fixedMinor": "0"
        },
        {
          "upTo": "100000",
          "rateNum": "4000",
          "fixedMinor": "5000"
        },
        {
          "upTo": "500000",
          "rateNum": "3000",
          "fixedMinor": "15000"
        },
        {
          "upTo": "1000000",
          "rateNum": "2000",
          "fixedMinor": "65000"
        },
        {
          "upTo": "1500000",
          "rateNum": "1500",
          "fixedMinor": "115000"
        },
        {
          "upTo": "2000000",
          "rateNum": "1000",
          "fixedMinor": "190000"
        },
        {
          "upTo": null,
          "rateNum": "500",
          "fixedMinor": "290000"
        }
      ],
      "saqueTierMeta": [
        {
          "min": "0",
          "max": "50000",
          "tier": "1",
          "rateBps": "5000",
          "fixedCents": "0"
        },
        {
          "min": "50000",
          "minInclusive": false,
          "max": "100000",
          "tier": "2",
          "rateBps": "4000",
          "fixedCents": "5000"
        },
        {
          "min": "100000",
          "minInclusive": false,
          "max": "500000",
          "tier": "3",
          "rateBps": "3000",
          "fixedCents": "15000"
        },
        {
          "min": "500000",
          "minInclusive": false,
          "max": "1000000",
          "tier": "4",
          "rateBps": "2000",
          "fixedCents": "65000"
        },
        {
          "min": "1000000",
          "minInclusive": false,
          "max": "1500000",
          "tier": "5",
          "rateBps": "1500",
          "fixedCents": "115000"
        },
        {
          "min": "1500000",
          "minInclusive": false,
          "max": "2000000",
          "tier": "6",
          "rateBps": "1000",
          "fixedCents": "190000"
        },
        {
          "min": "2000000",
          "minInclusive": false,
          "max": null,
          "tier": "7",
          "rateBps": "500",
          "fixedCents": "290000"
        }
      ]
    }
  },
  "nodes": [
    {
      "id": "checkedBalance",
      "op": "round.clamp",
      "args": [
        "$in.balance"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxBalanceCents",
      "errorField": "balance"
    },
    {
      "id": "checkedSalary",
      "op": "round.clamp",
      "args": [
        "$in.salary"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxSalaryCents",
      "errorField": "salary"
    },
    {
      "id": "checkedMonths",
      "op": "round.clamp",
      "args": [
        "$in.monthsToBirthday"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": {
        "int": "12"
      },
      "errorField": "monthsToBirthday"
    },
    {
      "id": "depositRateBps",
      "op": "lookup.exact",
      "args": [
        "$p.depositRates",
        "$in.depositMode"
      ],
      "field": "bps"
    },
    {
      "id": "growthFactor",
      "op": "lookup.exact",
      "args": [
        "$p.yieldMonthlyFactors",
        "$in.yieldMode"
      ],
      "field": "factor"
    },
    {
      "id": "monthlyDepositCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedSalary",
        "$n.depositRateBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "directSaqueRaw",
      "op": "tier.whole",
      "args": [
        "$n.checkedBalance",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP",
      "errorField": "balance"
    },
    {
      "id": "directSaqueCents",
      "op": "math.min",
      "args": [
        "$n.checkedBalance",
        "$n.directSaqueRaw"
      ]
    },
    {
      "id": "directRemainingCents",
      "op": "math.sub",
      "args": [
        "$n.checkedBalance",
        "$n.directSaqueCents"
      ]
    },
    {
      "id": "directFine40Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedBalance",
        "$p.fineRateBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "directSaqueTier",
      "op": "lookup.range",
      "args": [
        "$p.saqueTierMeta",
        "$n.checkedBalance"
      ],
      "field": "tier"
    },
    {
      "id": "rGrow1",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedBalance",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal1",
      "op": "math.add",
      "args": [
        "$n.rGrow1",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow2",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal1",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal2",
      "op": "math.add",
      "args": [
        "$n.rGrow2",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow3",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal2",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal3",
      "op": "math.add",
      "args": [
        "$n.rGrow3",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow4",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal3",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal4",
      "op": "math.add",
      "args": [
        "$n.rGrow4",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow5",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal4",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal5",
      "op": "math.add",
      "args": [
        "$n.rGrow5",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow6",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal5",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal6",
      "op": "math.add",
      "args": [
        "$n.rGrow6",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow7",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal6",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal7",
      "op": "math.add",
      "args": [
        "$n.rGrow7",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow8",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal7",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal8",
      "op": "math.add",
      "args": [
        "$n.rGrow8",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow9",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal9",
      "op": "math.add",
      "args": [
        "$n.rGrow9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow10",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal10",
      "op": "math.add",
      "args": [
        "$n.rGrow10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow11",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal11",
      "op": "math.add",
      "args": [
        "$n.rGrow11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "rGrow12",
      "op": "math.mulDivRound",
      "args": [
        "$n.rBal11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rBal12",
      "op": "math.add",
      "args": [
        "$n.rGrow12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "sqM0",
      "op": "tier.whole",
      "args": [
        "$n.checkedBalance",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM0",
      "op": "math.sub",
      "args": [
        "$n.checkedBalance",
        "$n.sqM0"
      ]
    },
    {
      "id": "sqM1",
      "op": "tier.whole",
      "args": [
        "$n.rBal1",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM1",
      "op": "math.sub",
      "args": [
        "$n.rBal1",
        "$n.sqM1"
      ]
    },
    {
      "id": "sqM2",
      "op": "tier.whole",
      "args": [
        "$n.rBal2",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM2",
      "op": "math.sub",
      "args": [
        "$n.rBal2",
        "$n.sqM2"
      ]
    },
    {
      "id": "sqM3",
      "op": "tier.whole",
      "args": [
        "$n.rBal3",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM3",
      "op": "math.sub",
      "args": [
        "$n.rBal3",
        "$n.sqM3"
      ]
    },
    {
      "id": "sqM4",
      "op": "tier.whole",
      "args": [
        "$n.rBal4",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM4",
      "op": "math.sub",
      "args": [
        "$n.rBal4",
        "$n.sqM4"
      ]
    },
    {
      "id": "sqM5",
      "op": "tier.whole",
      "args": [
        "$n.rBal5",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM5",
      "op": "math.sub",
      "args": [
        "$n.rBal5",
        "$n.sqM5"
      ]
    },
    {
      "id": "sqM6",
      "op": "tier.whole",
      "args": [
        "$n.rBal6",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM6",
      "op": "math.sub",
      "args": [
        "$n.rBal6",
        "$n.sqM6"
      ]
    },
    {
      "id": "sqM7",
      "op": "tier.whole",
      "args": [
        "$n.rBal7",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM7",
      "op": "math.sub",
      "args": [
        "$n.rBal7",
        "$n.sqM7"
      ]
    },
    {
      "id": "sqM8",
      "op": "tier.whole",
      "args": [
        "$n.rBal8",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM8",
      "op": "math.sub",
      "args": [
        "$n.rBal8",
        "$n.sqM8"
      ]
    },
    {
      "id": "sqM9",
      "op": "tier.whole",
      "args": [
        "$n.rBal9",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM9",
      "op": "math.sub",
      "args": [
        "$n.rBal9",
        "$n.sqM9"
      ]
    },
    {
      "id": "sqM10",
      "op": "tier.whole",
      "args": [
        "$n.rBal10",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM10",
      "op": "math.sub",
      "args": [
        "$n.rBal10",
        "$n.sqM10"
      ]
    },
    {
      "id": "sqM11",
      "op": "tier.whole",
      "args": [
        "$n.rBal11",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM11",
      "op": "math.sub",
      "args": [
        "$n.rBal11",
        "$n.sqM11"
      ]
    },
    {
      "id": "sqM12",
      "op": "tier.whole",
      "args": [
        "$n.rBal12",
        "$p.saqueTiers"
      ],
      "rateDenominator": 10000,
      "thresholdScale": 1,
      "rounding": "HALF_UP"
    },
    {
      "id": "remM12",
      "op": "math.sub",
      "args": [
        "$n.rBal12",
        "$n.sqM12"
      ]
    },
    {
      "id": "mGt0",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "aBal0",
      "op": "logic.if",
      "args": [
        "$n.mGt0",
        "$n.checkedBalance",
        "$n.remM0"
      ]
    },
    {
      "id": "aG0_1",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM0",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_1",
      "op": "math.add",
      "args": [
        "$n.aG0_1",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS1CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS1SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS1CmpRoot",
        "$n.aP0_1",
        "$n.remM1"
      ]
    },
    {
      "id": "mGt1",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aBal1",
      "op": "logic.if",
      "args": [
        "$n.mGt1",
        "$n.rBal1",
        "$n.aS1SelRoot"
      ]
    },
    {
      "id": "aG0_2",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_1",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_2",
      "op": "math.add",
      "args": [
        "$n.aG0_2",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_2",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM1",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_2",
      "op": "math.add",
      "args": [
        "$n.aG1_2",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS2CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS2CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS2SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS2CmpRootL",
        "$n.aP0_2",
        "$n.aP1_2"
      ]
    },
    {
      "id": "aS2SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS2CmpRoot",
        "$n.aS2SelRootL",
        "$n.remM2"
      ]
    },
    {
      "id": "mGt2",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aBal2",
      "op": "logic.if",
      "args": [
        "$n.mGt2",
        "$n.rBal2",
        "$n.aS2SelRoot"
      ]
    },
    {
      "id": "aG0_3",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_2",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_3",
      "op": "math.add",
      "args": [
        "$n.aG0_3",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_3",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_2",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_3",
      "op": "math.add",
      "args": [
        "$n.aG1_3",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_3",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM2",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_3",
      "op": "math.add",
      "args": [
        "$n.aG2_3",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS3CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS3CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS3SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS3CmpRootL",
        "$n.aP0_3",
        "$n.aP1_3"
      ]
    },
    {
      "id": "aS3CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS3SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS3CmpRootR",
        "$n.aP2_3",
        "$n.remM3"
      ]
    },
    {
      "id": "aS3SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS3CmpRoot",
        "$n.aS3SelRootL",
        "$n.aS3SelRootR"
      ]
    },
    {
      "id": "mGt3",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aBal3",
      "op": "logic.if",
      "args": [
        "$n.mGt3",
        "$n.rBal3",
        "$n.aS3SelRoot"
      ]
    },
    {
      "id": "aG0_4",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_3",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_4",
      "op": "math.add",
      "args": [
        "$n.aG0_4",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_4",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_3",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_4",
      "op": "math.add",
      "args": [
        "$n.aG1_4",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_4",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP2_3",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_4",
      "op": "math.add",
      "args": [
        "$n.aG2_4",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG3_4",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM3",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP3_4",
      "op": "math.add",
      "args": [
        "$n.aG3_4",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS4CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS4CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS4CmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS4SelRootLL",
      "op": "logic.if",
      "args": [
        "$n.aS4CmpRootLL",
        "$n.aP0_4",
        "$n.aP1_4"
      ]
    },
    {
      "id": "aS4SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS4CmpRootL",
        "$n.aS4SelRootLL",
        "$n.aP2_4"
      ]
    },
    {
      "id": "aS4CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aS4SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS4CmpRootR",
        "$n.aP3_4",
        "$n.remM4"
      ]
    },
    {
      "id": "aS4SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS4CmpRoot",
        "$n.aS4SelRootL",
        "$n.aS4SelRootR"
      ]
    },
    {
      "id": "mGt4",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aBal4",
      "op": "logic.if",
      "args": [
        "$n.mGt4",
        "$n.rBal4",
        "$n.aS4SelRoot"
      ]
    },
    {
      "id": "aG0_5",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_4",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_5",
      "op": "math.add",
      "args": [
        "$n.aG0_5",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_5",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_4",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_5",
      "op": "math.add",
      "args": [
        "$n.aG1_5",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_5",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP2_4",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_5",
      "op": "math.add",
      "args": [
        "$n.aG2_5",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG3_5",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP3_4",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP3_5",
      "op": "math.add",
      "args": [
        "$n.aG3_5",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG4_5",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM4",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP4_5",
      "op": "math.add",
      "args": [
        "$n.aG4_5",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS5CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS5CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS5CmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS5SelRootLL",
      "op": "logic.if",
      "args": [
        "$n.aS5CmpRootLL",
        "$n.aP0_5",
        "$n.aP1_5"
      ]
    },
    {
      "id": "aS5SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS5CmpRootL",
        "$n.aS5SelRootLL",
        "$n.aP2_5"
      ]
    },
    {
      "id": "aS5CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "aS5CmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aS5SelRootRL",
      "op": "logic.if",
      "args": [
        "$n.aS5CmpRootRL",
        "$n.aP3_5",
        "$n.aP4_5"
      ]
    },
    {
      "id": "aS5SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS5CmpRootR",
        "$n.aS5SelRootRL",
        "$n.remM5"
      ]
    },
    {
      "id": "aS5SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS5CmpRoot",
        "$n.aS5SelRootL",
        "$n.aS5SelRootR"
      ]
    },
    {
      "id": "mGt5",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "aBal5",
      "op": "logic.if",
      "args": [
        "$n.mGt5",
        "$n.rBal5",
        "$n.aS5SelRoot"
      ]
    },
    {
      "id": "aG0_6",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_5",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_6",
      "op": "math.add",
      "args": [
        "$n.aG0_6",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_6",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_5",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_6",
      "op": "math.add",
      "args": [
        "$n.aG1_6",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_6",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP2_5",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_6",
      "op": "math.add",
      "args": [
        "$n.aG2_6",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG3_6",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP3_5",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP3_6",
      "op": "math.add",
      "args": [
        "$n.aG3_6",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG4_6",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP4_5",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP4_6",
      "op": "math.add",
      "args": [
        "$n.aG4_6",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG5_6",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM5",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP5_6",
      "op": "math.add",
      "args": [
        "$n.aG5_6",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS6CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aS6CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS6CmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS6SelRootLL",
      "op": "logic.if",
      "args": [
        "$n.aS6CmpRootLL",
        "$n.aP0_6",
        "$n.aP1_6"
      ]
    },
    {
      "id": "aS6CmpRootLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS6SelRootLR",
      "op": "logic.if",
      "args": [
        "$n.aS6CmpRootLR",
        "$n.aP2_6",
        "$n.aP3_6"
      ]
    },
    {
      "id": "aS6SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS6CmpRootL",
        "$n.aS6SelRootLL",
        "$n.aS6SelRootLR"
      ]
    },
    {
      "id": "aS6CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "aS6CmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "aS6SelRootRL",
      "op": "logic.if",
      "args": [
        "$n.aS6CmpRootRL",
        "$n.aP4_6",
        "$n.aP5_6"
      ]
    },
    {
      "id": "aS6SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS6CmpRootR",
        "$n.aS6SelRootRL",
        "$n.remM6"
      ]
    },
    {
      "id": "aS6SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS6CmpRoot",
        "$n.aS6SelRootL",
        "$n.aS6SelRootR"
      ]
    },
    {
      "id": "mGt6",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "aBal6",
      "op": "logic.if",
      "args": [
        "$n.mGt6",
        "$n.rBal6",
        "$n.aS6SelRoot"
      ]
    },
    {
      "id": "aG0_7",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_6",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_7",
      "op": "math.add",
      "args": [
        "$n.aG0_7",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_7",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_6",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_7",
      "op": "math.add",
      "args": [
        "$n.aG1_7",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_7",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP2_6",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_7",
      "op": "math.add",
      "args": [
        "$n.aG2_7",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG3_7",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP3_6",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP3_7",
      "op": "math.add",
      "args": [
        "$n.aG3_7",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG4_7",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP4_6",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP4_7",
      "op": "math.add",
      "args": [
        "$n.aG4_7",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG5_7",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP5_6",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP5_7",
      "op": "math.add",
      "args": [
        "$n.aG5_7",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG6_7",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM6",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP6_7",
      "op": "math.add",
      "args": [
        "$n.aG6_7",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS7CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aS7CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS7CmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS7SelRootLL",
      "op": "logic.if",
      "args": [
        "$n.aS7CmpRootLL",
        "$n.aP0_7",
        "$n.aP1_7"
      ]
    },
    {
      "id": "aS7CmpRootLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS7SelRootLR",
      "op": "logic.if",
      "args": [
        "$n.aS7CmpRootLR",
        "$n.aP2_7",
        "$n.aP3_7"
      ]
    },
    {
      "id": "aS7SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS7CmpRootL",
        "$n.aS7SelRootLL",
        "$n.aS7SelRootLR"
      ]
    },
    {
      "id": "aS7CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "aS7CmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "aS7SelRootRL",
      "op": "logic.if",
      "args": [
        "$n.aS7CmpRootRL",
        "$n.aP4_7",
        "$n.aP5_7"
      ]
    },
    {
      "id": "aS7CmpRootRR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "aS7SelRootRR",
      "op": "logic.if",
      "args": [
        "$n.aS7CmpRootRR",
        "$n.aP6_7",
        "$n.remM7"
      ]
    },
    {
      "id": "aS7SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS7CmpRootR",
        "$n.aS7SelRootRL",
        "$n.aS7SelRootRR"
      ]
    },
    {
      "id": "aS7SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS7CmpRoot",
        "$n.aS7SelRootL",
        "$n.aS7SelRootR"
      ]
    },
    {
      "id": "mGt7",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "aBal7",
      "op": "logic.if",
      "args": [
        "$n.mGt7",
        "$n.rBal7",
        "$n.aS7SelRoot"
      ]
    },
    {
      "id": "aG0_8",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_7",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_8",
      "op": "math.add",
      "args": [
        "$n.aG0_8",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_8",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_7",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_8",
      "op": "math.add",
      "args": [
        "$n.aG1_8",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_8",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP2_7",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_8",
      "op": "math.add",
      "args": [
        "$n.aG2_8",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG3_8",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP3_7",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP3_8",
      "op": "math.add",
      "args": [
        "$n.aG3_8",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG4_8",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP4_7",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP4_8",
      "op": "math.add",
      "args": [
        "$n.aG4_8",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG5_8",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP5_7",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP5_8",
      "op": "math.add",
      "args": [
        "$n.aG5_8",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG6_8",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP6_7",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP6_8",
      "op": "math.add",
      "args": [
        "$n.aG6_8",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG7_8",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM7",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP7_8",
      "op": "math.add",
      "args": [
        "$n.aG7_8",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS8CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "aS8CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS8CmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS8CmpRootLLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS8SelRootLLL",
      "op": "logic.if",
      "args": [
        "$n.aS8CmpRootLLL",
        "$n.aP0_8",
        "$n.aP1_8"
      ]
    },
    {
      "id": "aS8SelRootLL",
      "op": "logic.if",
      "args": [
        "$n.aS8CmpRootLL",
        "$n.aS8SelRootLLL",
        "$n.aP2_8"
      ]
    },
    {
      "id": "aS8CmpRootLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aS8SelRootLR",
      "op": "logic.if",
      "args": [
        "$n.aS8CmpRootLR",
        "$n.aP3_8",
        "$n.aP4_8"
      ]
    },
    {
      "id": "aS8SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS8CmpRootL",
        "$n.aS8SelRootLL",
        "$n.aS8SelRootLR"
      ]
    },
    {
      "id": "aS8CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "aS8CmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "aS8SelRootRL",
      "op": "logic.if",
      "args": [
        "$n.aS8CmpRootRL",
        "$n.aP5_8",
        "$n.aP6_8"
      ]
    },
    {
      "id": "aS8CmpRootRR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "aS8SelRootRR",
      "op": "logic.if",
      "args": [
        "$n.aS8CmpRootRR",
        "$n.aP7_8",
        "$n.remM8"
      ]
    },
    {
      "id": "aS8SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS8CmpRootR",
        "$n.aS8SelRootRL",
        "$n.aS8SelRootRR"
      ]
    },
    {
      "id": "aS8SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS8CmpRoot",
        "$n.aS8SelRootL",
        "$n.aS8SelRootR"
      ]
    },
    {
      "id": "mGt8",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "aBal8",
      "op": "logic.if",
      "args": [
        "$n.mGt8",
        "$n.rBal8",
        "$n.aS8SelRoot"
      ]
    },
    {
      "id": "aG0_9",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_9",
      "op": "math.add",
      "args": [
        "$n.aG0_9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_9",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_9",
      "op": "math.add",
      "args": [
        "$n.aG1_9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_9",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP2_8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_9",
      "op": "math.add",
      "args": [
        "$n.aG2_9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG3_9",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP3_8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP3_9",
      "op": "math.add",
      "args": [
        "$n.aG3_9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG4_9",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP4_8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP4_9",
      "op": "math.add",
      "args": [
        "$n.aG4_9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG5_9",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP5_8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP5_9",
      "op": "math.add",
      "args": [
        "$n.aG5_9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG6_9",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP6_8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP6_9",
      "op": "math.add",
      "args": [
        "$n.aG6_9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG7_9",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP7_8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP7_9",
      "op": "math.add",
      "args": [
        "$n.aG7_9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG8_9",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM8",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP8_9",
      "op": "math.add",
      "args": [
        "$n.aG8_9",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS9CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "aS9CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS9CmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS9CmpRootLLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS9SelRootLLL",
      "op": "logic.if",
      "args": [
        "$n.aS9CmpRootLLL",
        "$n.aP0_9",
        "$n.aP1_9"
      ]
    },
    {
      "id": "aS9SelRootLL",
      "op": "logic.if",
      "args": [
        "$n.aS9CmpRootLL",
        "$n.aS9SelRootLLL",
        "$n.aP2_9"
      ]
    },
    {
      "id": "aS9CmpRootLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aS9SelRootLR",
      "op": "logic.if",
      "args": [
        "$n.aS9CmpRootLR",
        "$n.aP3_9",
        "$n.aP4_9"
      ]
    },
    {
      "id": "aS9SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS9CmpRootL",
        "$n.aS9SelRootLL",
        "$n.aS9SelRootLR"
      ]
    },
    {
      "id": "aS9CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "aS9CmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "aS9CmpRootRLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "aS9SelRootRLL",
      "op": "logic.if",
      "args": [
        "$n.aS9CmpRootRLL",
        "$n.aP5_9",
        "$n.aP6_9"
      ]
    },
    {
      "id": "aS9SelRootRL",
      "op": "logic.if",
      "args": [
        "$n.aS9CmpRootRL",
        "$n.aS9SelRootRLL",
        "$n.aP7_9"
      ]
    },
    {
      "id": "aS9CmpRootRR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "aS9SelRootRR",
      "op": "logic.if",
      "args": [
        "$n.aS9CmpRootRR",
        "$n.aP8_9",
        "$n.remM9"
      ]
    },
    {
      "id": "aS9SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS9CmpRootR",
        "$n.aS9SelRootRL",
        "$n.aS9SelRootRR"
      ]
    },
    {
      "id": "aS9SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS9CmpRoot",
        "$n.aS9SelRootL",
        "$n.aS9SelRootR"
      ]
    },
    {
      "id": "mGt9",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "aBal9",
      "op": "logic.if",
      "args": [
        "$n.mGt9",
        "$n.rBal9",
        "$n.aS9SelRoot"
      ]
    },
    {
      "id": "aG0_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_10",
      "op": "math.add",
      "args": [
        "$n.aG0_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_10",
      "op": "math.add",
      "args": [
        "$n.aG1_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP2_9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_10",
      "op": "math.add",
      "args": [
        "$n.aG2_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG3_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP3_9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP3_10",
      "op": "math.add",
      "args": [
        "$n.aG3_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG4_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP4_9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP4_10",
      "op": "math.add",
      "args": [
        "$n.aG4_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG5_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP5_9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP5_10",
      "op": "math.add",
      "args": [
        "$n.aG5_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG6_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP6_9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP6_10",
      "op": "math.add",
      "args": [
        "$n.aG6_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG7_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP7_9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP7_10",
      "op": "math.add",
      "args": [
        "$n.aG7_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG8_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP8_9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP8_10",
      "op": "math.add",
      "args": [
        "$n.aG8_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG9_10",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM9",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP9_10",
      "op": "math.add",
      "args": [
        "$n.aG9_10",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS10CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "aS10CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS10CmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS10CmpRootLLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS10SelRootLLL",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRootLLL",
        "$n.aP0_10",
        "$n.aP1_10"
      ]
    },
    {
      "id": "aS10SelRootLL",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRootLL",
        "$n.aS10SelRootLLL",
        "$n.aP2_10"
      ]
    },
    {
      "id": "aS10CmpRootLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "aS10CmpRootLRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aS10SelRootLRL",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRootLRL",
        "$n.aP3_10",
        "$n.aP4_10"
      ]
    },
    {
      "id": "aS10SelRootLR",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRootLR",
        "$n.aS10SelRootLRL",
        "$n.aP5_10"
      ]
    },
    {
      "id": "aS10SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRootL",
        "$n.aS10SelRootLL",
        "$n.aS10SelRootLR"
      ]
    },
    {
      "id": "aS10CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "aS10CmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "aS10CmpRootRLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "aS10SelRootRLL",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRootRLL",
        "$n.aP6_10",
        "$n.aP7_10"
      ]
    },
    {
      "id": "aS10SelRootRL",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRootRL",
        "$n.aS10SelRootRLL",
        "$n.aP8_10"
      ]
    },
    {
      "id": "aS10CmpRootRR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "aS10SelRootRR",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRootRR",
        "$n.aP9_10",
        "$n.remM10"
      ]
    },
    {
      "id": "aS10SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRootR",
        "$n.aS10SelRootRL",
        "$n.aS10SelRootRR"
      ]
    },
    {
      "id": "aS10SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS10CmpRoot",
        "$n.aS10SelRootL",
        "$n.aS10SelRootR"
      ]
    },
    {
      "id": "mGt10",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "aBal10",
      "op": "logic.if",
      "args": [
        "$n.mGt10",
        "$n.rBal10",
        "$n.aS10SelRoot"
      ]
    },
    {
      "id": "aG0_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_11",
      "op": "math.add",
      "args": [
        "$n.aG0_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_11",
      "op": "math.add",
      "args": [
        "$n.aG1_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP2_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_11",
      "op": "math.add",
      "args": [
        "$n.aG2_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG3_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP3_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP3_11",
      "op": "math.add",
      "args": [
        "$n.aG3_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG4_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP4_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP4_11",
      "op": "math.add",
      "args": [
        "$n.aG4_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG5_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP5_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP5_11",
      "op": "math.add",
      "args": [
        "$n.aG5_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG6_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP6_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP6_11",
      "op": "math.add",
      "args": [
        "$n.aG6_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG7_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP7_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP7_11",
      "op": "math.add",
      "args": [
        "$n.aG7_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG8_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP8_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP8_11",
      "op": "math.add",
      "args": [
        "$n.aG8_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG9_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP9_10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP9_11",
      "op": "math.add",
      "args": [
        "$n.aG9_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG10_11",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM10",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP10_11",
      "op": "math.add",
      "args": [
        "$n.aG10_11",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS11CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "aS11CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS11CmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS11CmpRootLLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS11SelRootLLL",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootLLL",
        "$n.aP0_11",
        "$n.aP1_11"
      ]
    },
    {
      "id": "aS11SelRootLL",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootLL",
        "$n.aS11SelRootLLL",
        "$n.aP2_11"
      ]
    },
    {
      "id": "aS11CmpRootLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "aS11CmpRootLRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aS11SelRootLRL",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootLRL",
        "$n.aP3_11",
        "$n.aP4_11"
      ]
    },
    {
      "id": "aS11SelRootLR",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootLR",
        "$n.aS11SelRootLRL",
        "$n.aP5_11"
      ]
    },
    {
      "id": "aS11SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootL",
        "$n.aS11SelRootLL",
        "$n.aS11SelRootLR"
      ]
    },
    {
      "id": "aS11CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "aS11CmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "aS11CmpRootRLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "aS11SelRootRLL",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootRLL",
        "$n.aP6_11",
        "$n.aP7_11"
      ]
    },
    {
      "id": "aS11SelRootRL",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootRL",
        "$n.aS11SelRootRLL",
        "$n.aP8_11"
      ]
    },
    {
      "id": "aS11CmpRootRR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "aS11CmpRootRRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "aS11SelRootRRL",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootRRL",
        "$n.aP9_11",
        "$n.aP10_11"
      ]
    },
    {
      "id": "aS11SelRootRR",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootRR",
        "$n.aS11SelRootRRL",
        "$n.remM11"
      ]
    },
    {
      "id": "aS11SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRootR",
        "$n.aS11SelRootRL",
        "$n.aS11SelRootRR"
      ]
    },
    {
      "id": "aS11SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS11CmpRoot",
        "$n.aS11SelRootL",
        "$n.aS11SelRootR"
      ]
    },
    {
      "id": "mGt11",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "aBal11",
      "op": "logic.if",
      "args": [
        "$n.mGt11",
        "$n.rBal11",
        "$n.aS11SelRoot"
      ]
    },
    {
      "id": "aG0_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP0_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP0_12",
      "op": "math.add",
      "args": [
        "$n.aG0_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG1_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP1_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP1_12",
      "op": "math.add",
      "args": [
        "$n.aG1_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG2_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP2_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP2_12",
      "op": "math.add",
      "args": [
        "$n.aG2_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG3_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP3_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP3_12",
      "op": "math.add",
      "args": [
        "$n.aG3_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG4_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP4_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP4_12",
      "op": "math.add",
      "args": [
        "$n.aG4_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG5_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP5_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP5_12",
      "op": "math.add",
      "args": [
        "$n.aG5_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG6_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP6_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP6_12",
      "op": "math.add",
      "args": [
        "$n.aG6_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG7_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP7_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP7_12",
      "op": "math.add",
      "args": [
        "$n.aG7_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG8_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP8_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP8_12",
      "op": "math.add",
      "args": [
        "$n.aG8_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG9_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP9_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP9_12",
      "op": "math.add",
      "args": [
        "$n.aG9_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG10_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.aP10_11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP10_12",
      "op": "math.add",
      "args": [
        "$n.aG10_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aG11_12",
      "op": "math.mulDivRound",
      "args": [
        "$n.remM11",
        "$n.growthFactor",
        "$p.yieldDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "aP11_12",
      "op": "math.add",
      "args": [
        "$n.aG11_12",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "aS12CmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "aS12CmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "aS12CmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "aS12CmpRootLLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "aS12SelRootLLL",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootLLL",
        "$n.aP0_12",
        "$n.aP1_12"
      ]
    },
    {
      "id": "aS12CmpRootLLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "aS12SelRootLLR",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootLLR",
        "$n.aP2_12",
        "$n.aP3_12"
      ]
    },
    {
      "id": "aS12SelRootLL",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootLL",
        "$n.aS12SelRootLLL",
        "$n.aS12SelRootLLR"
      ]
    },
    {
      "id": "aS12CmpRootLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "aS12CmpRootLRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "aS12SelRootLRL",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootLRL",
        "$n.aP4_12",
        "$n.aP5_12"
      ]
    },
    {
      "id": "aS12SelRootLR",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootLR",
        "$n.aS12SelRootLRL",
        "$n.aP6_12"
      ]
    },
    {
      "id": "aS12SelRootL",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootL",
        "$n.aS12SelRootLL",
        "$n.aS12SelRootLR"
      ]
    },
    {
      "id": "aS12CmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "aS12CmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "aS12CmpRootRLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "aS12SelRootRLL",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootRLL",
        "$n.aP7_12",
        "$n.aP8_12"
      ]
    },
    {
      "id": "aS12SelRootRL",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootRL",
        "$n.aS12SelRootRLL",
        "$n.aP9_12"
      ]
    },
    {
      "id": "aS12CmpRootRR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "aS12CmpRootRRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "aS12SelRootRRL",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootRRL",
        "$n.aP10_12",
        "$n.aP11_12"
      ]
    },
    {
      "id": "aS12SelRootRR",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootRR",
        "$n.aS12SelRootRRL",
        "$n.remM12"
      ]
    },
    {
      "id": "aS12SelRootR",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRootR",
        "$n.aS12SelRootRL",
        "$n.aS12SelRootRR"
      ]
    },
    {
      "id": "aS12SelRoot",
      "op": "logic.if",
      "args": [
        "$n.aS12CmpRoot",
        "$n.aS12SelRootL",
        "$n.aS12SelRootR"
      ]
    },
    {
      "id": "bdBalCmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "bdBalCmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "bdBalCmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "bdBalCmpRootLLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "bdBalSelRootLLL",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootLLL",
        "$n.checkedBalance",
        "$n.rBal1"
      ]
    },
    {
      "id": "bdBalCmpRootLLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "bdBalSelRootLLR",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootLLR",
        "$n.rBal2",
        "$n.rBal3"
      ]
    },
    {
      "id": "bdBalSelRootLL",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootLL",
        "$n.bdBalSelRootLLL",
        "$n.bdBalSelRootLLR"
      ]
    },
    {
      "id": "bdBalCmpRootLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "bdBalCmpRootLRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "bdBalSelRootLRL",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootLRL",
        "$n.rBal4",
        "$n.rBal5"
      ]
    },
    {
      "id": "bdBalSelRootLR",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootLR",
        "$n.bdBalSelRootLRL",
        "$n.rBal6"
      ]
    },
    {
      "id": "bdBalSelRootL",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootL",
        "$n.bdBalSelRootLL",
        "$n.bdBalSelRootLR"
      ]
    },
    {
      "id": "bdBalCmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "bdBalCmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "bdBalCmpRootRLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "bdBalSelRootRLL",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootRLL",
        "$n.rBal7",
        "$n.rBal8"
      ]
    },
    {
      "id": "bdBalSelRootRL",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootRL",
        "$n.bdBalSelRootRLL",
        "$n.rBal9"
      ]
    },
    {
      "id": "bdBalCmpRootRR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "bdBalCmpRootRRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "bdBalSelRootRRL",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootRRL",
        "$n.rBal10",
        "$n.rBal11"
      ]
    },
    {
      "id": "bdBalSelRootRR",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootRR",
        "$n.bdBalSelRootRRL",
        "$n.rBal12"
      ]
    },
    {
      "id": "bdBalSelRootR",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRootR",
        "$n.bdBalSelRootRL",
        "$n.bdBalSelRootRR"
      ]
    },
    {
      "id": "bdBalSelRoot",
      "op": "logic.if",
      "args": [
        "$n.bdBalCmpRoot",
        "$n.bdBalSelRootL",
        "$n.bdBalSelRootR"
      ]
    },
    {
      "id": "bdSqCmpRoot",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "bdSqCmpRootL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "bdSqCmpRootLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "bdSqCmpRootLLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "bdSqSelRootLLL",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootLLL",
        "$n.sqM0",
        "$n.sqM1"
      ]
    },
    {
      "id": "bdSqCmpRootLLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "bdSqSelRootLLR",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootLLR",
        "$n.sqM2",
        "$n.sqM3"
      ]
    },
    {
      "id": "bdSqSelRootLL",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootLL",
        "$n.bdSqSelRootLLL",
        "$n.bdSqSelRootLLR"
      ]
    },
    {
      "id": "bdSqCmpRootLR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "bdSqCmpRootLRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "bdSqSelRootLRL",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootLRL",
        "$n.sqM4",
        "$n.sqM5"
      ]
    },
    {
      "id": "bdSqSelRootLR",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootLR",
        "$n.bdSqSelRootLRL",
        "$n.sqM6"
      ]
    },
    {
      "id": "bdSqSelRootL",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootL",
        "$n.bdSqSelRootLL",
        "$n.bdSqSelRootLR"
      ]
    },
    {
      "id": "bdSqCmpRootR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "bdSqCmpRootRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "bdSqCmpRootRLL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "bdSqSelRootRLL",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootRLL",
        "$n.sqM7",
        "$n.sqM8"
      ]
    },
    {
      "id": "bdSqSelRootRL",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootRL",
        "$n.bdSqSelRootRLL",
        "$n.sqM9"
      ]
    },
    {
      "id": "bdSqCmpRootRR",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "bdSqCmpRootRRL",
      "op": "logic.lt",
      "args": [
        "$n.checkedMonths",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "bdSqSelRootRRL",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootRRL",
        "$n.sqM10",
        "$n.sqM11"
      ]
    },
    {
      "id": "bdSqSelRootRR",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootRR",
        "$n.bdSqSelRootRRL",
        "$n.sqM12"
      ]
    },
    {
      "id": "bdSqSelRootR",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRootR",
        "$n.bdSqSelRootRL",
        "$n.bdSqSelRootRR"
      ]
    },
    {
      "id": "bdSqSelRoot",
      "op": "logic.if",
      "args": [
        "$n.bdSqCmpRoot",
        "$n.bdSqSelRootL",
        "$n.bdSqSelRootR"
      ]
    },
    {
      "id": "saqueRemainingCents",
      "op": "math.sub",
      "args": [
        "$n.bdBalSelRoot",
        "$n.bdSqSelRoot"
      ]
    },
    {
      "id": "totalDepositToBirthdayCents",
      "op": "math.mul",
      "args": [
        "$n.checkedMonths",
        "$n.monthlyDepositCents"
      ]
    },
    {
      "id": "bdMinusStart",
      "op": "math.sub",
      "args": [
        "$n.bdBalSelRoot",
        "$n.checkedBalance"
      ]
    },
    {
      "id": "totalInterestToBirthdayCents",
      "op": "math.sub",
      "args": [
        "$n.bdMinusStart",
        "$n.totalDepositToBirthdayCents"
      ]
    },
    {
      "id": "fine40Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.bdBalSelRoot",
        "$p.fineRateBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "saqueTier",
      "op": "lookup.range",
      "args": [
        "$p.saqueTierMeta",
        "$n.bdBalSelRoot"
      ],
      "field": "tier"
    },
    {
      "id": "saqueRateBps",
      "op": "lookup.range",
      "args": [
        "$p.saqueTierMeta",
        "$n.bdBalSelRoot"
      ],
      "field": "rateBps"
    },
    {
      "id": "saqueFixedCents",
      "op": "lookup.range",
      "args": [
        "$p.saqueTierMeta",
        "$n.bdBalSelRoot"
      ],
      "field": "fixedCents"
    },
    {
      "id": "bdIsPositive",
      "op": "logic.gt",
      "args": [
        "$n.bdBalSelRoot",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "safeDenCents",
      "op": "logic.if",
      "args": [
        "$n.bdIsPositive",
        "$n.bdBalSelRoot",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "effRateRawBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.bdSqSelRoot",
        {
          "int": "10000"
        },
        "$n.safeDenCents"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveRateBps",
      "op": "logic.if",
      "args": [
        "$n.bdIsPositive",
        "$n.effRateRawBps",
        {
          "int": "0"
        }
      ]
    }
  ],
  "outputs": [
    {
      "id": "monthlyDepositCents",
      "ref": "$n.monthlyDepositCents",
      "type": "money"
    },
    {
      "id": "depositRateBps",
      "ref": "$n.depositRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "directSaqueCents",
      "ref": "$n.directSaqueCents",
      "type": "money"
    },
    {
      "id": "directRemainingCents",
      "ref": "$n.directRemainingCents",
      "type": "money"
    },
    {
      "id": "directFine40Cents",
      "ref": "$n.directFine40Cents",
      "type": "money"
    },
    {
      "id": "directSaqueTier",
      "ref": "$n.directSaqueTier",
      "type": "integer"
    },
    {
      "id": "birthdayBalanceCents",
      "ref": "$n.bdBalSelRoot",
      "type": "money"
    },
    {
      "id": "totalDepositToBirthdayCents",
      "ref": "$n.totalDepositToBirthdayCents",
      "type": "money"
    },
    {
      "id": "totalInterestToBirthdayCents",
      "ref": "$n.totalInterestToBirthdayCents",
      "type": "money"
    },
    {
      "id": "saqueTier",
      "ref": "$n.saqueTier",
      "type": "integer"
    },
    {
      "id": "saqueRateBps",
      "ref": "$n.saqueRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "saqueFixedCents",
      "ref": "$n.saqueFixedCents",
      "type": "money"
    },
    {
      "id": "saqueWithdrawalCents",
      "ref": "$n.bdSqSelRoot",
      "type": "money"
    },
    {
      "id": "saqueRemainingCents",
      "ref": "$n.saqueRemainingCents",
      "type": "money"
    },
    {
      "id": "effectiveRateBps",
      "ref": "$n.effectiveRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "fine40Cents",
      "ref": "$n.fine40Cents",
      "type": "money"
    },
    {
      "id": "rescisaoEnd12Cents",
      "ref": "$n.rBal12",
      "type": "money"
    },
    {
      "id": "aniversarioEnd12Cents",
      "ref": "$n.aS12SelRoot",
      "type": "money"
    },
    {
      "id": "rBal0",
      "ref": "$n.checkedBalance",
      "type": "money"
    },
    {
      "id": "rBal1",
      "ref": "$n.rBal1",
      "type": "money"
    },
    {
      "id": "rBal2",
      "ref": "$n.rBal2",
      "type": "money"
    },
    {
      "id": "rBal3",
      "ref": "$n.rBal3",
      "type": "money"
    },
    {
      "id": "rBal4",
      "ref": "$n.rBal4",
      "type": "money"
    },
    {
      "id": "rBal5",
      "ref": "$n.rBal5",
      "type": "money"
    },
    {
      "id": "rBal6",
      "ref": "$n.rBal6",
      "type": "money"
    },
    {
      "id": "rBal7",
      "ref": "$n.rBal7",
      "type": "money"
    },
    {
      "id": "rBal8",
      "ref": "$n.rBal8",
      "type": "money"
    },
    {
      "id": "rBal9",
      "ref": "$n.rBal9",
      "type": "money"
    },
    {
      "id": "rBal10",
      "ref": "$n.rBal10",
      "type": "money"
    },
    {
      "id": "rBal11",
      "ref": "$n.rBal11",
      "type": "money"
    },
    {
      "id": "rBal12",
      "ref": "$n.rBal12",
      "type": "money"
    },
    {
      "id": "aBal0",
      "ref": "$n.aBal0",
      "type": "money"
    },
    {
      "id": "aBal1",
      "ref": "$n.aBal1",
      "type": "money"
    },
    {
      "id": "aBal2",
      "ref": "$n.aBal2",
      "type": "money"
    },
    {
      "id": "aBal3",
      "ref": "$n.aBal3",
      "type": "money"
    },
    {
      "id": "aBal4",
      "ref": "$n.aBal4",
      "type": "money"
    },
    {
      "id": "aBal5",
      "ref": "$n.aBal5",
      "type": "money"
    },
    {
      "id": "aBal6",
      "ref": "$n.aBal6",
      "type": "money"
    },
    {
      "id": "aBal7",
      "ref": "$n.aBal7",
      "type": "money"
    },
    {
      "id": "aBal8",
      "ref": "$n.aBal8",
      "type": "money"
    },
    {
      "id": "aBal9",
      "ref": "$n.aBal9",
      "type": "money"
    },
    {
      "id": "aBal10",
      "ref": "$n.aBal10",
      "type": "money"
    },
    {
      "id": "aBal11",
      "ref": "$n.aBal11",
      "type": "money"
    },
    {
      "id": "aBal12",
      "ref": "$n.aS12SelRoot",
      "type": "money"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "saqueWithdrawalCents",
          "saqueRemainingCents",
          "monthlyDepositCents",
          "fine40Cents"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "chart"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "BR-FGTS-LAW-SPOT1-BAL8000-SAL5000",
      "BR-FGTS-LAW-SPOT2-BAL500-TIER1",
      "BR-FGTS-LAW-SPOT3-BAL3000-TIER3",
      "BR-FGTS-LAW-SPOT4-BAL30000-TIER7",
      "BR-FGTS-BOUNDARY-500-01",
      "BR-FGTS-BOUNDARY-20000-01",
      "BR-FGTS-HALF-UP-TIER5-10000-10",
      "BR-FGTS-PROJ-NONE-6M",
      "BR-FGTS-APRENDIZ-2PCT-1500",
      "BR-FGTS-IEEE754-FIX-1-TIER3-1642-35",
      "BR-FGTS-IEEE754-FIX-2-TIER7-1269180-50",
      "BR-FGTS-IEEE754-FIX-3-TIER7-1356623-90",
      "BR-FGTS-IEEE754-FIX-4-APRENDIZ-108503-75"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field",
      "slider"
    ],
    "deferredUiCapabilities": {
      "slider": "Covered by syncAmountRange anchor-step unit tests in tools/verify.mjs and headless desktop/mobile smoke verification."
    },
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
