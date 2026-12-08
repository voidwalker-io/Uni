/* VO-Klausur-Modus für 601.660: Zuordnungen, „Formel anklicken“, Formel-Recall, Blitzrunde und Fehlerkiste.
   Grundlage sind die Studo-Berichte zur VO-Klausur 2026: überwiegend Wahr/Falsch, je ein paar Zuordnungs- und
   Formelaufgaben und 3 kurze Rechnungen mit je 3 Punkten. Positiv ab 25 von 45 Punkten.
   Diese Datei wird vor dem Hauptskript geladen. Ihre Funktionen greifen erst beim Aufruf auf dessen Globals zu
   (questions, chapters, data, save, go, paint, gradeStats, theoryFields, theoryResult, exact, shuffle, random). */

/* Zuordnungsaufgaben: jeder linke Begriff gehört zu genau einer rechten Beschreibung. */
const VO_ZUORDNUNG=[
 {c:0,t:'Ordne jeder Investitionsart das passende Beispiel zu.',p:[
  ['Errichtungsinvestition','Ein neues Werk wird bei der Gründung gebaut.'],
  ['Ersatzinvestition','Eine verbrauchte Maschine wird durch eine gleichartige ersetzt.'],
  ['Erweiterungsinvestition','Eine zusätzliche Anlage erhöht die Kapazität.'],
  ['Rationalisierungsinvestition','Eine neue Anlage senkt die Stückkosten bei gleicher Leistung.'],
  ['Finanzinvestition','Das Unternehmen kauft Anleihen oder Beteiligungen.']],
  e:'Errichtung bei der Gründung, danach laufende Investitionen: Ersatz, Erweiterung, Rationalisierung. Finanzinvestitionen sind keine Sachinvestitionen.'},
 {c:1,t:'Ordne jedem statischen Verfahren sein Entscheidungskriterium zu.',p:[
  ['Kostenvergleichsrechnung','niedrigste Kosten pro Periode'],
  ['Gewinnvergleichsrechnung','höchster Gewinn pro Periode'],
  ['Rentabilitätsvergleichsrechnung','höchste Verzinsung des durchschnittlich gebundenen Kapitals'],
  ['Amortisationsrechnung','kürzeste Zeit, bis das eingesetzte Kapital zurückgeflossen ist']],
  e:'Statische Verfahren rechnen mit einer repräsentativen Durchschnittsperiode. Jede Methode beantwortet eine andere Frage.'},
 {c:1,t:'Ordne jeder Größe der statischen Rechnung ihre Formel zu.',p:[
  ['Kalkulatorische Abschreibung','(AW − RW) / n'],
  ['Kalkulatorische Zinsen','(AW + RW) / 2 × i'],
  ['Durchschnittlich gebundenes Kapital','(AW + RW) / 2'],
  ['Rentabilität','(Gewinn + kalk. Zinsen) / Ø Kapitaleinsatz × 100'],
  ['Amortisationsdauer (Durchschnittsmethode)','(Kapitaleinsatz − RW) / (Ø Gewinn + kalk. AfA)']],
  e:'Merksatz: Abschreibung mit Minus, Kapitalbindung mit Plus. Zinsen und AfA bilden zusammen mit dem Gewinn die Basis für Rentabilität und Amortisation.'},
 {c:2,t:'Ordne jedem Faktor seine Aufgabe zu.',p:[
  ['(1 + i)ⁿ','Endwert einer Einzelzahlung'],
  ['(1 + i)⁻ⁿ','Barwert einer Einzelzahlung'],
  ['[1 − (1 + i)⁻ⁿ] / i','Barwert einer nachschüssigen Rente je 1 € Rate'],
  ['[(1 + i)ⁿ − 1] / i','Endwert einer nachschüssigen Rente je 1 € Rate'],
  ['i / [1 − (1 + i)⁻ⁿ]','verteilt einen Barwert auf gleich hohe Raten (Annuität)']],
  e:'Auf- und Abzinsungsfaktor bewerten Einzelzahlungen. Rentenbarwert- und Rentenendwertfaktor bewerten Reihen. Der Annuitätenfaktor ist der Kehrwert des Rentenbarwertfaktors.'},
 {c:2,t:'Ordne jeder Excel-Funktion ihr Ergebnis zu.',p:[
  ['RMZ','konstante Rate (Annuität) einer Zahlungsreihe'],
  ['BW','Barwert gleich hoher Zahlungen'],
  ['ZW','Endwert gleich hoher Zahlungen'],
  ['NBW','Barwert der Zahlungen ab Periode 1, ohne t = 0'],
  ['IKV','interner Zinsfuß einer Zahlungsreihe']],
  e:'Achtung bei NBW: Excel diskontiert schon den ersten Wert. Die Anschaffungsauszahlung in t = 0 addierst du separat.'},
 {c:3,t:'Ordne jeder dynamischen Methode ihre Vorteilhaftigkeitsregel zu.',p:[
  ['Kapitalwertmethode','Kapitalwert größer als null'],
  ['Annuitätenmethode','Annuität größer als null'],
  ['Interne-Zinsfuß-Methode','interner Zinsfuß größer als der Kalkulationszins'],
  ['Dynamische Amortisationsrechnung','Amortisationszeit kürzer als die geforderte Höchstdauer']],
  e:'Kapitalwert und Annuität haben bei gleicher Laufzeit dasselbe Vorzeichen. Der IZF ist der Zins, bei dem der Kapitalwert genau null ist.'},
 {c:4,t:'Ordne jedem Nutzungsdauerbegriff seine Bedeutung zu.',p:[
  ['Technische Nutzungsdauer','Zeitraum, in dem die Anlage physisch nutzbar ist'],
  ['Wirtschaftliche Nutzungsdauer','finanziell bester Einsatzzeitraum'],
  ['Rechtliche Nutzungsdauer','Begrenzung etwa durch Verträge oder Schutzrechte'],
  ['Betriebsgewöhnliche Nutzungsdauer','steuerliche Vorgabe als Bezugspunkt für die AfA']],
  e:'Gerechnet wird in der VO mit der wirtschaftlichen Nutzungsdauer. Sie ist höchstens so lang wie die technische.'},
 {c:5,t:'Ordne jeder Größe im Steuermodell ihre Berechnung zu.',p:[
  ['Steuerbemessungsgrundlage','EZÜ − steuerliche AfA'],
  ['Steuerzahlung','(EZÜ − AfA) × s'],
  ['EZÜ nach Steuern','EZÜ − (EZÜ − AfA) × s'],
  ['Kalkulationszins nach Steuern','i × (1 − s)']],
  e:'Die Anschaffung wirkt steuerlich nur über die AfA. Auch der Kalkulationszins wird gekürzt, weil die Alternativanlage ebenfalls besteuert wird.'},
 {c:6,t:'Ordne jede Finanzierungsart nach Herkunft und Rechtsstellung ein.',p:[
  ['Beteiligungsfinanzierung','Außen- und Eigenfinanzierung'],
  ['Kreditfinanzierung','Außen- und Fremdfinanzierung'],
  ['Selbstfinanzierung','Innen- und Eigenfinanzierung'],
  ['Finanzierung aus Rückstellungen','Innen- und Fremdfinanzierung']],
  e:'Herkunft fragt, woher das Geld kommt (von außen oder aus dem Umsatzprozess). Rechtsstellung fragt, ob Eigen- oder Fremdkapital entsteht.'},
 {c:7,t:'Ordne jeder Form der Kapitalerhöhung ihr Merkmal zu.',p:[
  ['Ordentliche Kapitalerhöhung','HV-Beschluss mit Dreiviertelmehrheit, Ausgabe junger Aktien'],
  ['Bedingte Kapitalerhöhung','zweckgebunden, etwa für Wandel- oder Optionsanleihen'],
  ['Genehmigtes Kapital','Vorstand wird für höchstens fünf Jahre ermächtigt'],
  ['Kapitalerhöhung aus Gesellschaftsmitteln','Rücklagen werden umgebucht, es fließt kein Geld zu']],
  e:'Die ersten drei sind effektive Kapitalerhöhungen mit Mittelzufluss. Die nominelle Erhöhung aus Gesellschaftsmitteln bringt Gratisaktien.'},
 {c:8,t:'Ordne jeder kurzfristigen Finanzierung die passende Beschreibung zu.',p:[
  ['Lieferantenkredit','Zahlungsziel des Lieferanten, teuer wegen entgangenen Skontos'],
  ['Kontokorrentkredit','Kreditrahmen auf dem laufenden Bankkonto'],
  ['Lombardkredit','besichert durch verpfändete bewegliche Sachen oder Rechte'],
  ['Diskontkredit','Bank kauft einen noch nicht fälligen Wechsel an'],
  ['Avalkredit','Bank stellt ihre Kreditwürdigkeit (Bürgschaft, Garantie) zur Verfügung']],
  e:'Aval- und Akzeptkredit sind Kreditleihe: Die Bank gibt kein Geld, sondern ihren Namen.'},
 {c:9,t:'Ordne jeder Tilgungsform ihren Verlauf zu.',p:[
  ['Ratendarlehen','gleiche Tilgung, sinkende Zinsen, sinkende Gesamtzahlung'],
  ['Annuitätendarlehen','gleiche Gesamtzahlung, steigender Tilgungsanteil'],
  ['Endfälliges Darlehen','nur Zinsen während der Laufzeit, Tilgung am Ende']],
  e:'Beim Annuitätendarlehen sinkt der Zinsanteil, weil die Restschuld sinkt. Dadurch steigt bei gleicher Rate die Tilgung.'},
 {c:9,t:'Ordne jeder Größe beim Darlehen ihre Bedeutung zu.',p:[
  ['Nominalzins','vereinbarter Zinssatz auf den Nennbetrag'],
  ['Damnum (Disagio)','Abschlag bei der Auszahlung des Darlehens'],
  ['Mittlere Restlaufzeit','durchschnittliche Dauer der Kapitalüberlassung'],
  ['Effektivzins','tatsächliche Verzinsung unter Berücksichtigung des Damnums']],
  e:'Das Damnum wird über die mittlere Restlaufzeit verteilt. Deshalb liegt der Effektivzins über dem Nominalzins.'},
 {c:10,t:'Ordne Leasing- und Factoringformen ihr Merkmal zu.',p:[
  ['Operating Lease','kurzfristig kündbar, Investitionsrisiko beim Leasinggeber'],
  ['Finance Lease','feste Grundmietzeit, Risiko beim Leasingnehmer'],
  ['Echtes Factoring','Factor übernimmt das Ausfallrisiko (Delkredere)'],
  ['Unechtes Factoring','Ausfallrisiko bleibt beim verkaufenden Unternehmen']],
  e:'Beim Factoring ist die Delkrederefunktion der Unterschied. Beim Leasing entscheidet, wer das Investitionsrisiko trägt.'},
 {c:11,t:'Ordne jeder Form der Innenfinanzierung ihre Quelle zu.',p:[
  ['Offene Selbstfinanzierung','einbehaltene, ausgewiesene Gewinne'],
  ['Stille Selbstfinanzierung','stille Reserven, etwa durch Unterbewertung von Aktiva'],
  ['Finanzierung aus Abschreibungen','über die Umsatzerlöse verdiente AfA-Gegenwerte'],
  ['Finanzierung aus Rückstellungen','Aufwand heute, Auszahlung erst später'],
  ['Vermögensumschichtung','Verkauf nicht betriebsnotwendigen Vermögens']],
  e:'Abschreibungen finanzieren nur, wenn die Preise die Kosten decken. Vermögensumschichtung ist ein Aktivtausch und keine Kapitalzufuhr von außen.'}
];

