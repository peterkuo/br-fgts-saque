# LAW-SPEC: Brazil FGTS 8% Deposit, 40% Dismissal Penalty & Saque-Aniversário (`br-fgts-saque`)

## 1. Metadata & Effective Window
- **App Slug**: `br-fgts-saque`
- **Jurisdiction**: Brazil (BR — Caixa Econômica Federal / Ministério do Trabalho)
- **Statute / Scheme**: Law No. 8,036/1990 & Law No. 13,932/2019 — 8% Monthly Employer FGTS Deposit, 40% Unjust Dismissal Fine (Multa Rescisória), & 7-Tier Saque-Aniversário Withdrawal Table
- **Active Law Window**: `2020-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: BRL (R$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Caixa Econômica Federal (FGTS) | Saque-Aniversário do FGTS — Tabela de Alíquotas e Parcelas Adicionais | https://www.fgts.gov.br/Pages/sou-trabalhador/saque-aniversario.aspx |
| S2 | Presidência da República (Planalto) | Lei nº 8.036/1990 (Fundo de Garantia do Tempo de Serviço — Depósito 8% e Multa 40%) | https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossMonthlySalaryBrl` | number | `>= 0` | `5000` | Gross monthly salary for 8% employer FGTS deposit calculation. |
| `fgtsBalanceBrl` | number | `>= 0` | `8000` | Total accumulated FGTS account balance in BRL. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **Monthly Deposit & Dismissal Fine (S2)**: Employer deposits **`8%`** monthly (`grossMonthlySalaryBrl * 0.08`); dismissal without just cause triggers **`40%`** fine (`fgtsBalanceBrl * 0.40`).
2. **Official Caixa Saque-Aniversário 7-Tier Table (S1)**:
   - `<= 500`: `50%` + `R$ 0`
   - `500.01 – 1,000`: `40%` + `R$ 50`
   - `1,000.01 – 5,000`: `30%` + `R$ 150`
   - `5,000.01 – 10,000`: `20%` + `R$ 650`
   - `10,000.01 – 15,000`: `15%` + `R$ 1,150`
   - `15,000.01 – 20,000`: `10%` + `R$ 1,900`
   - `> 20,000`: **`5%` + `R$ 2,900`**

### 3.3 Exact Calculation Algorithm
```text
monthlyDepositBrl = round2(grossMonthlySalaryBrl * 0.08)
dismissalFine40Brl = round2(fgtsBalanceBrl * 0.40)
saqueAniversarioBrl = round2(fgtsBalanceBrl * rateTier(fgtsBalanceBrl) + fixedParcel(fgtsBalanceBrl))
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Balance R$8,000 -> 20% + R$650 = R$2,250.00; 40% fine = R$3,200.00)**: `fgtsBalanceBrl=8000, saqueAniversarioBrl=2250, dismissalFine40Brl=3200` (S1, S2).
2. **Case 2 (Balance R$500 -> 50% + R$0 = R$250.00)**: `fgtsBalanceBrl=500, saqueAniversarioBrl=250` (S1).
3. **Case 3 (Balance R$3,000 -> 30% + R$150 = R$1,050.00)**: `fgtsBalanceBrl=3000, saqueAniversarioBrl=1050` (S1).
4. **Case 4 (Balance R$30,000 -> 5% + R$2,900 = R$4,400.00)**: `fgtsBalanceBrl=30000, saqueAniversarioBrl=4400` (S1).
5. **Case 5 (Monthly salary R$5,000 -> 8% employer deposit = R$400.00/mo)**: `grossMonthlySalaryBrl=5000, monthlyDepositBrl=400` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Brazil FGTS 8% deposit, 40% dismissal penalty, and 7-tier Caixa Saque-Aniversário table across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B3 | `verified-enacted-in-force` | Blind runtime audit of `calc.js` matched 8% deposit, 40% dismissal fine, 7-tier Caixa Saque-Aniversário table, and all 5 spot checks; upgraded to R0-VERIFIED. | S1, S2 |
