'use strict';

// (A)-class Brazil-specific app: UI supports Portuguese (pt) + English (en).
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "BR FGTS & Saque-Aniversário",
    "regionBadge": "Brazil · BR",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Rules",
    "close": "Close",
    "heroLabel": "Projected Saque-Aniversário",
    "tierPillTemplate": "Tier {tier} · {pct}% + {fixed}",
    "effectiveShare": "{pct}% of birthday balance",
    "remainingLabel": "Balance kept in FGTS after withdrawal",
    "monthlyDepositLabel": "Monthly FGTS deposit ({rate}%)",
    "balanceLabel": "Current FGTS balance (BRL)",
    "salaryLabel": "Gross monthly salary (BRL)",
    "salaryPresetAria": "Quick salary presets",
    "monthsLabel": "Months until birthday",
    "monthsUnit": "{m}m",
    "monthNow": "Now (0m)",
    "chartTitle": "12-Month FGTS Balance Projection",
    "legendRescisao": "Saque-Rescisão (kept)",
    "legendAniversario": "With Saque-Aniversário",
    "legendBirthday": "Birthday",
    "bdProjBalance": "Birthday balance",
    "bdDeposits": "Deposits ({m}m)",
    "bdInterest": "Est. yield ({m}m)",
    "bdFine40": "40% dismissal fine",
    "tiersHeading": "Official 7-Tier Table (Caixa / Law 8.036)",
    "tiersHint": "Tap any tier to preview",
    "colRange": "Balance range",
    "colRate": "Rate",
    "colFixed": "Fixed parcel",
    "tier1Range": "Up to R$ 500.00",
    "tier2Range": "R$ 500.01 – 1,000",
    "tier3Range": "R$ 1,000.01 – 5,000",
    "tier4Range": "R$ 5,000.01 – 10,000",
    "tier5Range": "R$ 10,000.01 – 15,000",
    "tier6Range": "R$ 15,000.01 – 20,000",
    "tier7Range": "Above R$ 20,000",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "tierPreviewed": "Previewing Tier {tier} sample balance.",
    "disclaimerShort": "Local estimate only (Brazil Law 8.036/1990 & Caixa 2025–2026 table). Not official legal, tax, or financial advice.",
    "reviewNotice": "Rule tables in this calculator cover 2020–2026 and are due for annual review (after 2027-01-15). Estimates remain available; confirm current rates in the official FGTS app.",
    "settingsHeading": "Projection Settings",
    "depositModeLabel": "Monthly employer deposit rate",
    "depositClt": "8% · Standard CLT employee",
    "depositAprendiz": "2% · Jovem Aprendiz",
    "yieldModeLabel": "Annual FGTS yield model",
    "yieldBase": "TR + 3% p.a. (~4.5% p.a. base)",
    "yieldProfit": "With profit share (~6.9% p.a., 2025/26 ref.)",
    "yieldNone": "0% (deposits only)",
    "regionHeading": "Applicable Country & Official Sources (Brazil)",
    "regionNotice": "Built exclusively for Brazil's FGTS (BR). Uses the 8% CLT monthly employer deposit (2% Aprendiz option) and Caixa Econômica Federal's 7-tier Saque-Aniversário table (Law 8.036/1990 & Law 13.932/2019). Yield options reflect TR + 3% p.a. and the 2025/2026 profit distribution (6.90% total; STF Tema 1444 IPCA floor). Note: under Saque-Aniversário, unfair dismissal pays only the 40% fine — the remaining FGTS balance stays locked, and switching back to Saque-Rescisão takes 25 months. Local estimate only; confirm exact figures in the official FGTS app.",
    "share": "Share",
    "shareCopied": "Link copied.",
    "shareFailed": "Unable to share or copy the link.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "BR FGTS & Saque-Aniversário ({months}m)\nCurrent: {current} · Salary: {salary}/mo ({rate}% = {deposit}/mo)\nBirthday balance: {proj}\nSaque-Aniversário (Tier {tier}): {withdrawal}\nRemaining in FGTS: {remaining} · 40% fine ref.: {fine40}"
  },
  "pt": {
    "name": "Português",
    "appTitle": "FGTS & Saque-Aniversário",
    "regionBadge": "Brasil · BR",
    "language": "Idioma",
    "auto": "Automático",
    "help": "Ajuda e Regras",
    "close": "Fechar",
    "heroLabel": "Saque-Aniversário estimado",
    "tierPillTemplate": "Faixa {tier} · {pct}% + {fixed}",
    "effectiveShare": "{pct}% do saldo no aniversário",
    "remainingLabel": "Saldo restante no FGTS após o saque",
    "monthlyDepositLabel": "Depósito mensal no FGTS ({rate}%)",
    "balanceLabel": "Saldo atual do FGTS (R$)",
    "salaryLabel": "Salário bruto mensal (R$)",
    "salaryPresetAria": "Atalhos de salário",
    "monthsLabel": "Meses até o aniversário",
    "monthsUnit": "{m}m",
    "monthNow": "Agora (0m)",
    "chartTitle": "Projeção do Saldo FGTS em 12 Meses",
    "legendRescisao": "Saque-Rescisão (integral)",
    "legendAniversario": "Com Saque-Aniversário",
    "legendBirthday": "Aniversário",
    "bdProjBalance": "Saldo no aniversário",
    "bdDeposits": "Depósitos ({m}m)",
    "bdInterest": "Rendimento est. ({m}m)",
    "bdFine40": "Multa de 40% (ref.)",
    "tiersHeading": "Tabela Oficial das 7 Faixas (Caixa / Lei 8.036)",
    "tiersHint": "Toque numa faixa para simular",
    "colRange": "Faixa de saldo",
    "colRate": "Alíquota",
    "colFixed": "Parcela fixa",
    "tier1Range": "Até R$ 500,00",
    "tier2Range": "R$ 500,01 – 1.000",
    "tier3Range": "R$ 1.000,01 – 5.000",
    "tier4Range": "R$ 5.000,01 – 10.000",
    "tier5Range": "R$ 10.000,01 – 15.000",
    "tier6Range": "R$ 15.000,01 – 20.000",
    "tier7Range": "Acima de R$ 20.000",
    "copySummary": "Copiar resumo",
    "reset": "Zerar",
    "copied": "Resumo copiado para a área de transferência.",
    "copyFallback": "Falha ao copiar. Selecione o texto na tela.",
    "resetDone": "Valores restaurados.",
    "undo": "Desfazer",
    "tierPreviewed": "Simulando saldo de exemplo da Faixa {tier}.",
    "disclaimerShort": "Simulação local apenas para referência (Lei nº 8.036/1990 e tabela Caixa 2025–2026). Não constitui orientação jurídica, contábil ou financeira.",
    "reviewNotice": "As tabelas desta calculadora cobrem 2020–2026 e têm revisão anual prevista após 15/01/2027. A simulação segue disponível; confirme as regras vigentes no app oficial do FGTS.",
    "settingsHeading": "Parâmetros da Projeção",
    "depositModeLabel": "Alíquota de depósito mensal",
    "depositClt": "8% · CLT padrão",
    "depositAprendiz": "2% · Jovem Aprendiz",
    "yieldModeLabel": "Rendimento anual estimado do FGTS",
    "yieldBase": "TR + 3% a.a. (~4,5% a.a. base)",
    "yieldProfit": "Com distribuição de lucros (~6,9% a.a., ref. 2025/26)",
    "yieldNone": "0% (apenas depósitos)",
    "regionHeading": "País Aplicável e Fontes Oficiais (Brasil)",
    "regionNotice": "Ferramenta exclusiva para o FGTS do Brasil (BR). Adota depósito mensal de 8% na CLT (opção de 2% para Jovem Aprendiz) e a tabela oficial de 7 faixas do Saque-Aniversário da Caixa Econômica Federal (Lei nº 8.036/1990 e Lei nº 13.932/2019). O rendimento considera TR + 3% a.a. e a referência da distribuição de lucros 2025/2026 (6,90% total; piso pelo IPCA conforme Tema 1444 do STF). Atenção: no Saque-Aniversário, em demissão sem justa causa o trabalhador recebe apenas a multa de 40%, e o retorno ao Saque-Rescisão exige carência de 25 meses. Simulação local; confira os valores exatos no app oficial do FGTS.",
    "share": "Compartilhar",
    "shareCopied": "Link copiado.",
    "shareFailed": "Não foi possível compartilhar ou copiar o link.",
    "pastTitle": "Histórico de versões",
    "pastCurrent": "Versão atual",
    "pastHint": "Abra uma versão fixa em outra aba com ajustes separados ou baixe o HTML dela. Sua versão atual não muda.",
    "openPast": "Abrir",
    "savePast": "Baixar",
    "pastAll": "Mostrar todas as versões",
    "pastLoading": "Carregando…",
    "pastEmpty": "Nenhuma versão anterior disponível.",
    "pastUnavailable": "Conecte-se à internet e reabra o histórico para tentar de novo.",
    "installApple": "No Safari, toque em Compartilhar → Adicionar à Tela de Início → Adicionar.",
    "installAndroid": "No Chrome, abra o menu ⋮ e toque em Instalar ou Adicionar à tela inicial. Siga as instruções.",
    "download": "Baixar HTML offline",
    "browserUpdates": "Seu navegador verifica atualizações ao abrir esta página.",
    "updates": "Para atualizar o app instalado, toque em “Verificar e instalar atualização”. A nova versão vale na próxima abertura.",
    "downloadHelp": "Salva a versão atual como HTML offline. Isso não atualiza o app instalado. Baixe de novo para ter uma versão mais nova.",
    "fixedVersion": "O arquivo HTML nunca se atualiza sozinho, mesmo online. Baixe de novo para obter uma versão mais recente.",
    "author": "TaiOne soa como Taiwan. Se estas pequenas ferramentas facilitarem o seu dia, espero que aproximem Taiwan do seu coração.",
    "moreApps": "Mais apps de TaiOne ↗",
    "moreAppsAria": "Mais apps de TaiOne (abre em nova aba)",
    "feedback": "Reportar erro / sugestão / pedido",
    "checkUpdate": "Verificar e instalar atualização",
    "checking": "Verificando…",
    "latest": "Já está na versão mais recente.",
    "updated": "Atualização salva. Será aplicada na próxima vez que você abrir o app.",
    "updateFailed": "Falha na atualização. Tente novamente quando estiver online.",
    "summaryTemplate": "FGTS & Saque-Aniversário ({months}m)\nSaldo atual: {current} · Salário: {salary}/mês ({rate}% = {deposit}/mês)\nSaldo no aniversário: {proj}\nSaque-Aniversário (Faixa {tier}): {withdrawal}\nSaldo mantido no FGTS: {remaining} · Multa 40% ref.: {fine40}"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _t = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _t.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _t.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