/* „Formel anklicken“: Option 0 ist richtig, die Reihenfolge wird beim Anzeigen gemischt. */
const VO_FORMELN=[
 {c:1,q:'Kalkulatorische Zinsen bei linearer Kapitalfreisetzung',o:['(AW + RW) / 2 × i','(AW − RW) / 2 × i','(AW − RW) / n × i','AW × i'],e:'Durchschnittlich gebunden ist (AW + RW)/2, weil der Restwert bis zum Ende gebunden bleibt.'},
 {c:1,q:'Kalkulatorische Abschreibung',o:['(AW − RW) / n','(AW + RW) / n','AW / n − RW','(AW + RW) / 2 / n'],e:'Abgeschrieben wird nur der Wertverlust AW − RW, verteilt auf n Jahre.'},
 {c:1,q:'Rentabilität (statisch)',o:['(Gewinn + kalk. Zinsen) / Ø Kapitaleinsatz × 100','Gewinn / AW × 100','(Gewinn − kalk. Zinsen) / Ø Kapitaleinsatz × 100','(Gewinn + AfA) / Ø Kapitaleinsatz × 100'],e:'Die kalkulatorischen Zinsen werden zurückaddiert, weil die Verzinsung des Kapitals ja gerade gemessen werden soll.'},
 {c:1,q:'Rentabilität einer Rationalisierungsinvestition',o:['Kostenersparnis / Ø Kapitaleinsatz × 100','Kostenersparnis / AW × 100','(Kostenersparnis + AfA) / Ø Kapitaleinsatz × 100','Ø Kapitaleinsatz / Kostenersparnis'],e:'Bei Rationalisierung tritt die Kostenersparnis an die Stelle des Gewinns.'},
 {c:1,q:'Amortisationsdauer nach der Durchschnittsmethode',o:['(Kapitaleinsatz − RW) / (Ø Gewinn + kalk. AfA)','Kapitaleinsatz / Ø Gewinn','(Kapitaleinsatz + RW) / (Ø Gewinn + kalk. AfA)','(Kapitaleinsatz − RW) / (Ø Gewinn − kalk. AfA)'],e:'Der Rückfluss ist Gewinn plus AfA, denn die AfA ist Aufwand ohne Auszahlung.'},
 {c:1,q:'Kritische Menge zweier Anlagen A und B',o:['(Fixkosten B − Fixkosten A) / (var. Stückkosten A − var. Stückkosten B)','(Fixkosten B + Fixkosten A) / (var. Stückkosten A + var. Stückkosten B)','(var. Stückkosten A − var. Stückkosten B) / (Fixkosten B − Fixkosten A)','Fixkosten A / var. Stückkosten A'],e:'Setze die Kostenfunktionen gleich und löse nach x auf: Differenz der Fixkosten durch Differenz der variablen Stückkosten.'},
 {c:2,q:'Endwert einer nachschüssigen Rente',o:['R × [(1 + i)ⁿ − 1] / i','R × [1 − (1 + i)⁻ⁿ] / i','R × (1 + i)ⁿ','R / i'],e:'Der Rentenendwertfaktor zinst jede Rate bis zum Ende auf.'},
 {c:2,q:'Effektiver Jahreszins bei m Zinsgutschriften pro Jahr',o:['(1 + j/m)ᵐ − 1','j / m','(1 + j)ᵐ − 1','j × m'],e:'Der Periodenzins j/m wird m-mal im Jahr verzinst.'},
 {c:3,q:'Annuität aus dem Kapitalwert',o:['KW × i / [1 − (1 + i)⁻ⁿ]','KW × [1 − (1 + i)⁻ⁿ] / i','KW / n','KW × (1 + i)ⁿ'],e:'Multipliziere den Kapitalwert mit dem Annuitätenfaktor (Wiedergewinnungsfaktor).'},
 {c:3,q:'Interner Zinsfuß durch lineare Interpolation',o:['i₁ − KW₁ × (i₂ − i₁) / (KW₂ − KW₁)','i₁ + KW₁ × (i₂ − i₁) / (KW₂ − KW₁)','i₂ − KW₁ × (i₂ − i₁) / (KW₂ + KW₁)','(i₁ + i₂) / 2'],e:'So steht es im Tutoriumsblatt. Wähle zwei Versuchszinsen mit Kapitalwerten unterschiedlichen Vorzeichens.'},
 {c:4,q:'Kapitalwert einer Kette mit einmaliger identischer Wiederholung',o:['KW_Grund + KW_Folge,max × (1 + i)⁻ⁿ','KW_Grund + KW_Folge,max','KW_Grund × (1 + i)⁻ⁿ + KW_Folge,max','(KW_Grund + KW_Folge,max) × (1 + i)ⁿ'],e:'Der Folge-Kapitalwert gilt am Start der Folgeinvestition. Er wird um die Nutzungsdauer n der Grundinvestition abgezinst.'},
 {c:5,q:'Einzahlungsüberschuss nach Steuern',o:['EZÜ − (EZÜ − AfA) × s','EZÜ × (1 − s)','(EZÜ − AfA) × (1 − s)','EZÜ − AfA × s'],e:'Besteuert wird der Gewinn EZÜ − AfA. Abgezogen wird nur die Steuer, nicht die AfA selbst.'},
 {c:5,q:'Kalkulationszins nach Steuern',o:['i × (1 − s)','i / (1 − s)','i − s','i × s'],e:'Auch die Alternativanlage wird besteuert (Verfügbarkeitsäquivalenz).'},
 {c:6,q:'Eigenkapitalrentabilität mit Leverage',o:['r_GK + (r_GK − i_FK) × FK / EK','r_GK − (r_GK − i_FK) × FK / EK','r_GK + (i_FK − r_GK) × EK / FK','(r_GK − i_FK) × FK / EK'],e:'Positiver Leverage, solange r_GK über i_FK liegt. Der Verschuldungsgrad FK/EK verstärkt den Effekt.'},
 {c:6,q:'Gesamtkapitalrentabilität (Tutoriumsblatt)',o:['(EBT + FK-Zinsen) / Ø GK × 100','EBT / Ø GK × 100','(EBT − FK-Zinsen) / Ø GK × 100','(EBT + FK-Zinsen) / Ø EK × 100'],e:'Das Gesamtkapital verdient Gewinn und Fremdkapitalzinsen. Deshalb werden die Zinsen zurückaddiert.'},
 {c:6,q:'Eigenkapitalrentabilität (Tutoriumsblatt)',o:['Ergebnis vor Steuern / Ø EK × 100','(EBT + FK-Zinsen) / Ø EK × 100','Ergebnis vor Steuern / Ø GK × 100','Jahresüberschuss / Grundkapital × 100'],e:'Das Eigenkapital verdient das Ergebnis nach FK-Zinsen. Bezugsgröße ist das durchschnittliche Eigenkapital.'},
 {c:7,q:'Theoretischer Mittelkurs nach der Kapitalerhöhung',o:['(Anzahl alt × Kurs alt + Anzahl neu × Kurs neu) / (Anzahl alt + Anzahl neu)','(Kurs alt + Kurs neu) / 2','(Anzahl alt × Kurs neu + Anzahl neu × Kurs alt) / (Anzahl alt + Anzahl neu)','(Anzahl alt × Kurs alt − Anzahl neu × Kurs neu) / (Anzahl alt − Anzahl neu)'],e:'Gewichteter Durchschnitt aus alten und jungen Aktien.'},
 {c:7,q:'Rechnerischer Wert des Bezugsrechts',o:['Kurs alt − Mittelkurs','Mittelkurs − Ausgabekurs','Kurs alt − Ausgabekurs','(Kurs alt − Ausgabekurs) / Bezugsverhältnis'],e:'Das Bezugsrecht gleicht den Kursverlust der Altaktie aus. Gleichwertig: (Kurs alt − Ausgabekurs) / (Bezugsverhältnis + 1).'},
 {c:7,q:'Bezugsverhältnis',o:['Anzahl alter Aktien / Anzahl junger Aktien','Anzahl junger Aktien / Anzahl alter Aktien','Grundkapital neu / Grundkapital alt','Ausgabekurs / Kurs alt'],e:'Wie viele alte Aktien braucht man für eine junge Aktie?'},
 {c:7,q:'Anzahl junger Aktien bei einer Erhöhung des Grundkapitals',o:['Erhöhungsbetrag des Grundkapitals / Nennwert','Erhöhungsbetrag des Grundkapitals / Ausgabekurs','Mittelzufluss / Nennwert','Grundkapital alt / Ausgabekurs'],e:'Grundkapital rechnet immer in Nennwerten. Den Ausgabekurs brauchst du erst für den Mittelzufluss: Anzahl × Ausgabekurs.'},
 {c:8,q:'Jahreszins des Lieferantenkredits (Skonto)',o:['Skontosatz × 360 / (Zahlungsziel − Skontofrist)','Skontosatz × 360 / Zahlungsziel','Skontosatz × 360 / Skontofrist','Skontosatz × (Zahlungsziel − Skontofrist) / 360'],e:'Den Kredit nutzt man nur von der Skontofrist bis zum Zahlungsziel.'},
 {c:9,q:'Mittlere Restlaufzeit eines Ratendarlehens',o:['tilgungsfreie Perioden + (Tilgungsperioden + 1) / 2','tilgungsfreie Perioden + Tilgungsperioden / 2','(tilgungsfreie Perioden + Tilgungsperioden) / 2','tilgungsfreie Perioden + (Tilgungsperioden − 1) / 2'],e:'Das +1 kommt daher, dass jede Tilgung am Periodenende erfolgt.'},
 {c:9,q:'Effektivzins nach der VO-Näherung (Werte in Prozent)',o:['(i_nom + Damnum / mRLZ) / (100 − Damnum) × 100','(i_nom + Damnum × mRLZ) / (100 − Damnum) × 100','i_nom + Damnum / mRLZ','(i_nom + Damnum / mRLZ) / 100 × 100'],e:'Das Damnum wird über die mittlere Restlaufzeit verteilt. Bezogen wird alles auf den tatsächlich ausgezahlten Betrag 100 − Damnum.'},
 {c:9,q:'Annuität eines Darlehens',o:['K₀ × i / [1 − (1 + i)⁻ⁿ]','K₀ / n + K₀ × i','K₀ × (1 + i)ⁿ / n','K₀ × i'],e:'K₀ / n + Zinsen beschreibt die erste Rate eines Ratendarlehens, nicht die Annuität.'},
 {c:11,q:'Zuweisung zur gesetzlichen Rücklage',o:['5 % des um einen Verlustvortrag geminderten JÜ, bis die gebundenen Rücklagen 10 % des Nennkapitals erreichen','10 % des JÜ, bis die Rücklagen 5 % des Nennkapitals erreichen','5 % des Bilanzgewinns ohne Obergrenze','25 % des JÜ, bis die Rücklagen 50 % des Nennkapitals erreichen'],e:'Gebundene Kapitalrücklage und gesetzliche Rücklage zählen gemeinsam zur 10-%-Grenze.'}
];

