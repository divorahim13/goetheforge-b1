import { PlanningScenario, PresentationTopic, LetterTopic, FormalTopic } from './types';

export const planningScenarios: PlanningScenario[] = [
  {
    "id": 1,
    "scenario": "Überraschungsparty organisieren",
    "planningPoints": "Wann/Wo? Geschenk? Essen/Getränke? Programm? Wen einladen?",
    "isExtra": false
  },
  {
    "id": 2,
    "scenario": "Stadtführung + Willkommensparty",
    "planningPoints": "Weg/Dauer? Sehenswürdigkeiten? Essen? Programm?",
    "isExtra": false
  },
  {
    "id": 3,
    "scenario": "Kursende-Party planen",
    "planningPoints": "Wo/Wann? Einkaufen? Wer was kauft? Wer wen informiert?",
    "isExtra": false
  },
  {
    "id": 4,
    "scenario": "Museum besuchen",
    "planningPoints": "Welches Museum? Wann treffen? Was mitbringen? Infos woher?",
    "isExtra": false
  },
  {
    "id": 5,
    "scenario": "Konzertbesuch",
    "planningPoints": "Wann/Wo treffen? Welche Musik? Karten kaufen? Was anziehen?",
    "isExtra": false
  },
  {
    "id": 6,
    "scenario": "Umzug helfen (1)",
    "planningPoints": "Wann/wie lang? Transport? Wie helfen? Wer hilft?",
    "isExtra": false
  },
  {
    "id": 7,
    "scenario": "Umzug helfen (2) — Freund Paul",
    "planningPoints": "Auto mieten; Samstagmittag; ab 14 Uhr",
    "isExtra": false
  },
  {
    "id": 8,
    "scenario": "Kranken Freund im Krankenhaus besuchen",
    "planningPoints": "Wann? Womit fahren? Was mitbringen? Wohnung aufräumen?",
    "isExtra": false
  },
  {
    "id": 9,
    "scenario": "Ausflug (1) — ans Meer",
    "planningPoints": "Wohin? Wie hinkommen? Sehenswürdigkeiten? Kosten?",
    "isExtra": false
  },
  {
    "id": 10,
    "scenario": "Ausflug (2) — in die Berge (Picknick/Grillen)",
    "planningPoints": "Wann losfahren? Was anziehen? Essen/Trinken?",
    "isExtra": false
  },
  {
    "id": 11,
    "scenario": "Ausflug (3) — Fahrradtour",
    "planningPoints": "Wohin? Was mitbringen? Grillen oder Picknick? Wann/Wo treffen?",
    "isExtra": false
  },
  {
    "id": 12,
    "scenario": "Kinobesuch (schlechtes Wetter)",
    "planningPoints": "Welcher Film? Welches Kino? Wann treffen?",
    "isExtra": false
  },
  {
    "id": 13,
    "scenario": "Stadtführung",
    "planningPoints": "Zug oder Bus? Sehenswürdigkeiten? Essen?",
    "isExtra": false
  },
  {
    "id": 14,
    "scenario": "Reise planen",
    "planningPoints": "Wohin? Unterkunft? Sehenswürdigkeiten? Budget?",
    "isExtra": false
  },
  {
    "id": 15,
    "scenario": "Gemeinsame Freundin besuchen",
    "planningPoints": "Wann? Geschenk? Kosten? Wo kaufen?",
    "isExtra": false
  },
  {
    "id": 16,
    "scenario": "Geburtstag feiern",
    "planningPoints": "Wo? Wann? Essen/Getränke? Programm?",
    "isExtra": false
  },
  {
    "id": 17,
    "scenario": "Heimatland vorstellen",
    "planningPoints": "Essen? Kultur? Traditionen?",
    "isExtra": false
  },
  {
    "id": 18,
    "scenario": "Neue Möbel kaufen",
    "planningPoints": "Welche Möbel? Wo kaufen? Budget? Lieferung?",
    "isExtra": false
  },
  {
    "id": 19,
    "scenario": "Zusammen Party organisieren",
    "planningPoints": "Wo? Wann? Wer was macht?",
    "isExtra": false
  },
  {
    "id": 20,
    "scenario": "Einkaufen gemeinsam",
    "planningPoints": "Was brauchen wir? Wo einkaufen? Kosten teilen?",
    "isExtra": false
  },
  {
    "id": 21,
    "scenario": "Geburtstag feiern (Freund Mahmut)",
    "planningPoints": "Geschenk? Wann/Wie fahren? Party",
    "isExtra": false
  },
  {
    "id": 22,
    "scenario": "Wegfahren (Wochenendtrip mit Tante)",
    "planningPoints": "Wohin? Flugzeug oder Zug? Buchen?",
    "isExtra": false
  },
  {
    "id": 23,
    "scenario": "Ausflug — Fahrradtour zum Müggelsee",
    "planningPoints": "Grillen? Getränke? Wann/Wo treffen?",
    "isExtra": false
  },
  {
    "id": 24,
    "scenario": "Zusammen kochen",
    "planningPoints": "Wann? Was kochen? Was einkaufen? Wer was mitbringt?",
    "isExtra": false
  },
  {
    "id": 25,
    "scenario": "Klassentreffen organisieren",
    "planningPoints": "Termin? Ort? Essen? Lehrer einladen? Programme?",
    "isExtra": false
  },
  {
    "id": 26,
    "scenario": "Kinobesuch (Regenwetter)",
    "planningPoints": "Welchen Film? Kino? Wann treffen?",
    "isExtra": false
  },
  {
    "id": 27,
    "scenario": "Campingurlaub",
    "planningPoints": "Wohin? Wann? Campingplatz? Was mitbringen? Abendprogramm?",
    "isExtra": false
  },
  {
    "id": 28,
    "scenario": "Kranken Mitschüler besuchen",
    "planningPoints": "Wann? Geschenk? Wer kommt mit? Hausaufgaben mitbringen?",
    "isExtra": false
  },
  {
    "id": 29,
    "scenario": "Haustier anschaffen",
    "planningPoints": "Welches Tier? Wo kaufen? Kosten? Pflege?",
    "isExtra": false
  },
  {
    "id": 30,
    "scenario": "Kollegin Schwarz wird 50 — Party überraschen",
    "planningPoints": "Verkehrsmittel? Geschenk? Geld einsammeln? Überraschung?",
    "isExtra": true
  },
  {
    "id": 31,
    "scenario": "Zusammen Deutsch lernen (zu Hause)",
    "planningPoints": "Wann? Welche Bücher? Lernmaterial? Essen/Getränke?",
    "isExtra": true
  },
  {
    "id": 32,
    "scenario": "Auf Freundin 6-jährigen Sohn aufpassen",
    "planningPoints": "Aktivitäten bei gutem Wetter? Schlechtem Wetter? Essen? Abendprogramm?",
    "isExtra": true
  },
  {
    "id": 33,
    "scenario": "Deutschlehrerin wird 50 — Geburtstagsparty",
    "planningPoints": "Wann? Wo? Geschenk? Geld einsammeln?",
    "isExtra": true
  }
];
export const presentationTopics: PresentationTopic[] = [
  {
    "id": 1,
    "topic": "Leben auf dem Land oder in der Stadt",
    "guidingQuestion": "Was ist besser?"
  },
  {
    "id": 2,
    "topic": "Ausbildung",
    "guidingQuestion": "Was ist eine Ausbildung? Lohnt sie sich?"
  },
  {
    "id": 3,
    "topic": "Auswanderung / Auslandsaufenthalt",
    "guidingQuestion": "Ja oder Nein?"
  },
  {
    "id": 4,
    "topic": "Bio-Essen",
    "guidingQuestion": "Was denken Sie?"
  },
  {
    "id": 5,
    "topic": "Computer für jeden Kursraum",
    "guidingQuestion": "Braucht man das?"
  },
  {
    "id": 6,
    "topic": "Computer spielen",
    "guidingQuestion": "Soll man Computerspiele spielen?"
  },
  {
    "id": 7,
    "topic": "Einkaufen im Internet",
    "guidingQuestion": "Soll man online kaufen?"
  },
  {
    "id": 8,
    "topic": "Einkaufszentrum",
    "guidingQuestion": "Was denken Sie?"
  },
  {
    "id": 9,
    "topic": "Englisch lernen",
    "guidingQuestion": "Soll man Englisch können?"
  },
  {
    "id": 10,
    "topic": "Extremsport",
    "guidingQuestion": "Ist das sinnvoll?"
  },
  {
    "id": 11,
    "topic": "Fertiggerichte / Fastfood",
    "guidingQuestion": "Wie ist das für die Gesundheit?"
  },
  {
    "id": 12,
    "topic": "Fremdsprachen lernen",
    "guidingQuestion": "Soll man mehr Fremdsprachen lernen?"
  },
  {
    "id": 13,
    "topic": "Gemeinsames Abendessen",
    "guidingQuestion": "Brauchen Familien das?"
  },
  {
    "id": 14,
    "topic": "Gesund essen",
    "guidingQuestion": "Warum ist das wichtig?"
  },
  {
    "id": 15,
    "topic": "Große Liebe im Internet",
    "guidingQuestion": "Was denken Sie über Fernbeziehung?"
  },
  {
    "id": 16,
    "topic": "Haushalt",
    "guidingQuestion": "Sollen alle im Haushalt helfen?"
  },
  {
    "id": 17,
    "topic": "Haustiere",
    "guidingQuestion": "Soll man Haustiere haben?"
  },
  {
    "id": 18,
    "topic": "Hotel Mama",
    "guidingQuestion": "Sollen Junge länger bei Eltern wohnen?"
  },
  {
    "id": 19,
    "topic": "Informationen im Internet",
    "guidingQuestion": "Kann man ihnen glauben?"
  },
  {
    "id": 20,
    "topic": "Das Internet",
    "guidingQuestion": "Vor- und Nachteile"
  },
  {
    "id": 21,
    "topic": "Kinder und Fernsehen",
    "guidingQuestion": "Sehen Kinder zu viel fern?"
  },
  {
    "id": 22,
    "topic": "Kinder und Handy",
    "guidingQuestion": "Brauchen Kinder ein Handy?"
  },
  {
    "id": 23,
    "topic": "Klamotten der Kinder",
    "guidingQuestion": "Sollen Eltern bestimmen?"
  },
  {
    "id": 24,
    "topic": "Luftverschmutzung",
    "guidingQuestion": "Wie lösen wir das Problem?"
  },
  {
    "id": 25,
    "topic": "Mittagsschlaf (in Firmen)",
    "guidingQuestion": "Brauchen wir das?"
  },
  {
    "id": 26,
    "topic": "Neu oder gebrauchte Sachen",
    "guidingQuestion": "Was ist besser?"
  },
  {
    "id": 27,
    "topic": "Rauchverbot im Restaurant",
    "guidingQuestion": "Ja oder Nein?"
  },
  {
    "id": 28,
    "topic": "Reisen",
    "guidingQuestion": "Warum ist Reisen wichtig?"
  },
  {
    "id": 29,
    "topic": "Soziale Netzwerke / Facebook",
    "guidingQuestion": "Gut oder schlecht?"
  },
  {
    "id": 30,
    "topic": "Sport treiben",
    "guidingQuestion": "Wie viel Sport ist gesund?"
  },
  {
    "id": 31,
    "topic": "Sprachenlernen mit dem Computer",
    "guidingQuestion": "Sinnvoll oder nicht?"
  },
  {
    "id": 32,
    "topic": "Verkaufen im Internet",
    "guidingQuestion": "Soll man das tun?"
  },
  {
    "id": 33,
    "topic": "Wohngemeinschaft (WG)",
    "guidingQuestion": "Was sind Vor- und Nachteile?"
  },
  {
    "id": 34,
    "topic": "Öffentliche Verkehrsmittel",
    "guidingQuestion": "Warum sind sie wichtig?"
  }
];
export const letterTopics: LetterTopic[] = [
  {
    "id": 1,
    "topic": "Antwort auf Party-Einladung",
    "mainContent": "Zusagen; fragen ob man helfen kann"
  },
  {
    "id": 2,
    "topic": "Antwort auf Einladung (mit Partner)",
    "mainContent": "Zusagen; Neuigkeit mitteilen (neue Freundin mitbringen?)"
  },
  {
    "id": 3,
    "topic": "Beschreibung wie die Party war (1)",
    "mainContent": "Im Garten gefeiert; Grillen; Geschenke"
  },
  {
    "id": 4,
    "topic": "Beschreibung wie die Party war (2)",
    "mainContent": "Geschenk beschreiben; nächstes Treffen vorschlagen"
  },
  {
    "id": 5,
    "topic": "Brief an Freundin (neues Kennenlernen)",
    "mainContent": "Jemanden auf Seminar kennengelernt; um Rat bitten"
  },
  {
    "id": 6,
    "topic": "Tanzkurs beschreiben + einladen",
    "mainContent": "Kurs beschreiben; Freundin einladen"
  },
  {
    "id": 7,
    "topic": "Hund gefunden — Freund benachrichtigen",
    "mainContent": "Hund beschreiben; zum Besuchen einladen"
  },
  {
    "id": 8,
    "topic": "Wanderung im Gebirge — Bericht",
    "mainContent": "Erfahrung beschreiben; nächstes Mal einladen"
  },
  {
    "id": 9,
    "topic": "Einladung zur Geburtstagsparty",
    "mainContent": "Party-Details; Ideen für Aktivitäten"
  },
  {
    "id": 10,
    "topic": "Neues Auto gekauft (1)",
    "mainContent": "Auto beschreiben; zum Probefahren einladen"
  },
  {
    "id": 11,
    "topic": "Neues Auto gekauft (2)",
    "mainContent": "Auto beschreiben; Treffen im Café vorschlagen"
  },
  {
    "id": 12,
    "topic": "Neue Wohnung beschreiben",
    "mainContent": "Wohnung beschreiben; zum Besuchen einladen"
  },
  {
    "id": 13,
    "topic": "Party für neue Wohnung",
    "mainContent": "Party beschreiben; zum Besuchen einladen"
  },
  {
    "id": 14,
    "topic": "Urlaub am Meer — Bericht",
    "mainContent": "Urlaub beschreiben; nächstes Jahr zusammen einladen"
  }
];
export const formalTopics: FormalTopic[] = [
  {
    "id": 1,
    "topic": "Anzeige — Hund gefunden",
    "content": "Informieren dass Hund gefunden; abholen einladen"
  },
  {
    "id": 2,
    "topic": "E-Mail an Chemieprofessor",
    "content": "Interesse für Nachhilfelehrer; nach Preis fragen"
  },
  {
    "id": 3,
    "topic": "Entschuldigung (Deutschkurs)",
    "content": "Sohn krank; diese Woche nicht kommen; um Verständnis bitten"
  },
  {
    "id": 4,
    "topic": "Entschuldigung (Deutschkurstest)",
    "content": "Familienprobleme; neuen Termin anfragen"
  },
  {
    "id": 5,
    "topic": "Entschuldigung (Unterrichtstermin)",
    "content": "Freundin hatte Unfall; um Verständnis bitten"
  },
  {
    "id": 6,
    "topic": "Jobanzeige — Bewerbung",
    "content": "Interesse; Qualifikationen nennen; Lebenslauf anbieten"
  },
  {
    "id": 7,
    "topic": "Ticket suchen",
    "content": "Günstiges Ticket anfragen; Datum und Bedingungen nennen"
  },
  {
    "id": 8,
    "topic": "Brief an Professor (Schüler-Leistung)",
    "content": "Leistung nachgelassen; Besprechungstermin anfragen"
  }
];
