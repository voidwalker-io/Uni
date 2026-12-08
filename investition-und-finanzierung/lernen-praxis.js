/* Praxis-Sessions: echte Klausur- und Kursaufgaben, in Teilschritte zerlegt.
   Quelle: KS-Klausur Investition & Finanzierung, 15.01.2026 (WS 2025/26), Kursbeispiel 19 (SS 2026). */
'use strict';
const tbl = rows => `<table>${rows.map(r => `<tr>${r.map((c, k) => k ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;

praxis({ id: 'p-gewinnvergleich', c: 1, icon: '🏭', min: 12, src: 'KS-Klausur 15.01.2026 · Bsp. 1 · 14 Punkte', title: 'CNC-Fräsmaschine: Gewinnvergleich', sub: 'Zwei Maschinen, unterschiedliche Erlöse, Auslastung 20.000 Stück.',
  angabe: '<p>Schneider Präzisionstechnik GmbH, Auslastung 20.000 Stück/Jahr.</p>' + tbl([['', 'A', 'B'], ['Anschaffungskosten', '180.000 €', '130.000 €'], ['Nutzungsdauer', '8 Jahre', '8 Jahre'], ['Kapazität', '30.000 Stk.', '22.000 Stk.'], ['Erlös/Stück', '4,20 €', '4,80 €'], ['variable Kosten/Stück', '2,10 €', '2,70 €'], ['sonstige Fixkosten/Jahr', '12.000 €', '9.500 €'], ['Kalkulationszins', '6 %', '6 %'], ['Restwert', '20.000 €', '10.000 €']]),
  cards: [
    { t: 'text', k: 'Plan', h: 'So gehst du vor', body: '<ol><li>Kalkulatorische AfA und Zinsen je Maschine</li><li>Gesamtkosten bei 20.000 Stück</li><li>Erlöse − Kosten = Gewinn</li><li>Entscheiden und interpretieren</li></ol>', tipp: 'Prüfe zuerst die Kapazität: Beide Maschinen schaffen 20.000 Stück (A: 30.000, B: 22.000).' },
    { t: 'num', q: 'Kalkulatorische AfA von A?', a: 20000, u: '€', sol: '(180.000 − 20.000) / 8 = 20.000 €' },
    { t: 'num', q: 'Kalkulatorische Zinsen von A?', a: 6000, u: '€', sol: '(180.000 + 20.000) / 2 × 6 % = 6.000 €' },
    { t: 'num', q: 'Kalkulatorische AfA von B?', a: 15000, u: '€', sol: '(130.000 − 10.000) / 8 = 15.000 €' },
    { t: 'num', q: 'Kalkulatorische Zinsen von B?', a: 4200, u: '€', sol: '(130.000 + 10.000) / 2 × 6 % = 4.200 €' },
    { t: 'num', q: 'Gesamtkosten von A bei 20.000 Stück?', a: 80000, u: '€', hint: 'variabel 42.000 + sonst. fix 12.000 + AfA + Zinsen', sol: '42.000 + 12.000 + 20.000 + 6.000 = 80.000 €' },
    { t: 'num', q: 'Gesamtkosten von B bei 20.000 Stück?', a: 82700, u: '€', sol: '54.000 + 9.500 + 15.000 + 4.200 = 82.700 €' },
    { t: 'num', q: 'Gewinn von A?', a: 4000, u: '€', sol: '20.000 × 4,20 − 80.000 = 84.000 − 80.000 = 4.000 €' },
    { t: 'num', q: 'Gewinn von B?', a: 13300, u: '€', sol: '20.000 × 4,80 − 82.700 = 96.000 − 82.700 = 13.300 €' },
    { t: 'mc', q: 'Entscheidung und Interpretation?', o: ['B wählen: 9.300 € mehr Gewinn pro Jahr, obwohl die Kosten höher sind', 'A wählen, weil die Kosten niedriger sind', 'A wählen, weil die Kapazität größer ist'], a: 0, e: 'B hat zwar 2.700 € höhere Kosten, erzielt aber 12.000 € mehr Erlös (höherer Stückpreis). Die Mehrkapazität von A bringt bei 20.000 Stück nichts.' },
    { t: 'mc', k: 'Teil b (2 P.)', q: 'Würde ein reiner Kostenvergleich ausreichen?', o: ['Ja, weil beide Maschinen dieselbe Menge produzieren', 'Nein, weil die Erlöse pro Stück unterschiedlich sind. Nur bei gleicher Leistung und gleichen Erlösen genügt der Kostenvergleich.', 'Nein, weil der Kostenvergleich keine AfA berücksichtigt'], a: 1, e: 'Der Kostenvergleich hätte A gewählt (80.000 € < 82.700 €), also die falsche Maschine!' },
    { t: 'summary', h: 'Musterlösung kompakt', points: ['A: Kosten 80.000 €, Erlöse 84.000 €, Gewinn 4.000 €.', 'B: Kosten 82.700 €, Erlöse 96.000 €, Gewinn 13.300 €.', 'Entscheidung: B. Kostenvergleich nicht ausreichend wegen unterschiedlicher Erlöse.'] }
  ] });

praxis({ id: 'p-rueckstellungen', c: 11, icon: '🏔️', min: 10, src: 'KS-Klausur 15.01.2026 · Bsp. 2 · 12 Punkte', title: 'Bergstrom AG: Rückstellungen', sub: 'Selbst- und Innenfinanzierungseffekt in zwei Szenarien.',
  angabe: '<p>Gewinn vor Steuern und vor Dotierung von Rückstellungen 2025: <strong>5.200.000 €</strong>. Zu bilden: Garantierückstellung <strong>400.000 €</strong>, Pensionsrückstellung <strong>600.000 €</strong>. Annahme: KöSt 23 %.</p><p>a) Pensionsauszahlungen 250.000 €, 60 % des verbleibenden Gewinns werden ausgeschüttet.<br>b) Keine Pensionsauszahlungen, 70 % des verbleibenden Gewinns werden thesauriert.<br>c) Warum gelten Rückstellungen als Finanzierungsquelle?</p>',
  cards: [
    { t: 'num', q: 'Gewinn vor KöSt (nach Dotierung beider Rückstellungen)?', a: 4200000, u: '€', sol: '5.200.000 − 400.000 − 600.000 = 4.200.000 €' },
    { t: 'num', q: 'Gewinn nach 23 % KöSt?', a: 3234000, u: '€', sol: '4.200.000 × 0,77 = 3.234.000 € (KöSt 966.000 €)' },
    { t: 'num', k: 'Teil a', q: 'Selbstfinanzierung in a) (60 % Ausschüttung)?', a: 1293600, u: '€', sol: '3.234.000 × 40 % = 1.293.600 €' },
    { t: 'num', k: 'Teil a', q: 'Rückstellungsfinanzierung in a) (Pensionsauszahlungen 250.000 €)?', a: 750000, u: '€', sol: '400.000 + 600.000 − 250.000 = 750.000 €' },
    { t: 'num', k: 'Teil a', q: 'Gesamter Selbst- und Innenfinanzierungseffekt a)?', a: 2043600, u: '€', tol: 1, sol: '1.293.600 + 750.000 = 2.043.600 €' },
    { t: 'num', k: 'Teil b', q: 'Gesamteffekt b) (70 % thesauriert, keine Pensionsauszahlung)?', a: 3263800, u: '€', tol: 1, sol: '3.234.000 × 70 % = 2.263.800 € + 1.000.000 € = 3.263.800 €' },
    { t: 'mc', k: 'Teil c', q: 'Warum können Rückstellungen als Finanzierungsquelle gelten, obwohl sie Aufwand sind?', o: ['Weil Aufwand heute und Auszahlung erst später anfallen: Die Mittel bleiben bis dahin im Unternehmen, und der Aufwand mindert Steuern und Ausschüttung.', 'Weil sie bei der Bildung zu einer Einzahlung führen', 'Weil sie Eigenkapital sind'], a: 0 },
    { t: 'summary', h: 'Musterlösung kompakt', points: ['Gewinn n. St. = (5.200.000 − 1.000.000) × 0,77 = 3.234.000 €.', 'a) 1.293.600 + 750.000 = 2.043.600 €.', 'b) 2.263.800 + 1.000.000 = 3.263.800 €.', 'c) Zeitliche Differenz zwischen Aufwand und Auszahlung.'] }
  ] });

praxis({ id: 'p-kapitalerhoehung', c: 7, icon: '📈', min: 8, src: 'KS-Klausur 15.01.2026 · Bsp. 3 · 9 Punkte', title: 'Ordentliche Kapitalerhöhung', sub: 'Bezugsverhältnis, Mittelkurs, Bezugsrechte.',
  angabe: '<p>Grundkapital bisher <strong>5.000.000 €</strong>. Junge Aktien im Gesamtnennwert von <strong>2.500.000 €</strong>. Kurs der umlaufenden Aktien (Nennwert je 50 €): <strong>85 €</strong>. Ausgabekurs der jungen Aktien: <strong>70 €</strong>.</p>',
  cards: [
    { t: 'num', k: 'a) 2 P.', q: 'Bezugsverhältnis a : 1. Wie groß ist a?', a: 2, u: ': 1', sol: '5.000.000 / 2.500.000 = 2 (100.000 alte zu 50.000 neuen Aktien)' },
    { t: 'num', k: 'b) 3 P.', q: 'Mittelkurs nach Ausgabe der jungen Aktien?', a: 80, u: '€', sol: '(2 × 85 + 70) / 3 = 80 €' },
    { t: 'num', k: 'c) 2 P.', q: 'Wie viele Bezugsrechte brauchst du als neue:r Aktionär:in für 1.000 junge Aktien?', a: 2000, u: 'Stück', sol: '1.000 × 2 = 2.000 Bezugsrechte' },
    { t: 'mc', k: 'd) 2 P.', q: 'Welche Funktionen hat das Bezugsrecht?', o: ['Schutz vor Stimmrechtsverwässerung', 'Ausgleich des Vermögensnachteils (Kursrückgang)', 'Erhöhung der Dividende', 'Pflicht, junge Aktien zu kaufen'], a: [0, 1] },
    { t: 'num', k: 'Zusatz', q: 'Wie viel ist ein Bezugsrecht rechnerisch wert?', a: 5, u: '€', sol: '85 − 80 = 5 €' },
    { t: 'summary', h: 'Musterlösung kompakt', points: ['BV 2 : 1, Mittelkurs 80 €, 2.000 Bezugsrechte, Wert je Recht 5 €.', 'Funktionen: Schutz der Beteiligungsquote und Vermögensschutz.'] }
  ] });

praxis({ id: 'p-kapitalwert', c: 3, icon: '🚲', min: 16, src: 'KS-Klausur 15.01.2026 · Bsp. 4 · 20 Punkte', title: 'E-Bike-Anlagen: KW & Annuität', sub: 'Wachsende Einzahlungsüberschüsse, i = 3,5 %.',
  angabe: '<p>Bergstrom Mobility AG ersetzt eine Fräs- und Beschichtungsanlage. Zusätzlich je <strong>30.000 €</strong> Schulungs- und Installationskosten. Kalkulationszins <strong>3,5 %</strong>.</p>' + tbl([['', 'A (EcoMill 500)', 'B (ProCut X)'], ['Anschaffung', '420.000 €', '510.000 €'], ['Nutzungsdauer', '6 Jahre', '6 Jahre'], ['Restwert', '40.000 €', '45.000 €'], ['EZÜ Jahr 1', '95.000 €', '120.000 €'], ['Wachstum EZÜ', '+1,5 % p. a.', '+1,0 % p. a.']]) + '<p>b) Szenario: B hätte 8 Jahre Nutzungsdauer.</p>',
  cards: [
    { t: 'num', q: 'Anschaffungsauszahlung A₀ von Anlage A (inkl. Nebenkosten)?', a: 450000, u: '€', sol: '420.000 + 30.000 = 450.000 €' },
    { t: 'num', q: 'Wie hoch ist der EZÜ von A im Jahr 2?', a: 96425, u: '€', sol: '95.000 × 1,015 = 96.425 €' },
    { t: 'num', q: 'Barwert aller EZÜ von A (6 Jahre, wachsend)?', a: 524795.20, u: '€', tol: 150, hint: 'PVIFGA: 95.000 × [1 − (1,015/1,035)⁶] / (0,035 − 0,015)', sol: '95.000 × 5,524160 = 524.795,20 €' },
    { t: 'num', q: 'Barwert des Restwerts von A?', a: 32540.03, u: '€', tol: 5, sol: '40.000 / 1,035⁶ = 32.540,03 €' },
    { t: 'num', q: 'Kapitalwert von A?', a: 107335.23, u: '€', tol: 200, sol: '−450.000 + 524.795,20 + 32.540,03 = 107.335,23 €' },
    { t: 'num', q: 'Kapitalwert von B?', a: 151580.36, u: '€', tol: 250, hint: 'A₀ = 540.000 €. EZÜ-Barwert = 120.000 × [1 − (1,01/1,035)⁶] / 0,025.', sol: '−540.000 + 654.972,83 + 36.607,53 = 151.580,36 €' },
    { t: 'num', q: 'Annuität von A?', a: 20143.41, u: '€', tol: 40, sol: '107.335,23 × 0,035/(1 − 1,035⁻⁶) = 107.335,23 × 0,187668 = 20.143,41 €' },
    { t: 'num', q: 'Annuität von B?', a: 28446.82, u: '€', tol: 50, sol: '151.580,36 × 0,187668 = 28.446,82 €' },
    { t: 'mc', q: 'Deine Einschätzung für die Geschäftsführung?', o: ['Beide absolut vorteilhaft (KW, Annuität > 0). B ist relativ vorteilhafter, KW und Annuität reihen gleich (gleiche Laufzeit).', 'Nur B ist absolut vorteilhaft', 'A ist vorzuziehen, weil die Anschaffung günstiger ist'], a: 0 },
    { t: 'mc', k: 'b) 3 P.', q: 'B läuft 8 statt 6 Jahre. Was kannst du zuverlässig sagen?', o: ['Absolute Vorteilhaftigkeit bleibt aussagekräftig (KW > 0). Für die relative Vorteilhaftigkeit braucht es eine Annahme über die Jahre 7–8 von A (Ersatz/Anlage zu i). Die Annuität vergleicht pro Jahr, der KW unterstellt eine Anlage zu i.', 'B ist sicher relativ vorteilhafter, weil der KW höher ist', 'Keine Aussage ist möglich'], a: 0, e: 'Mit 8 Jahren: KW(B) ≈ 346.970,82 €, Annuität ≈ 50.476,15 €.' },
    { t: 'summary', h: 'Musterlösung kompakt', points: ['KW(A) ≈ 107.335 €, KW(B) ≈ 151.580 €.', 'Annuität A ≈ 20.143 €, B ≈ 28.447 €.', 'Beide absolut vorteilhaft, B relativ vorteilhafter.', 'Unterschiedliche Laufzeiten: nur die absolute Aussage ist ohne Zusatzannahmen zuverlässig.'] }
  ] });

praxis({ id: 'p-darlehen', c: 9, icon: '🏦', min: 14, src: 'KS-Klausur 15.01.2026 · Bsp. 5 · 14 Punkte', title: 'Annuitätendarlehen mit tilgungsfreien Jahren', sub: 'Tilgungsplan, Auszahlung, Effektivzins.',
  angabe: tbl([['Darlehen', '400.000 €'], ['Tilgungsform', 'nachschüssiges Annuitätendarlehen, 2 tilgungsfreie Jahre'], ['Laufzeit', '5 Jahre'], ['Zinssatz', '7 % p. a. nachschüssig'], ['Bearbeitungsgebühr', '1,75 % der Darlehenssumme'], ['Kreditprovision', '0,82 % der Darlehenssumme']]),
  cards: [
    { t: 'num', k: 'a) Tilgungsplan', q: 'Zinszahlung in den Jahren 1 und 2 (jeweils)?', a: 28000, u: '€', sol: '400.000 × 7 % = 28.000 €, keine Tilgung' },
    { t: 'num', q: 'Annuität für die Jahre 3–5?', a: 152420.67, u: '€', tol: 2, hint: 'Nur über 3 Tilgungsjahre verteilen.', sol: '400.000 × 0,07 / (1 − 1,07⁻³) = 152.420,67 €' },
    { t: 'num', q: 'Tilgung im Jahr 3?', a: 124420.67, u: '€', tol: 2, sol: '152.420,67 − 28.000 = 124.420,67 € → Restschuld 275.579,33 €' },
    { t: 'num', q: 'Zinsen im Jahr 4?', a: 19290.55, u: '€', tol: 2, sol: '275.579,33 × 7 % = 19.290,55 €' },
    { t: 'num', q: 'Tilgung im Jahr 5?', a: 142449.22, u: '€', tol: 3, sol: 'Restschuld nach Jahr 4: 275.579,33 − 133.130,12 = 142.449,22 €. Sie wird im Jahr 5 vollständig getilgt (Zinsen 9.971,45 €).' },
    { t: 'num', k: 'b) 2,5 P.', q: 'Tatsächlich ausbezahlter Betrag?', a: 389720, u: '€', sol: '400.000 × (1 − 0,0175 − 0,0082) = 389.720 €' },
    { t: 'num', k: 'c) 3 P.', q: 'Mittlere Restlaufzeit?', a: 4, u: 'Jahre', sol: '2 tilgungsfreie Jahre + (3 + 1)/2 = 4' },
    { t: 'num', q: 'Effektivverzinsung (Foliennäherung)?', a: 7.84, u: '%', tol: .01, sol: '(7 + 2,57/4) / (100 − 2,57) × 100 = 7,84 %' },
    { t: 'summary', h: 'Tilgungsplan', points: ['J1, J2: Zinsen 28.000 €, Tilgung 0.', 'J3: Zinsen 28.000, Tilgung 124.420,67, Rest 275.579,33.', 'J4: Zinsen 19.290,55, Tilgung 133.130,12, Rest 142.449,22.', 'J5: Zinsen 9.971,45, Tilgung 142.449,22, Rest 0.', 'Auszahlung 389.720 €, i_eff ≈ 7,84 %.'] }
  ] });

praxis({ id: 'p-stellplatz', c: 2, icon: '🅿️', min: 8, src: 'KS-Klausur 15.01.2026 · Bsp. 6 · 8 Punkte', title: 'Stellplatz: drei Zahlungsvarianten', sub: 'Barwertvergleich bei 5 %.',
  angabe: '<ul><li><strong>A</strong>: 10.000 € sofort und 10.000 € am Ende von Jahr 3</li><li><strong>B</strong>: 7.000 € am Ende von Jahr 1 und 13.000 € am Ende von Jahr 2</li><li><strong>C</strong>: 4 nachschüssige Jahreszahlungen à 5.000 €, erste am Ende von Jahr 2</li></ul><p>Kalkulationszins 5 % p. a.</p>',
  cards: [
    { t: 'num', q: 'Barwert von A?', a: 18638.38, u: '€', sol: '10.000 + 10.000/1,05³ = 18.638,38 €' },
    { t: 'num', q: 'Barwert von B?', a: 18458.05, u: '€', sol: '7.000/1,05 + 13.000/1,05² = 18.458,05 €' },
    { t: 'num', q: 'Wert der Rente C in t = 1?', a: 17729.75, u: '€', tol: 1, hint: 'Rentenbarwertfaktor für 4 Jahre', sol: '5.000 × 3,545951 = 17.729,75 €' },
    { t: 'num', q: 'Barwert von C in t = 0?', a: 16885.48, u: '€', tol: 1, sol: '17.729,75 / 1,05 = 16.885,48 €' },
    { t: 'mc', q: 'Empfehlung?', o: ['A', 'B', 'C'], a: 2, e: 'C hat den niedrigsten Barwert der Auszahlungen, obwohl nominal am meisten (20.000 €) gezahlt wird wie bei A und B.' },
    { t: 'summary', h: 'Musterlösung kompakt', points: ['A 18.638,38 €, B 18.458,05 €, C 16.885,48 €.', 'Empfehlung C. Alle drei zahlen nominal 20.000 €, entscheidend ist der Zeitpunkt.'] }
  ] });

praxis({ id: 'p-leverage', c: 6, icon: '🏗️', min: 10, src: 'KS-Klausur 15.01.2026 · Bsp. 7 · 13 Punkte', title: 'Highlevel AG: Leverage-Effekt', sub: 'EK durch FK ersetzen, FK-Zins steigt.',
  angabe: tbl([['Anlagevermögen', '700.000 €', 'Eigenkapital', '500.000 €'], ['Umlaufvermögen', '300.000 €', 'Fremdkapital', '500.000 €']]) + '<p>EBIT 120.000 €, FK-Zins 5 % p. a.<br>b) 200.000 € EK werden durch FK ersetzt, Bilanzsumme konstant, FK-Zins steigt auf 6 %, EBIT konstant.</p>',
  cards: [
    { t: 'num', k: 'a) 6 P.', q: 'Ergebnis vor Steuern (EBT)?', a: 95000, u: '€', sol: '120.000 − 500.000 × 5 % = 95.000 €' },
    { t: 'num', q: 'Gesamtkapitalrentabilität?', a: 12, u: '%', sol: '120.000 / 1.000.000 = 12 %' },
    { t: 'num', q: 'Eigenkapitalrentabilität?', a: 19, u: '%', sol: '95.000 / 500.000 = 19 %' },
    { t: 'num', k: 'b) 7 P.', q: 'Neue Zinsbelastung?', a: 42000, u: '€', sol: '700.000 × 6 % = 42.000 €' },
    { t: 'num', q: 'Neue Eigenkapitalrentabilität?', a: 26, u: '%', sol: '(120.000 − 42.000) / 300.000 = 26 %. Formel: 12 + (12 − 6) × 7/3 = 26 %' },
    { t: 'mc', q: 'Verbale Beurteilung?', o: ['Positiver Leverage: r_GK 12 % > i_FK 6 %. Die EK-Rendite steigt von 19 % auf 26 %, aber das Risiko (Zinslast, Abhängigkeit) steigt mit.', 'Negativer Leverage, weil der Zins gestiegen ist', 'Kein Effekt, weil EBIT gleich bleibt'], a: 0 },
    { t: 'summary', h: 'Musterlösung kompakt', points: ['a) EBT 95.000 €, r_GK 12 %, r_EK 19 %.', 'b) EBT 78.000 €, r_EK 26 %, positiver Leverage (12 % > 6 %).'] }
  ] });

praxis({ id: 'p-rinner', c: 9, icon: '🏡', min: 12, src: 'Kursbeispiel 19 · SS 2026', title: 'Familie Rinner: Tilgungsplan', sub: 'Annuitätendarlehen mit Nebenkosten.',
  angabe: tbl([['Darlehensbetrag', '300.000 €'], ['− 2 % Bearbeitungsgebühren', '−6.000 €'], ['− 1 % Zuzählungsprovision', '−3.000 €'], ['= ausbezahlt', '291.000 €'], ['Laufzeit', '6 Jahre, nachschüssiges Annuitätendarlehen'], ['Zinssatz', '4 % p. a.']]) + '<p>a) Tilgungsplan und Gesamtzinsbelastung · b) Effektivverzinsung</p>',
  cards: [
    { t: 'num', q: 'Annuität?', a: 57228.57, u: '€', tol: 1, sol: '300.000 × 0,04/(1 − 1,04⁻⁶) = 57.228,57 €' },
    { t: 'num', q: 'Restschuld nach Jahr 1?', a: 254771.43, u: '€', tol: 1, sol: 'Zinsen 12.000, Tilgung 45.228,57 → 300.000 − 45.228,57 = 254.771,43 €' },
    { t: 'num', q: 'Zinsen im Jahr 2?', a: 10190.86, u: '€', tol: 1, sol: '254.771,43 × 4 % = 10.190,86 €' },
    { t: 'num', q: 'Gesamtzinsbelastung über 6 Jahre?', a: 43371.43, u: '€', tol: 3, hint: 'Summe aller Annuitäten minus Darlehensbetrag', sol: '6 × 57.228,57 − 300.000 = 43.371,43 €' },
    { t: 'num', k: 'b)', q: 'Effektivverzinsung (Foliennäherung, mRLZ = 3,5)?', a: 5.01, u: '%', tol: .01, sol: '(4 + 3/3,5) / 97 × 100 = 5,01 %' },
    { t: 'summary', h: 'Musterlösung kompakt', points: ['Annuität 57.228,57 €, Gesamtzinsen 43.371,43 €.', 'Effektivzins ≈ 5,01 % p. a. (nominal 4 %).'] }
  ] });