/* Klausurfallen und Strategie aus Studo-Berichten und den Foliensätzen. */
const VO_FALLEN=[
 ['Ein Wort entscheidet','Studierende raten im Studo-Wiki, jede Frage sehr genau zu lesen. Oft dreht ein einzelnes Wort wie „immer“, „nur“, „höchstens“ oder „jeweils am Periodenende“ die Aussage.'],
 ['Theorie bringt die meisten Punkte','Rund 36 der 45 Punkte sind Theorie. Mehrere Berichte sagen, dass die Theorie anspruchsvoll geprüft wird und auch Inhalte aus der Vorlesung vorkommen, die nicht wörtlich auf den Folien stehen.'],
 ['Formeln auswendig können','Ein Bericht vom April 2026: Die Rechnungen brauchen meistens Formeln, die nicht in der Formelsammlung stehen. Übe deshalb den Formel-Recall, bis du jede Formel ohne Blick aufschreiben kannst.'],
 ['Rechnen am Laptop','Im Juni 2026 waren laut Studo kein eigener Taschenrechner erlaubt, nur Excel oder der Rechner am Laptop. Im November 2026 wurde der Online-Rechner genannt. Übe mit genau diesen Werkzeugen.'],
 ['Zahlen sind individuell','Die Rechnungen unterscheiden sich von Person zu Person, auch am gleichen Termin. Genannt wurden z. B. kalkulatorische Zinsen (April 2026), Mittelkurs (Mai 2026), Skonto, Barwert, Endwert, mittlere Restlaufzeit und AfA.'],
 ['Nennwert oder Ausgabekurs?','Die Anzahl junger Aktien rechnest du über den Nennwert (Erhöhung des Grundkapitals ÷ Nennwert). Den Mittelzufluss rechnest du über den Ausgabekurs (Anzahl × Ausgabekurs).'],
 ['Excel-NBW','NBW diskontiert schon den ersten Wert. Die Auszahlung in t = 0 addierst du außerhalb der Funktion.'],
 ['Runden','Runde erst das Endergebnis. Zwischenergebnisse mit voller Genauigkeit weiterverwenden.'],
 ['Bestehen','Positiv ab 25 von 45 Punkten. Mit sicherer Theorie (W/F) und zwei richtigen Rechnungen hast du die Grenze schon deutlich überschritten.']
];

/* Notenspiegel aus Studo (Screenshots der Notenstatistik). */
const VO_NOTEN=[
 {t:'16.04.2026',avg:'3,44',n:32,d:[0,8,9,8,7]},
 {t:'November 2026',avg:'3,46',n:96,d:[6,12,31,26,21]}
];

const VO_BOX_DAYS=[0,1,3,7];
const VO_DAY=864e5;
let voMode='home', voState=null;

function voBox(){if(!data.box||typeof data.box!=='object')data.box={};return data.box;}
/* Leitner-Fehlerkiste: Ein Fehler setzt die Karte auf Stufe 0 (sofort fällig).
   Jede richtige Wiederholung hebt sie eine Stufe (1, 3, 7 Tage). Danach verlässt sie die Kiste. */
function voBoxUpdate(key,ok){
  if(!/^[qmf]\d+$/.test(key))return;
  const box=voBox(), item=box[key];
  if(!ok){box[key]={l:0,d:Date.now()};return;}
  if(!item||item.d>Date.now())return;
  const l=item.l+1;
  if(l>=VO_BOX_DAYS.length)delete box[key];
  else box[key]={l,d:Date.now()+VO_BOX_DAYS[l]*VO_DAY};
}
function voDue(){const now=Date.now();return Object.entries(voBox()).filter(([,v])=>v.d<=now).sort((a,b)=>a[1].d-b[1].d).map(([k])=>k);}
function voStat(key){const s=data.stats[key];return s?s[1]/s[0]:null;}

/* Wählt bevorzugt Aufgaben, die noch nie oder zuletzt schlecht gelöst wurden. */
function voPickIndex(list,prefix,last){
  const weighted=list.map((_,i)=>{const s=data.stats[prefix+i];return {i,w:s?1+3*(1-s[1]/s[0]):5};}).filter(x=>x.i!==last||list.length===1);
  let r=Math.random()*weighted.reduce((a,b)=>a+b.w,0);
  for(const x of weighted){r-=x.w;if(r<=0)return x.i;}
  return weighted[weighted.length-1].i;
}
function voReadiness(){
  return chapters.map((_,c)=>{
    let total=0,seen=0,n=0,y=0;
    questions.forEach((q,id)=>{if(q.c!==c)return;total++;const s=data.stats['q'+id];if(s){seen++;n+=s[0];y+=s[1];}});
    [['m',VO_ZUORDNUNG],['f',VO_FORMELN]].forEach(([p,list])=>list.forEach((x,i)=>{if(x.c!==c)return;const s=data.stats[p+i];if(s){n+=s[0];y+=s[1];}}));
    const cov=total?seen/total:0, acc=n?y/n:0;
    return {c,cov,acc,n,score:Math.round((0.4*cov+0.6*acc)*100)};
  });
}
function voDaysLeft(){
  if(!data.voDate)return null;
  const target=new Date(data.voDate+'T00:00:00'), today=new Date();today.setHours(0,0,0,0);
  return Math.round((target-today)/VO_DAY);
}
const voPts=n=>fmt(n,Number.isInteger(n)?0:1);

/* ---------- Seiten ---------- */
function voPage(){
  const body={home:voHome,blitz:voBlitz,match:voMatch,formula:voFormula,recall:voRecall,box:voBoxPage}[voMode]||voHome;
  const back=voMode==='home'?'':'<button class="secondary" data-vo="home">← VO-Cockpit</button>';
  return `<div class="vo-wrap">${back}${body()}</div>`;
}
function voHome(){
  const ready=voReadiness(), due=voDue().length, days=voDaysLeft();
  const weakest=[...ready].sort((a,b)=>a.score-b.score)[0];
  const overall=Math.round(ready.reduce((a,b)=>a+b.score,0)/ready.length);
  const countdown=days===null?'Trag dein Prüfungsdatum ein, dann zählt die App die Tage.':days<0?'Der eingetragene Termin liegt in der Vergangenheit.':days===0?'<strong>Heute ist Klausur.</strong> Wiederhole nur noch die Fehlerkiste und die Formeln.':`<strong>Noch ${days} ${days===1?'Tag':'Tage'}</strong> bis zur Klausur.`;
  const modes=[
   ['blitz','⚡','Blitzrunde','10 Wahr/Falsch-Aussagen im Klausurtempo, mit sofortiger Erklärung.'],
   ['match','🔗','Zuordnen',`${VO_ZUORDNUNG.length} Zuordnungsaufgaben wie in der Klausur.`],
   ['formula','🧮','Formel anklicken',`${VO_FORMELN.length} Formelfragen mit typischen Verwechslungen.`],
   ['recall','🧠','Formel-Recall','Formel aus dem Kopf aufschreiben, aufdecken, selbst bewerten.'],
   ['box','📦','Fehlerkiste',due?`${due} ${due===1?'Karte ist':'Karten sind'} jetzt fällig.`:`${Object.keys(voBox()).length} Karten, gerade nichts fällig.`]
  ];
  return intro('VO-Klausur 601.660','Alles für die Vorlesungsprüfung an einem Ort: Format, Fallen und gezieltes Training für die Aufgabentypen aus den Studo-Berichten.')+
  `<div class="grid two section"><article class="card vo-facts"><p class="eyebrow">So läuft die Klausur</p><h2>45 Punkte · positiv ab 25</h2><ul>
   <li><strong>Theorie:</strong> großteils Wahr/Falsch (je 1 P), dazu Zuordnungs- und Formelaufgaben.</li>
   <li><strong>Rechnen:</strong> 3 kurze Rechnungen zu je 3 P, meist mit ein bis zwei Formeln.</li>
   <li><strong>Hilfsmittel:</strong> Formelsammlung, Rechner am Laptop bzw. Online-Rechner und Excel. Kein eigener Taschenrechner.</li>
   <li><strong>Prüfungsstoff:</strong> der ganze Foliensatz und der Vortrag in der VO.</li></ul>
   <p class="small muted">Quelle: LV-Beschreibung und Studo-Berichte 2026. Prüfe die Regeln für deinen Termin in Moodle.</p></article>
   <article class="card"><p class="eyebrow">Dein Stand</p><h2>${overall} % klausurbereit</h2><div class="progress" role="progressbar" aria-label="Klausurbereitschaft" aria-valuenow="${overall}"><span style="width:${overall}%"></span></div>
   <p>${countdown}</p><label class="vo-date">Prüfungsdatum <input type="date" id="voDate" value="${data.voDate||''}"></label>
   ${weakest?`<p>Größte Lücke: <strong>${chapters[weakest.c][0]}</strong>.</p><div class="actions"><button class="primary" data-quiz-chapter="${weakest.c}">Dieses Kapitel üben</button>${due?'<button class="secondary" data-vo="box">Fehlerkiste leeren</button>':''}</div>`:''}</article></div>
  <section class="section"><h2>Trainingsmodi</h2><div class="lx-row">${modes.map(([m,ic,t,d])=>`<button class="lx-tile" data-vo="${m}"><span class="lx-ic">${ic}</span><span><b>${t}</b><small>${d}</small></span></button>`).join('')}
   <button class="lx-tile" data-do="timed"><span class="lx-ic">⏱</span><span><b>Probeklausur 45 min</b><small>Neues VO-Format mit 45 Punkten und Auswertung.</small></span></button>
   <button class="lx-tile" data-calc-set="studo"><span class="lx-ic">✍️</span><span><b>Rechnungen aus Studo</b><small>Die berichteten Rechentypen mit wechselnden Zahlen.</small></span></button></div></section>
  <section class="section"><h2>Bereitschaft je Kapitel</h2><p class="muted small">Mischung aus Abdeckung (wie viele Fragen du gesehen hast) und Trefferquote.</p><div class="card vo-bars">${ready.map(r=>`<div class="vo-bar"><button class="linkish" data-quiz-chapter="${r.c}">${chapters[r.c][0]}</button><div class="progress" aria-label="${chapters[r.c][0]}: ${r.score} %"><span style="width:${r.score}%"></span></div><span>${r.score} %</span></div>`).join('')}</div></section>
  <section class="section"><h2>Klausurfallen und Strategie</h2><div class="grid two">${VO_FALLEN.map(([t,d])=>`<article class="card"><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></section>
  <section class="section"><h2>Notenspiegel</h2><div class="grid two">${VO_NOTEN.map(nt=>{const max=Math.max(...nt.d);return `<article class="card"><p class="eyebrow">${nt.t} · ${nt.n} Noten</p><h3>Ø ${nt.avg}</h3><div class="vo-hist" role="img" aria-label="Notenverteilung ${nt.d.map((v,i)=>`Note ${i+1}: ${v}`).join(', ')}">${nt.d.map((v,i)=>`<div><span style="height:${max?v/max*100:0}%"></span><small>${i+1}</small><b>${v}</b></div>`).join('')}</div></article>`;}).join('')}</div><p class="small muted">Quelle: in Studo geteilte Notenstatistiken. An beiden Terminen waren rund 22 % der Noten negativ.</p></section>`;
}

/* Blitzrunde: 10 W/F-Aussagen, bevorzugt aus den VO-Folienfragen. */
function voStartBlitz(){
  const tf=questions.map((q,id)=>({q,id})).filter(({q})=>q.k==='W/F');
  const vo=shuffle(tf.filter(({id})=>id>=voQuestionStart)).slice(0,7);
  const rest=shuffle(tf.filter(({id})=>id<voQuestionStart)).slice(0,10-vo.length);
  voState={kind:'blitz',items:shuffle([...vo,...rest]).map(x=>x.id),i:0,right:0,answer:null,start:Date.now()};
}
function voBlitz(){
  if(voState?.kind!=='blitz')voStartBlitz();
  const s=voState;
  if(s.i>=s.items.length){
    const sec=Math.round((Date.now()-s.start)/1000);
    return `<article class="card lx-done"><div class="big">${s.right>=8?'🏆':s.right>=6?'👍':'📚'}</div><h2>${s.right} von ${s.items.length} richtig</h2><p>${sec} Sekunden, also rund ${Math.round(sec/s.items.length)} s pro Aussage. In der Klausur hast du etwa 60 s pro Punkt.</p><p>Falsch beantwortete Aussagen liegen jetzt in der Fehlerkiste.</p><div class="actions" style="justify-content:center"><button class="primary" data-vo="blitz-new">Neue Runde</button><button class="secondary" data-vo="box">Zur Fehlerkiste</button></div></article>`;
  }
  const id=s.items[s.i], q=questions[id], answered=s.answer!==null, ok=answered&&s.answer===q.a[0];
  return `<div class="lx-player"><div class="lx-top"><div class="lx-bar"><span style="width:${s.i/s.items.length*100}%"></span></div><span class="lx-xp">${s.right} ✓</span></div>
  <article class="lx-card"><p class="kicker">${chapters[q.c][0]} · Aussage ${s.i+1}/${s.items.length}</p><h2>${q.p}</h2>
  <div class="lx-opts vo-tf">${['Wahr','Falsch'].map((o,k)=>`<button class="lx-opt ${answered?(k===q.a[0]?'ok':k===s.answer?'bad':''):''}" data-vo-tf="${k}" ${answered?'disabled':''}><span class="k">${o[0]}</span>${o}</button>`).join('')}</div></article>
  ${answered?`<div class="lx-foot"><div class="lx-fb ${ok?'ok':'bad'}" role="status"><strong>${ok?'Richtig':'Falsch'}</strong><p>${q.e}</p></div><div class="lx-btns"><button class="primary" data-vo="blitz-next">Weiter</button></div></div>`:''}</div>`;
}

/* Zuordnen: Dropdown je Zeile. */
function voNewMatch(i=voPickIndex(VO_ZUORDNUNG,'m',voState?.i),box=false){
  voState={kind:'match',i,order:shuffle(VO_ZUORDNUNG[i].p.map((_,k)=>k)),answer:null,box};
}
function voMatchFields(m,order,name,answer,disabled){
  return `<div class="vo-match">${m.p.map(([left],row)=>{const a=answer?.[row]??-1;const mark=disabled&&answer?(a===row?'ok':'bad'):'';return `<label class="vo-row ${mark}"><span>${left}</span><select name="${name}_${row}" ${disabled?'disabled':''}><option value="-1">— wählen —</option>${order.map(k=>`<option value="${k}" ${a===k?'selected':''}>${m.p[k][1]}</option>`).join('')}</select>${disabled&&answer&&a!==row?`<small>Richtig: ${m.p[row][1]}</small>`:''}</label>`;}).join('')}</div>`;
}
function voMatch(){
  if(voState?.kind!=='match')voNewMatch();
  const s=voState, m=VO_ZUORDNUNG[s.i], done=s.answer!==null;
  const right=done?s.answer.filter((a,row)=>a===row).length:0;
  return `<article class="card"><span class="tag">${chapters[m.c][0]} · Zuordnung · 3 P</span><h2>${m.t}</h2><form id="voMatchForm">${voMatchFields(m,s.order,'vm',s.answer,done)}
  ${done?`<div class="feedback ${right===m.p.length?'':'bad'}"><strong>${right} von ${m.p.length} richtig · ${voPts(Math.round(3*right/m.p.length*10)/10)} P</strong><p>${m.e}</p></div><div class="actions"><button type="button" class="primary" data-vo="${s.box?'box-next':'match-next'}">Weiter</button></div>`:'<p class="error" id="voError" role="alert"></p><div class="actions"><button class="primary">Prüfen</button></div>'}</form></article>`;
}

/* Formel anklicken: Single Choice mit gemischten Optionen. */
function voNewFormula(i=voPickIndex(VO_FORMELN,'f',voState?.i),box=false){
  voState={kind:'formula',i,order:shuffle(VO_FORMELN[i].o.map((_,k)=>k)),answer:null,box};
}
function voFormula(){
  if(voState?.kind!=='formula')voNewFormula();
  const s=voState, f=VO_FORMELN[s.i], done=s.answer!==null;
  return `<div class="lx-player"><article class="lx-card"><p class="kicker">${chapters[f.c][0]} · Formel anklicken</p><h2>Welche Formel gilt? ${f.q}</h2>
  <div class="lx-opts">${s.order.map((k,pos)=>`<button class="lx-opt vo-formula ${done?(k===0?'ok':pos===s.answer?'bad':''):''}" data-vo-pick="${pos}" ${done?'disabled':''}><span class="k">${'ABCD'[pos]}</span>${f.o[k]}</button>`).join('')}</div></article>
  ${done?`<div class="lx-foot"><div class="lx-fb ${s.order[s.answer]===0?'ok':'bad'}" role="status"><strong>${s.order[s.answer]===0?'Richtig':'Nicht ganz'}</strong><p>${f.e}</p></div><div class="lx-btns"><button class="primary" data-vo="${s.box?'box-next':'formula-next'}">Weiter</button></div></div>`:''}</div>`;
}

/* Formel-Recall: aktiv erinnern, dann selbst bewerten. */
function voNewRecall(){voState={kind:'recall',i:voPickIndex(VO_FORMELN,'f',voState?.i),shown:false,count:(voState?.count||0)};}
function voRecall(){
  if(voState?.kind!=='recall')voNewRecall();
  const s=voState, f=VO_FORMELN[s.i];
  return `<div class="lx-player"><article class="lx-card"><p class="kicker">${chapters[f.c][0]} · Formel-Recall · Karte ${s.count+1}</p><h2>${f.q}</h2>
  <p>Schreib die Formel auf ein Blatt, bevor du aufdeckst. In der Klausur stehen viele dieser Formeln nicht in der Formelsammlung.</p>
  ${s.shown?`<div class="lx-f">${f.o[0]}</div><p class="muted">${f.e}</p>`:''}</article>
  <div class="lx-foot"><div class="lx-btns">${s.shown?'<button class="secondary" data-vo="recall-no">Nicht gewusst</button><button class="primary" data-vo="recall-yes">Gewusst</button>':'<button class="primary" data-vo="recall-show">Formel aufdecken</button>'}</div></div></div>`;
}

/* Fehlerkiste: fällige Karten aller Typen nacheinander wiederholen. */
function voNextBox(){
  const key=voDue()[0];
  if(!key){voState={kind:'box-empty'};return;}
  const n=Number(key.slice(1));
  if(key[0]==='m')voNewMatch(n,true);
  else if(key[0]==='f')voNewFormula(n,true);
  else voState={kind:'box-q',id:n,answer:null,box:true};
}
function voBoxPage(){
  if(!voState||!voState.box&&voState.kind!=='box-empty')voNextBox();
  const s=voState, total=Object.keys(voBox()).length, due=voDue().length;
  const head=`<h1 class="page">Fehlerkiste</h1><p class="lead">Was du falsch beantwortest, kommt hier wieder: sofort, dann nach 1, 3 und 7 Tagen. Nach drei richtigen Wiederholungen ist die Karte erledigt. ${total} Karten in der Kiste, ${due} fällig.</p>`;
  if(s.kind==='box-empty')return head+`<article class="card lx-done"><div class="big">✅</div><h2>Gerade ist nichts fällig</h2><p>${total?'Die nächsten Karten werden in den kommenden Tagen fällig.':'Beantworte Fragen im Quiz, in der Blitzrunde oder in der Probeklausur. Fehler landen automatisch hier.'}</p><div class="actions" style="justify-content:center"><button class="primary" data-vo="blitz">Blitzrunde starten</button></div></article>`;
  if(s.kind==='match')return head+voMatch();
  if(s.kind==='formula')return head+voFormula();
  const q=questions[s.id], done=s.answer!==null;
  return head+`<article class="card"><span class="tag">${chapters[q.c][0]} · ${q.k}</span><form id="voBoxForm">${theoryFields(q,'theory',s.answer||[],done)}${done?theoryResult(q,s.answer)+'<div class="actions"><button type="button" class="primary" data-vo="box-next">Nächste Karte</button></div>':'<p class="error" id="voError" role="alert"></p><div class="actions"><button class="primary">Prüfen</button></div>'}</form></article>`;
}

/* ---------- Ereignisse (vom Hauptskript weitergereicht) ---------- */
function voRepaint(focus){paint();const el=focus&&$(focus);if(el)el.focus();else window.scrollTo({top:0,behavior:'instant'});}
function voClick(b){
  if(b.dataset.voTf!==undefined){
    const s=voState, q=questions[s.items[s.i]], a=Number(b.dataset.voTf), ok=a===q.a[0];
    s.answer=a;if(ok)s.right++;gradeStats('q'+s.items[s.i],ok);voRepaint('[data-vo="blitz-next"]');return;
  }
  if(b.dataset.voPick!==undefined){
    const s=voState, pos=Number(b.dataset.voPick);
    s.answer=pos;gradeStats('f'+s.i,s.order[pos]===0);voRepaint(`[data-vo="${s.box?'box-next':'formula-next'}"]`);return;
  }
  const act=b.dataset.vo;
  switch(act){
   case 'home':voMode='home';voState=null;break;
   case 'blitz':case 'match':case 'formula':case 'recall':voMode=act;voState=null;break;
   case 'box':voMode='box';voState=null;break;
   case 'blitz-new':voStartBlitz();break;
   case 'blitz-next':voState.i++;voState.answer=null;break;
   case 'match-next':voNewMatch();break;
   case 'formula-next':voNewFormula();break;
   case 'box-next':voNextBox();break;
   case 'recall-show':voState.shown=true;voRepaint('[data-vo="recall-yes"]');return;
   case 'recall-yes':case 'recall-no':{const c=voState.count+1;gradeStats('f'+voState.i,act==='recall-yes');voNewRecall();voState.count=c;break;}
  }
  view='vo';voRepaint();
}
function voSubmit(form){
  const s=voState;
  if(form.id==='voMatchForm'&&s.answer===null){
    const m=VO_ZUORDNUNG[s.i], a=m.p.map((_,row)=>Number(form.elements['vm_'+row].value));
    if(a.some(x=>x<0)){$('#voError').textContent='Ordne jede Zeile zu.';return;}
    s.answer=a;gradeStats('m'+s.i,a.every((x,row)=>x===row));voRepaint(`[data-vo="${s.box?'box-next':'match-next'}"]`);
  }
  if(form.id==='voBoxForm'&&s.answer===null){
    const a=checked('theory');
    if(!a.length){$('#voError').textContent='Wähle mindestens eine Antwort.';return;}
    s.answer=a;gradeStats('q'+s.id,exact(questions[s.id],a));voRepaint('[data-vo="box-next"]');
  }
}
function voChange(el){
  if(el.id==='voDate'){data.voDate=el.value||null;save();paint();$('#voDate')?.focus();return true;}
  return false;
}

/* ---------- Probeklausur: Zuordnung, Formel und MC mit je 3 Punkten ---------- */
function voExamSpecials(){
  const pick=(list,inv)=>{const pool=list.map((x,i)=>({x,i})).filter(({x})=>(x.c<6)===inv);return pool[random(0,pool.length-1)].i;};
  const inv=Math.random()<.5;
  const m=pick(VO_ZUORDNUNG,inv), f=pick(VO_FORMELN,!inv);
  const mc=shuffle(questions.map((q,id)=>({q,id})).filter(({q})=>q.k==='MC'))[0].id;
  return [
   {t:'match',i:m,order:shuffle(VO_ZUORDNUNG[m].p.map((_,k)=>k))},
   {t:'formula',i:f,order:shuffle(VO_FORMELN[f].o.map((_,k)=>k))},
   {t:'mc',id:mc}
  ];
}
function voSpecialPoints(s,a){
  if(s.t==='match'){const rows=VO_ZUORDNUNG[s.i].p.length;const right=(a||[]).filter((x,row)=>x===row).length;return Math.round(3*right/rows*10)/10;}
  if(s.t==='formula')return a&&a.length&&s.order[a[0]]===0?3:0;
  return exact(questions[s.id],a||[])?3:0;
}
function voSpecialChapter(s){return s.t==='match'?VO_ZUORDNUNG[s.i].c:s.t==='formula'?VO_FORMELN[s.i].c:questions[s.id].c;}
function voSpecialCard(s,k,n,e){
  const name='s'+k, a=e.answers[name], done=e.done, pts=done?voSpecialPoints(s,a):0;
  let label, body, result='';
  if(s.t==='match'){
    const m=VO_ZUORDNUNG[s.i];label='Zuordnung';
    body=`<p><strong>${m.t}</strong></p>${voMatchFields(m,s.order,name,a,done)}`;
    if(done)result=`<div class="feedback ${pts===3?'':'bad'}"><strong>${voPts(pts)} von 3 Punkten</strong><p>${m.e}</p></div>`;
  }else if(s.t==='formula'){
    const f=VO_FORMELN[s.i];label='Formel anklicken';
    body=`<fieldset ${done?'disabled':''}><legend>Welche Formel gilt? ${f.q}</legend>${s.order.map((k,pos)=>`<label class="choice"><input name="${name}" type="radio" value="${pos}" ${a?.[0]===pos?'checked':''}>${f.o[k]}</label>`).join('')}</fieldset>`;
    if(done)result=`<div class="feedback ${pts?'':'bad'}"><strong>${pts?'Richtig':a?.length?'Noch einmal ansehen':'Unbeantwortet'}</strong><p>Lösung: ${f.o[0]}</p><p>${f.e}</p></div>`;
  }else{
    const q=questions[s.id];label='Multiple Choice';
    body=theoryFields(q,name,a||[],done);
    if(done)result=theoryResult(q,a||[]);
  }
  return `<article class="card examcard" id="exam-${name}"><span class="tag">${n} · ${label} · 3 P</span>${body}${result}${done?`<button class="secondary" data-chapter="${voSpecialChapter(s)}">Kapitel lesen</button>`:''}</article>`;
}
