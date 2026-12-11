/* AI Som · demo del sommelier sull'osteria di prova.
   I dati (menù, carta, profili di piatti e vini) sono quelli che l'app AI Som ha creato l'11 dicembre 2026
   su un locale di prova caricando un PDF. I vini si scelgono sul momento con lo stesso codice dell'app
   (lib/abbinamento/punteggio.ts, qui trascritto in JavaScript): stessi vini e stessi punteggi.
   Per i piatti singoli e per cinque tavoli la spiegazione è quella scritta dall'AI nell'app; per le altre
   combinazioni è il testo che l'app costruisce dai motivi del calcolo quando l'AI non risponde.
   Uso: <div data-aisom-osteria></div> + <script src="widget/demo-osteria.js" defer></script> */
(function(){
'use strict';
var D={"locale": "Osteria Le Tre Botti", "coperto": 2.5, "menu": [{"nome": "Antipasti", "piatti": [{"n": "Prosciutto crudo di Parma 24 mesi e gnocco fritto", "a": "glutine", "p": 13, "pf": {"amaro": 1, "iodio": 1, "umami": 4, "acidita": 1, "dolcezza": 2, "proteina": "salumi", "sapidita": 4, "grassezza": 4, "intensita": 3, "piccantezza": 1}}, {"n": "Vitello tonnato", "a": "pesce, uova", "p": 12, "pf": {"amaro": 1, "iodio": 2, "umami": 4, "acidita": 2, "dolcezza": 1, "proteina": "carne_bianca", "sapidita": 3, "grassezza": 3, "intensita": 3, "piccantezza": 1}}, {"n": "Burrata, alici del Cantabrico e pomodorini confit", "a": "latte, pesce", "p": 14, "pf": {"amaro": 1, "iodio": 3, "umami": 4, "acidita": 2, "dolcezza": 2, "proteina": "formaggi", "sapidita": 4, "grassezza": 4, "intensita": 3, "piccantezza": 1}}, {"n": "Polpo alla griglia, crema di patate e olive taggiasche", "a": "molluschi", "p": 15, "pf": {"amaro": 2, "iodio": 3, "umami": 3, "acidita": 1, "dolcezza": 2, "proteina": "crostacei_molluschi", "sapidita": 3, "grassezza": 3, "intensita": 3, "piccantezza": 1}}]}, {"nome": "Primi", "piatti": [{"n": "Spaghetti alle vongole veraci", "a": "glutine, molluschi", "p": 16, "pf": {"amaro": 1, "iodio": 5, "umami": 3, "acidita": 2, "dolcezza": 1, "proteina": "crostacei_molluschi", "sapidita": 4, "grassezza": 2, "intensita": 3, "piccantezza": 2}}, {"n": "Tagliatelle al ragù di Chianina", "a": "glutine, uova, sedano", "p": 14, "pf": {"amaro": 1, "iodio": 1, "umami": 4, "acidita": 2, "dolcezza": 2, "proteina": "carne_rossa", "sapidita": 3, "grassezza": 4, "intensita": 4, "piccantezza": 1}}, {"n": "Risotto ai funghi porcini", "a": "latte, sedano", "p": 16, "pf": {"amaro": 1, "iodio": 1, "umami": 5, "acidita": 1, "dolcezza": 1, "proteina": "vegetale", "sapidita": 3, "grassezza": 3, "intensita": 3, "piccantezza": 1}}, {"n": "Pici cacio e pepe", "a": "glutine, latte", "p": 13, "pf": {"amaro": 1, "iodio": 1, "umami": 4, "acidita": 1, "dolcezza": 1, "proteina": "formaggi", "sapidita": 5, "grassezza": 4, "intensita": 4, "piccantezza": 3}}]}, {"nome": "Secondi", "piatti": [{"n": "Tagliata di manzo, rucola e scaglie di grana", "a": "latte", "p": 24, "pf": {"amaro": 2, "iodio": 1, "umami": 4, "acidita": 2, "dolcezza": 1, "proteina": "carne_rossa", "sapidita": 3, "grassezza": 3, "intensita": 4, "piccantezza": 1}}, {"n": "Frittura di paranza", "a": "pesce, crostacei, glutine", "p": 18, "pf": {"amaro": 1, "iodio": 4, "umami": 3, "acidita": 1, "dolcezza": 1, "proteina": "pesce", "sapidita": 4, "grassezza": 4, "intensita": 3, "piccantezza": 1}}, {"n": "Branzino al forno con patate e pomodorini", "a": "pesce", "p": 22, "pf": {"amaro": 1, "iodio": 3, "umami": 2, "acidita": 2, "dolcezza": 2, "proteina": "pesce", "sapidita": 2, "grassezza": 2, "intensita": 2, "piccantezza": 1}}, {"n": "Peposo all'imprunetina", "a": "sedano", "p": 19, "pf": {"amaro": 1, "iodio": 1, "umami": 4, "acidita": 2, "dolcezza": 1, "proteina": "carne_rossa", "sapidita": 3, "grassezza": 3, "intensita": 5, "piccantezza": 4}}]}, {"nome": "Dolci", "piatti": [{"n": "Tiramisù della casa", "a": "glutine, latte, uova", "p": 7, "pf": {"amaro": 3, "iodio": 1, "umami": 1, "acidita": 1, "dolcezza": 5, "proteina": "dolce", "sapidita": 1, "grassezza": 4, "intensita": 4, "piccantezza": 1}}, {"n": "Cantucci e Vin Santo", "a": "glutine, uova, frutta a guscio", "p": 8, "pf": {"amaro": 1, "iodio": 1, "umami": 1, "acidita": 1, "dolcezza": 5, "proteina": "dolce", "sapidita": 1, "grassezza": 2, "intensita": 3, "piccantezza": 1}}]}], "carta": [{"s": "Bollicine", "n": "Franciacorta DOCG Brut Cuvée Prestige", "c": "Ca' del Bosco", "an": "", "p": 58.0, "col": "BOLLICINE", "vit": "Chardonnay, Pinot nero", "reg": "Lombardia", "pf": {"acidita": 4, "tannino": 1, "dolcezza": 1, "sapidita": 4, "bollicina": true, "grassezza": 2, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 4, "persistenza": 4}}, {"s": "Bollicine", "n": "Trento DOC Brut", "c": "Ferrari", "an": "", "p": 42.0, "col": "BOLLICINE", "vit": "Chardonnay, Pinot nero", "reg": "Trentino-Alto Adige", "pf": {"acidita": 4, "tannino": 1, "dolcezza": 1, "sapidita": 4, "bollicina": true, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 4, "persistenza": 4}}, {"s": "Bollicine", "n": "Valdobbiadene Prosecco Superiore DOCG Brut \"Crede\"", "c": "Bisol", "an": "2023", "p": 32.0, "col": "BOLLICINE", "vit": "Glera", "reg": "Veneto", "pf": {"acidita": 4, "tannino": 1, "dolcezza": 1, "sapidita": 2, "bollicina": true, "grassezza": 2, "struttura": 2, "equilibrio": 4, "freschezza": 4, "succulenza": 4, "aromaticita": 4, "persistenza": 3}}, {"s": "Bianchi", "n": "Soave Classico DOC", "c": "Pieropan", "an": "2023", "p": 28.0, "col": "BIANCO", "vit": "Garganega", "reg": "Veneto", "pf": {"acidita": 4, "tannino": 1, "dolcezza": 1, "sapidita": 4, "bollicina": false, "grassezza": 2, "struttura": 2, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 2, "persistenza": 3}}, {"s": "Bianchi", "n": "Vermentino di Sardegna DOC \"Costamolino\"", "c": "Argiolas", "an": "2023", "p": 26.0, "col": "BIANCO", "vit": "Vermentino", "reg": "Sardegna", "pf": {"acidita": 3, "tannino": 1, "dolcezza": 1, "sapidita": 4, "bollicina": false, "grassezza": 2, "struttura": 2, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 3, "persistenza": 3}}, {"s": "Bianchi", "n": "Verdicchio dei Castelli di Jesi Classico Superiore DOC", "c": "Bucci", "an": "2022", "p": 34.0, "col": "BIANCO", "vit": "Verdicchio", "reg": "Marche", "pf": {"acidita": 4, "tannino": 1, "dolcezza": 1, "sapidita": 4, "bollicina": false, "grassezza": 3, "struttura": 4, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 3, "persistenza": 4}}, {"s": "Bianchi", "n": "Greco di Tufo DOCG", "c": "Feudi di San Gregorio", "an": "2023", "p": 30.0, "col": "BIANCO", "vit": "Greco", "reg": "Campania", "pf": {"acidita": 4, "tannino": 1, "dolcezza": 1, "sapidita": 4, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 3, "persistenza": 4}}, {"s": "Bianchi", "n": "Fiano di Avellino DOCG", "c": "Feudi di San Gregorio", "an": "2023", "p": 30.0, "col": "BIANCO", "vit": "Fiano", "reg": "Campania", "pf": {"acidita": 4, "tannino": 1, "dolcezza": 1, "sapidita": 4, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 4, "persistenza": 3}}, {"s": "Bianchi", "n": "Alto Adige Pinot Bianco DOC", "c": "Cantina Terlano", "an": "2023", "p": 32.0, "col": "BIANCO", "vit": "Pinot Bianco", "reg": "Trentino-Alto Adige", "pf": {"acidita": 4, "tannino": 1, "dolcezza": 1, "sapidita": 4, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 2, "persistenza": 4}}, {"s": "Bianchi", "n": "Alto Adige Gewürztraminer DOC", "c": "Tramin", "an": "2023", "p": 34.0, "col": "BIANCO", "vit": "Gewürztraminer", "reg": "Trentino-Alto Adige", "pf": {"acidita": 1, "tannino": 1, "dolcezza": 2, "sapidita": 2, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 2, "succulenza": 3, "aromaticita": 5, "persistenza": 4}}, {"s": "Bianchi", "n": "Vernaccia di San Gimignano DOCG", "c": "Panizzi", "an": "2023", "p": 26.0, "col": "BIANCO", "vit": "Vernaccia di San Gimignano", "reg": "Toscana", "pf": {"acidita": 4, "tannino": 1, "dolcezza": 1, "sapidita": 4, "bollicina": false, "grassezza": 2, "struttura": 2, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 3, "persistenza": 3}}, {"s": "Rosati", "n": "Cerasuolo d'Abruzzo DOC", "c": "Masciarelli", "an": "2023", "p": 26.0, "col": "ROSÈ", "vit": "Montepulciano", "reg": "Abruzzo", "pf": {"acidita": 3, "tannino": 2, "dolcezza": 1, "sapidita": 2, "bollicina": false, "grassezza": 2, "struttura": 2, "equilibrio": 4, "freschezza": 3, "succulenza": 4, "aromaticita": 3, "persistenza": 3}}, {"s": "Rossi", "n": "Lambrusco di Sorbara DOC \"Radice\"", "c": "Paltrinieri", "an": "2023", "p": 22.0, "col": "BOLLICINE", "vit": "Lambrusco di Sorbara", "reg": "Emilia-Romagna", "pf": {"acidita": 5, "tannino": 2, "dolcezza": 1, "sapidita": 4, "bollicina": true, "grassezza": 2, "struttura": 1, "equilibrio": 4, "freschezza": 5, "succulenza": 4, "aromaticita": 4, "persistenza": 3}}, {"s": "Rossi", "n": "Montepulciano d'Abruzzo DOC", "c": "Masciarelli", "an": "2022", "p": 24.0, "col": "ROSSO", "vit": "Montepulciano", "reg": "Abruzzo", "pf": {"acidita": 3, "tannino": 3, "dolcezza": 1, "sapidita": 2, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 3, "succulenza": 4, "aromaticita": 2, "persistenza": 4}}, {"s": "Rossi", "n": "Morellino di Scansano DOCG", "c": "Le Pupille", "an": "2022", "p": 28.0, "col": "ROSSO", "vit": "Sangiovese", "reg": "Toscana", "pf": {"acidita": 4, "tannino": 3, "dolcezza": 1, "sapidita": 2, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 4, "aromaticita": 3, "persistenza": 3}}, {"s": "Rossi", "n": "Barbera d'Asti DOCG \"Montebruna\"", "c": "Braida", "an": "2022", "p": 34.0, "col": "ROSSO", "vit": "Barbera", "reg": "Piemonte", "pf": {"acidita": 4, "tannino": 3, "dolcezza": 1, "sapidita": 2, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 4, "aromaticita": 3, "persistenza": 4}}, {"s": "Rossi", "n": "Langhe Nebbiolo DOC", "c": "G.D. Vajra", "an": "2022", "p": 36.0, "col": "ROSSO", "vit": "Nebbiolo", "reg": "Piemonte", "pf": {"acidita": 4, "tannino": 3, "dolcezza": 1, "sapidita": 3, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 4, "persistenza": 3}}, {"s": "Rossi", "n": "Etna Rosso DOC", "c": "Benanti", "an": "2022", "p": 34.0, "col": "ROSSO", "vit": "Nerello Mascalese", "reg": "Sicilia", "pf": {"acidita": 4, "tannino": 3, "dolcezza": 1, "sapidita": 3, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 4, "aromaticita": 4, "persistenza": 4}}, {"s": "Rossi", "n": "Rosso di Montalcino DOC", "c": "Il Poggione", "an": "2022", "p": 36.0, "col": "ROSSO", "vit": "Sangiovese", "reg": "Toscana", "pf": {"acidita": 4, "tannino": 3, "dolcezza": 1, "sapidita": 3, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 4, "aromaticita": 3, "persistenza": 4}}, {"s": "Rossi", "n": "Chianti Classico DOCG", "c": "Castello di Ama", "an": "2021", "p": 38.0, "col": "ROSSO", "vit": "Sangiovese", "reg": "Toscana", "pf": {"acidita": 4, "tannino": 3, "dolcezza": 1, "sapidita": 3, "bollicina": false, "grassezza": 3, "struttura": 3, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 3, "persistenza": 4}}, {"s": "Rossi", "n": "Bolgheri Rosso DOC \"Il Bruciato\"", "c": "Tenuta Guado al Tasso", "an": "2022", "p": 42.0, "col": "ROSSO", "vit": "Cabernet Sauvignon, Merlot", "reg": "Toscana", "pf": {"acidita": 3, "tannino": 4, "dolcezza": 1, "sapidita": 2, "bollicina": false, "grassezza": 3, "struttura": 4, "equilibrio": 4, "freschezza": 3, "succulenza": 3, "aromaticita": 4, "persistenza": 4}}, {"s": "Rossi", "n": "Brunello di Montalcino DOCG", "c": "Col d'Orcia", "an": "2019", "p": 75.0, "col": "ROSSO", "vit": "Sangiovese", "reg": "Toscana", "pf": {"acidita": 4, "tannino": 4, "dolcezza": 1, "sapidita": 3, "bollicina": false, "grassezza": 3, "struttura": 4, "equilibrio": 4, "freschezza": 4, "succulenza": 3, "aromaticita": 3, "persistenza": 5}}, {"s": "Vini da dessert", "n": "Moscato d'Asti DOCG", "c": "Saracco", "an": "2024", "p": 24.0, "col": "BOLLICINE", "vit": "Moscato bianco", "reg": "Piemonte", "pf": {"acidita": 3, "tannino": 1, "dolcezza": 4, "sapidita": 2, "bollicina": true, "grassezza": 3, "struttura": 1, "equilibrio": 4, "freschezza": 4, "succulenza": 4, "aromaticita": 5, "persistenza": 2}}, {"s": "Vini da dessert", "n": "Passito di Pantelleria DOC \"Ben Ryé\"", "c": "Donnafugata", "an": "2021", "p": 48.0, "col": "BIANCO", "vit": "Zibibbo", "reg": "Sicilia", "pf": {"acidita": 3, "tannino": 1, "dolcezza": 5, "sapidita": 3, "bollicina": false, "grassezza": 5, "struttura": 4, "equilibrio": 5, "freschezza": 2, "succulenza": 4, "aromaticita": 5, "persistenza": 5}}], "abbinamenti": {"Tagliata di manzo, rucola e scaglie di grana": [[20, 82, "Il tannino asciuga la succulenza della carne e l'intensità del vino pareggia quella del piatto, con la rucola e il grana che ne bilanciano la sapidità."], [21, 78, "Il tannino asciuga la succulenza della carne e la struttura del vino tiene testa alla tagliata, senza coprirne il gusto."], [5, 65, "Intensità del vino pari a quella del piatto, ma senza tannino non regge la carne: meglio come alternativa al rosso."]], "Tiramisù della casa": [[23, 77, "Dolcezza e intensità del Passito Ben Ryé pari a quelle del dessert, per un abbinamento che regge il confronto."], [22, 43, "La bollicina pulisce il grasso del tiramisù; attenzione però, è più delicato del piatto e rischia di sparire, e meno dolce del dessert può risultare amaro."], [5, 31, "L'acidità del Verdicchio sgrassa il palato e l'intensità è pari a quella del dessert; meno dolce del tiramisù, può risultare amaro."]], "Prosciutto crudo di Parma 24 mesi e gnocco fritto": [[12, 83, "La bollicina pulisce il grasso del prosciutto. Più delicato del piatto: rischia di sparire."], [2, 83, "L'intensità del vino è pari a quella del piatto, e la bollicina pulisce il grasso."], [14, 82, "L'acidità sgrassa il palato e la morbidezza bilancia la sapidità del crudo."]], "Spaghetti alle vongole veraci": [[7, 84, "L'intensità del Fiano di Avellino è pari a quella del piatto e la sua freschezza accompagna lo iodio delle vongole, con una sapidità che invita al sorso successivo."], [4, 80, "Il Vermentino Costamolino è un bianco secco: la freschezza e la sapidità accompagnano lo iodio senza coprire la delicatezza del piatto."], [2, 77, "Le bollicine del Prosecco Brut hanno una buona intensità, pari a quella del piatto, e la loro freschezza e sapidità accompagnano lo iodio delle vongole."]], "Frittura di paranza": [[2, 89, "Le bollicine pulite dal Prosecco Superiore Brut sgrassano la frittura, mentre freschezza e sapidità accompagnano la nota di iodio."], [1, 89, "Le bollicine del Trento Brut ripuliscono il palato dal grasso e la struttura regge il piatto, con freschezza e sapidità che accompagnano lo iodio."], [7, 88, "L'acidità del Fiano di Avellino sgrassa il palato e la sapidità accompagna lo iodio, una scelta bianca e secca per una frittura leggera."]], "Vitello tonnato": [[14, 75, "Intensità del vino pari a quella del piatto: un rosso che tiene il passo con la salsa tonnata senza coprirla."], [7, 75, "Intensità del vino pari a quella del piatto."], [16, 75, "Intensità del vino pari a quella del piatto: un rosso di struttura equilibrata che si affianca al vitello con misura."]], "Cantucci e Vin Santo": [[23, 69, "Dolcezza pari o superiore al dessert: il Ben Ryé regge il confronto con i cantucci, ma è più strutturato del piatto e rischia di coprirlo."], [22, 51, "Vino più delicato del piatto, con bollicina leggera: rischia di sparire accanto ai cantucci, e risulta più amaro del dessert perché meno dolce."], [9, 35, "Intensità pari a quella del piatto: il Gewürztraminer si affianca ai cantucci senza sovrastarli, ma è meno dolce del dessert e può risultare amaro."]], "Tagliatelle al ragù di Chianina": [[20, 82, "Il tannino del Cabernet e del Merlot asciuga la succulenza della carne, e l'intensità del vino regge il ragù."], [21, 82, "L'acidità del Sangiovese sgrassa il palato, mentre il tannino asciuga la succulenza del ragù: un abbinamento pieno e avvolgente."], [5, 69, "L'acidità del Verdicchio sgrassa il palato e tiene testa al sugo; è più leggero del piatto, quindi meglio con le tagliatelle che con la carne da sola."]], "Branzino al forno con patate e pomodorini": [[4, 74, "L'acidità fresca del Vermentino di Costamolino si accosta alla delicatezza del branzino, senza coprirne il sapore."], [10, 74, "Bianco secco e di corpo misurato, la Vernaccia di Panizzi segue il piatto senza sovrastarlo."], [2, 71, "Le bollicine del Prosecco Crede di Bisol hanno un'intensità pari a quella del piatto, per un abbinamento leggero."]], "Burrata, alici del Cantabrico e pomodorini confit": [[12, 83, "La bollicina pulisce il grasso della burrata; è però più delicato del piatto e rischia di sparire, quindi va bene a fianco di alici e pomodorini."], [2, 83, "Intensità del vino pari a quella del piatto, e la bollicina pulisce il grasso della burrata."], [14, 82, "Intensità del vino pari a quella del piatto: l'acidità sgrassa il palato e la morbidezza bilancia la sapidità delle alici."]], "Risotto ai funghi porcini": [[7, 82, "Il Fiano di Avellino ha un'intensità pari a quella del piatto e una struttura bianca e secca che non lo sovrasta."], [4, 78, "Il Vermentino Costamolino è sapido e secco: la sapidità richiama l'umami dei porcini e accompagna il piatto con leggerezza."], [2, 75, "Intensità del vino pari a quella del piatto; bollicina o sapidità valorizzano l'umami."]], "Polpo alla griglia, crema di patate e olive taggiasche": [[7, 78, "Il Fiano di Avellino ha un'intensità pari a quella del polpo e, essendo secco, non copre la delicatezza della crema di patate."], [4, 74, "Il Vermentino di Sardegna è un bianco secco di buona intensità, adatto a un piatto delicato come questo."], [2, 71, "Il Prosecco Superiore Brut, con la sua bollicina, ha un'intensità pari a quella del piatto e ne pulisce il palato a ogni sorso."]], "Pici cacio e pepe": [[5, 78, "L'acidità sgrassa il palato e l'intensità pari al piatto regge il formaggio; attenzione, struttura e tannino amplificano il piccante del pepe."], [6, 74, "Acidità che pulisce il palato dal formaggio, con tannino e struttura leggeri che non appesantiscono il piccante del pepe."], [15, 72, "La morbidezza bilancia la sapidità del pecorino e l'acidità sgrassa il palato; attenzione, il tannino amplifica il piccante."]], "Peposo all'imprunetina": [[21, 64, "Il Brunello ha intensità pari al piatto e il tannino asciuga la succulenza della carne; attenzione, il tannino amplifica il piccante."], [13, 63, "Il tannino del Montepulciano d'Abruzzo asciuga la carne, ma è più delicato del piatto: rischia di sparire, e il tannino accentua il piccante."], [9, 53, "Un filo di dolcezza smorza il piccante e la struttura leggera regge il sugo, ma è più delicato del piatto: rischia di sparire."]]}, "tavoli": [{"piatti": ["Spaghetti alle vongole veraci", "Frittura di paranza"], "mood": "Benvenuti! Ecco tre vini pensati per accompagnare la vostra scelta di piatti di mare.", "r": [[7, 85, "Il Fiano di Avellino ha freschezza e sapidità che accompagnano lo iodio delle vongole e della paranza, con un'acidità che sgrassa il palato."], [4, 81, "Il Vermentino di Sardegna è un bianco secco con freschezza e sapidità che accompagnano lo iodio, e un'acidità che sgrassa il palato."], [2, 81, "La bollicina del Prosecco Brut pulisce il grasso della frittura, mentre freschezza e sapidità accompagnano lo iodio del piatto di mare."]]}, {"piatti": ["Tagliatelle al ragù di Chianina", "Peposo all'imprunetina"], "mood": "Benvenuti: ecco tre vini pensati per accompagnare la carne di questa comanda.", "r": [[21, 69, "Il Brunello ha acidità che sgrassa il palato e un tannino che asciuga la succulenza del ragù e del peposo, con un'intensità pari a quella dei piatti."], [15, 68, "La Barbera ha acidità che sgrassa il palato e un tannino che asciuga la carne, ma è più delicata del piatto e rischia di sparire."], [5, 55, "Il Verdicchio ha acidità che sgrassa il palato e un'intensità pari al ragù, ma senza tannino regge poco la carne: meglio con le tagliatelle."]]}, {"piatti": ["Burrata, alici del Cantabrico e pomodorini confit", "Risotto ai funghi porcini"], "mood": "Benvenuti! Ecco tre vini pensati per accompagnare la vostra cena.", "r": [[7, 80, "L'acidità del Fiano sgrassa il palato tra un boccone di burrata e l'altro, mentre la sua intensità regge il confronto con il piatto."], [2, 77, "La bollicina del Prosecco pulisce il grasso della burrata e dei porcini, e la sapidità valorizza l'umami del risotto."], [1, 77, "Le bollicine dello Trento Brut puliscono il palato e la sapidità accompagna bene l'umami del risotto ai porcini."]]}, {"piatti": ["Tagliata di manzo, rucola e scaglie di grana"], "mood": "Benvenuti! Ecco i vini scelti per accompagnare la vostra tagliata.", "r": [[20, 82, "Il tannino asciuga la succulenza della carne e l'intensità del vino pareggia quella del piatto, con la rucola e il grana che ne bilanciano la sapidità."], [21, 78, "Il tannino asciuga la succulenza della carne e la struttura del vino tiene testa alla tagliata, senza coprirne il gusto."], [5, 65, "Intensità del vino pari a quella del piatto, ma senza tannino non regge la carne: meglio come alternativa al rosso."]]}, {"piatti": ["Vitello tonnato", "Polpo alla griglia, crema di patate e olive taggiasche"], "mood": "Benvenuti! Ecco i vini scelti per accompagnare la vostra cena.", "r": [[7, 76, "Il Fiano di Avellino ha un'intensità pari a quella del piatto e un profilo secco che lo rende adatto al vitello tonnato e al polpo."], [4, 72, "Il Vermentino di Costamolino è un bianco secco di corpo equilibrato, pensato per accompagnare piatti delicati senza sovrastarli."], [14, 72, "Il Morellino di Scansano ha un'intensità pari a quella del piatto, ma è un rosso più presente: meglio il polpo che il vitello tonnato."]]}]};
/* ---- codice di abbinamento dell'app (generato da lib/abbinamento/punteggio.ts) ---- */
var AisomPunteggio = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var punteggio_exports = {};
  __export(punteggio_exports, {
    PROTEINE: () => PROTEINE,
    SCARTO_VARIETA: () => SCARTO_VARIETA,
    bonusGusto: () => bonusGusto,
    caratteristicheVino: () => caratteristicheVino,
    profiloPiattoValido: () => profiloPiattoValido,
    profiloVinoValido: () => profiloVinoValido,
    proponiVini: () => proponiVini,
    valutaAbbinamento: () => valutaAbbinamento
  });
  const PROTEINE = ["pesce", "crostacei_molluschi", "carne_rossa", "carne_bianca", "salumi", "formaggi", "vegetale", "dolce", "altro"];
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const v = (n, d = 3) => typeof n === "number" && Number.isFinite(n) ? clamp(n, 1, 5) : d;
  const PAROLE_DOLCE = /passito|moscato|vendemmia tardiva|recioto|vin santo|vinsanto|brachetto|sauternes|tokaji|porto|marsala|zibibbo|malvasia delle lipari|demi[- ]?sec|dolce|amabile/i;
  const PAROLE_BOLLE = /spumante|metodo classico|franciacorta|trentodoc|trento doc|prosecco|champagne|cava|cr[eé]mant|lambrusco|frizzante|brut|pas dos[eé]|extra dry|pet[- ]?nat|col fondo|asti|oltrep[oò] pavese metodo/i;
  function caratteristicheVino(vino) {
    var _a;
    const colore = (vino.colore || "").toUpperCase().trim();
    const bollicina = (_a = vino.profilo.bollicina) != null ? _a : colore === "BOLLICINE" || colore === "SPUMANTE" || PAROLE_BOLLE.test(vino.nome);
    const dolcezza = v(vino.profilo.dolcezza, PAROLE_DOLCE.test(vino.nome) ? 4 : 1);
    return { bollicina, dolcezza, colore: bollicina && !colore ? "BOLLICINE" : colore };
  }
  const SOIA_FERMENTATI = /\b(soia|soya|miso|ramen|tonkotsu|udon|soba|teriyaki|hoisin|ponzu|tamari|shoyu|kimchi|gyoza|yakitori|katsu|bulgogi|mapo|wok)\b/i;
  function valutaAbbinamento(vino, piatto, testoPiatto = "") {
    const w = vino.profilo;
    const { bollicina, dolcezza } = caratteristicheVino(vino);
    const acid = Math.max(v(w.acidita), v(w.freschezza));
    const tannino = v(w.tannino, 2);
    const struttura = v(w.struttura);
    const intensitaVino = (struttura + v(w.persistenza)) / 2;
    const morbidezza = (v(w.grassezza, 2) + v(w.succulenza)) / 2;
    const intensitaPiatto = v(piatto.intensita);
    const dessert = piatto.proteina === "dolce" || v(piatto.dolcezza) >= 4;
    const carneRossa = piatto.proteina === "carne_rossa";
    const mareOVerdura = ["pesce", "crostacei_molluschi", "vegetale"].includes(piatto.proteina);
    const soia = SOIA_FERMENTATI.test(testoPiatto);
    const motivi = [];
    const attenzioni = [];
    let s = 75;
    const diff = intensitaVino - intensitaPiatto;
    s -= Math.abs(diff) * (diff < 0 && intensitaPiatto >= 4 ? 11 : 8);
    if (Math.abs(diff) <= 0.5) motivi.push("intensit\xE0 del vino pari a quella del piatto");
    else if (diff > 0) attenzioni.push("vino pi\xF9 strutturato del piatto: rischia di coprirlo");
    else attenzioni.push("vino pi\xF9 delicato del piatto: rischia di sparire");
    if (v(piatto.grassezza) >= 4) {
      s += (acid - 3) * 4;
      const premioBolla = carneRossa || v(piatto.piccantezza) >= 3 ? 0 : intensitaPiatto <= 3 ? 8 : intensitaPiatto === 4 ? 3 : 0;
      if (bollicina && premioBolla) {
        s += premioBolla;
        motivi.push("la bollicina pulisce il grasso");
      } else if (acid >= 4) motivi.push("l'acidit\xE0 sgrassa il palato");
      else if (acid <= 2) attenzioni.push("poca acidit\xE0 per un piatto grasso");
    }
    if (v(piatto.acidita) >= 4) {
      const gap = v(piatto.acidita) - acid;
      if (gap > 0) {
        s -= gap * 7;
        attenzioni.push("acidit\xE0 del vino inferiore a quella del piatto");
      } else motivi.push("acidit\xE0 all'altezza della componente acida del piatto");
      if (tannino >= 4) {
        s -= 6;
        attenzioni.push("tannino alto su un piatto acido");
      }
    }
    if (v(piatto.piccantezza) >= 3) {
      s -= Math.max(0, tannino - 2) * 5;
      if (struttura >= 4) s -= 5;
      if (dolcezza >= 2 && dolcezza <= 3) {
        s += 4;
        motivi.push("un filo di dolcezza smorza il piccante");
      }
      if (bollicina) {
        s -= 3;
        attenzioni.push("la bollicina accentua il piccante");
      }
      if (tannino <= 2 && struttura <= 3) motivi.push("tannino e struttura leggeri, adatti al piccante");
      else attenzioni.push("tannino o struttura amplificano il piccante");
    }
    if (v(piatto.umami) >= 4 && (mareOVerdura || piatto.proteina === "altro") || soia) {
      if (tannino >= 4) {
        s -= 8;
        attenzioni.push("tannino alto con l'umami: pu\xF2 risultare metallico");
      }
      if (bollicina || v(w.sapidita) >= 4) {
        s += 4;
        motivi.push("bollicina o sapidit\xE0 valorizzano l'umami");
      }
    }
    if (v(piatto.amaro) >= 3 && tannino >= 4) {
      s -= 7;
      attenzioni.push("tannino alto sull'amaro vegetale");
    }
    if (v(piatto.iodio) >= 4) {
      if (tannino >= 3) {
        s -= 10;
        attenzioni.push("tannino sul crudo di mare");
      }
      if (bollicina || v(w.sapidita) >= 4) {
        s += 6;
        motivi.push("freschezza e sapidit\xE0 accompagnano lo iodio");
      }
    }
    if (dessert) {
      const gap = v(piatto.dolcezza) - dolcezza;
      if (gap > 0) {
        s -= gap * 12;
        attenzioni.push("vino meno dolce del dessert: risulterebbe amaro");
      } else {
        s += 6;
        motivi.push("dolcezza del vino pari o superiore al dessert");
      }
    }
    if (!dessert && dolcezza >= 3) {
      const eccezione = piatto.proteina === "formaggi" && v(piatto.sapidita) >= 5 && v(piatto.grassezza) <= 4;
      if (!eccezione) {
        s -= (dolcezza - Math.max(2, v(piatto.dolcezza) - 1)) * 10;
        attenzioni.push("vino dolce su un piatto salato");
      } else motivi.push("dolcezza del vino in contrasto con la sapidit\xE0 del formaggio");
    }
    if (v(piatto.sapidita) >= 4 && morbidezza >= 3.5) {
      s += 3;
      motivi.push("la morbidezza bilancia la sapidit\xE0");
    }
    if (carneRossa) {
      const premioCarne = soia ? 0 : intensitaPiatto >= 5 ? 9 : intensitaPiatto === 4 ? 7 : 5;
      if (tannino >= 3 && struttura >= 3) {
        s += premioCarne;
        motivi.push("il tannino asciuga la succulenza della carne");
      } else if (tannino <= 1) {
        s -= intensitaPiatto >= 4 ? 10 : 5;
        attenzioni.push("senza tannino il vino non regge la carne");
      }
    }
    if (piatto.proteina === "carne_bianca" && tannino >= 4) {
      s -= 6;
      attenzioni.push("tannino alto per una carne bianca");
    }
    if (piatto.proteina === "formaggi" && intensitaPiatto >= 4 && dolcezza <= 2) {
      if (struttura >= 4 && !bollicina) {
        s += 4;
        motivi.push("struttura adatta a un piatto di formaggio importante");
      }
    }
    if (mareOVerdura) {
      if (tannino >= 4) {
        s -= 8;
        attenzioni.push("tannino alto con il pesce o le verdure");
      } else if (tannino >= 2 && intensitaPiatto <= 3) {
        s -= 5;
        attenzioni.push("un rosso copre un piatto delicato");
      } else if (tannino <= 1 && !bollicina && dolcezza <= 2 && intensitaPiatto <= 3) {
        const col = caratteristicheVino(vino).colore;
        s += 3;
        motivi.push(`${col.startsWith("ROS") && col !== "ROSSO" ? "rosato secco" : col === "ROSSO" ? "rosso leggero" : "bianco secco"} adatto a un piatto delicato`);
      }
    }
    return { punteggio: Math.round(clamp(s, 0, 100)), motivi, attenzioni };
  }
  function bonusGusto(vino, gusto) {
    if (!gusto) return { bonus: 0 };
    const w = vino.profilo;
    const { colore, bollicina } = caratteristicheVino(vino);
    let b = 0;
    const motivi = [];
    if (gusto.colore) {
      const corrisponde = gusto.colore === "BOLLICINE" ? bollicina : colore === gusto.colore || gusto.colore === "ROS\xC8" && colore === "ROSE";
      b += corrisponde ? 6 : -4;
      if (corrisponde) motivi.push(`\xE8 un ${gusto.colore.toLowerCase()}, come preferisci`);
    }
    if (gusto.corpo) {
      const corpo = (v(w.struttura) + v(w.persistenza)) / 2;
      const delta = gusto.corpo === "strutturato" ? corpo - 3 : 3 - corpo;
      b += clamp(delta * 2, -4, 4);
      if (delta > 0) motivi.push(gusto.corpo === "strutturato" ? "ha il corpo che cerchi" : "\xE8 leggero, come preferisci");
    }
    if (gusto.stile) {
      const fresco = Math.max(v(w.acidita), v(w.freschezza));
      const morbido = (v(w.grassezza, 2) + v(w.succulenza)) / 2;
      const delta = gusto.stile === "fresco" ? fresco - 3 : morbido - 3;
      b += clamp(delta * 2, -4, 4);
      if (delta > 0) motivi.push(gusto.stile === "fresco" ? "\xE8 fresco, come preferisci" : "\xE8 morbido, come preferisci");
    }
    return { bonus: clamp(b, -12, 12), motivo: motivi.join("; ") || void 0 };
  }
  const SCARTO_VARIETA = 5;
  function proponiVini(vini, piatti, gusto, quante = 3) {
    if (!vini.length || !piatti.length) return [];
    const valutate = vini.map((vino) => {
      const perPiatto = piatti.map((p) => ({ nome: p.nome, val: valutaAbbinamento(vino, p.profilo, p.nome) }));
      const punti = perPiatto.map((x) => x.val.punteggio);
      const media = punti.reduce((a, b) => a + b, 0) / punti.length;
      const base = piatti.length === 1 ? media : 0.6 * media + 0.4 * Math.min(...punti);
      const g = bonusGusto(vino, gusto);
      const unici = (xs) => xs.filter((x, i) => xs.indexOf(x) === i);
      return {
        vino,
        punteggio: Math.round(clamp(base + g.bonus, 0, 100)),
        motivi: unici([...perPiatto.flatMap((x) => x.val.motivi), ...g.motivo ? [g.motivo] : []]),
        attenzioni: unici(perPiatto.flatMap((x) => x.val.attenzioni)),
        adattoA: perPiatto.filter((x) => x.val.punteggio >= 60).map((x) => x.nome)
      };
    });
    valutate.sort((a, b) => {
      var _a, _b;
      return b.punteggio - a.punteggio || ((_a = a.vino.prezzo) != null ? _a : 0) - ((_b = b.vino.prezzo) != null ? _b : 0);
    });
    const scelte = [];
    const perColore = /* @__PURE__ */ new Map();
    const coloreDi = (c) => caratteristicheVino(c.vino).colore || "?";
    const pieno = (c) => (perColore.get(coloreDi(c)) || 0) >= 2;
    const rimaste = [...valutate];
    while (scelte.length < quante && rimaste.length) {
      let scelta = rimaste[0];
      if (pieno(scelta)) {
        const altroColore = rimaste.find((c) => !pieno(c));
        if (altroColore && scelta.punteggio - altroColore.punteggio <= SCARTO_VARIETA) scelta = altroColore;
      }
      scelte.push(scelta);
      perColore.set(coloreDi(scelta), (perColore.get(coloreDi(scelta)) || 0) + 1);
      rimaste.splice(rimaste.indexOf(scelta), 1);
    }
    return scelte;
  }
  function profiloVinoValido(p) {
    const o = p;
    return !!o && ["struttura", "acidita", "tannino", "persistenza"].every((k) => typeof o[k] === "number");
  }
  function profiloPiattoValido(p) {
    const o = p;
    return !!o && ["intensita", "grassezza", "acidita", "dolcezza"].every((k) => typeof o[k] === "number") && typeof o.proteina === "string";
  }
  return __toCommonJS(punteggio_exports);
})();
var P=AisomPunteggio;
var VOCI=[['struttura','Struttura'],['freschezza','Freschezza'],['acidita','Acidità'],['sapidita','Sapidità'],['tannino','Tannino'],['grassezza','Grassezza'],['succulenza','Succulenza'],['persistenza','Persistenza'],['aromaticita','Aromaticità'],['equilibrio','Equilibrio']];
var NOMECOL={BIANCO:'Bianco',ROSSO:'Rosso','ROSÈ':'Rosé',ROSE:'Rosé',BOLLICINE:'Bollicine'};
var SOLO_DOLCI='Il sommelier consiglia il vino per il pasto: per i dolci chiedi al personale.';
var CSS=[
'.os{--bg:#F4F3F1;--ink:#111;--mute:#6E6A66;--acc:#B8323F;--line:rgba(0,0,0,.09);font-family:"Plus Jakarta Sans",system-ui,sans-serif;color:var(--ink);line-height:1.5;max-width:430px;margin:0 auto;background:var(--bg);border-radius:34px;border:1px solid var(--line);overflow:hidden;position:relative;text-align:left;box-shadow:0 30px 60px -36px rgba(17,17,17,.25)}',
'.os *{box-sizing:border-box}.os button{font:inherit;cursor:pointer}',
'.os-top{display:flex;justify-content:space-between;align-items:center;padding:18px 20px 6px}.os-marchio{font-weight:800;font-size:15px}.os-marchio b{color:var(--acc)}',
'.os-lingua{font-size:12px;font-weight:700;background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 11px}',
'.os-corpo{height:620px;overflow:auto;padding:4px 16px 110px}',
'.os h3.os-loc{font-size:27px;letter-spacing:-.02em;margin:10px 4px 12px;font-weight:800}',
'.os-tab{display:flex;gap:6px;margin:0 4px 14px}.os-tab button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 14px;font-size:13.5px;font-weight:600;color:var(--ink)}.os-tab button.on{background:var(--ink);color:#fff;border-color:var(--ink)}',
'.os-nota{font-size:13px;color:var(--mute);margin:0 4px 14px}',
'.os-cat{color:var(--acc);font-weight:700;font-size:19px;margin:20px 4px 10px;padding-bottom:6px;border-bottom:1px solid var(--line)}',
'.os-piatto{background:#fff;border:1px solid transparent;border-radius:20px;padding:15px 16px;margin-bottom:10px;transition:background .2s,border-color .2s}',
'.os-piatto.on{background:#F6E9EA;border-color:var(--acc)}',
'.os-r{display:flex;justify-content:space-between;gap:12px}.os-r b{font-weight:600;font-size:15.5px}.os-r i{font-style:normal;color:var(--acc);font-weight:700;white-space:nowrap}',
'.os-al{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0 10px}.os-al span{font-size:11.5px;color:var(--mute);background:var(--bg);border-radius:999px;padding:3px 9px}',
'.os-agg{border:none;background:var(--bg);border-radius:999px;padding:8px 14px;font-size:13.5px;font-weight:600;color:var(--ink)}.os-piatto.on .os-agg{background:var(--ink);color:#fff}',
'.os-barra{position:absolute;left:0;right:0;bottom:0;display:flex;gap:8px;padding:12px 14px 16px;background:linear-gradient(rgba(244,243,241,0),var(--bg) 30%)}',
'.os-barra button{flex:1;border-radius:999px;padding:13px 10px;font-size:14.5px;font-weight:700;border:1px solid var(--acc)}',
'.os-barra .a{background:#fff;color:var(--acc)}.os-barra .b{background:var(--acc);color:#fff}.os-barra button:disabled{opacity:.45;cursor:default}',
'.os-vino{background:#fff;border-radius:20px;padding:16px;margin-bottom:10px}',
'.os-vino h4{margin:0;font-size:16px;font-weight:700;line-height:1.3}.os-meta{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);margin-top:3px}',
'.os-pz{text-align:right;white-space:nowrap}.os-pz i{display:block;font-style:normal;color:var(--acc);font-weight:700}.os-pz small{font-size:10px;color:var(--mute);letter-spacing:.06em}',
'.os-prof{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;background:var(--bg);border-radius:12px;padding:10px 12px;margin-top:12px}',
'.os-prof div{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--mute)}.os-prof em{display:flex;gap:3px}',
'.os-prof em b{width:9px;height:9px;border-radius:50%;border:1px solid #CFC6BC}',
'.os-foglio{position:absolute;inset:56px 0 0;background:var(--bg);border-radius:28px 28px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.18);transform:translateY(105%);transition:transform .45s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;visibility:hidden}',
'.os-foglio.on{transform:none;visibility:visible}',
'.os-fh{display:flex;justify-content:space-between;align-items:center;padding:20px 18px 10px;border-bottom:1px solid var(--line)}',
'.os-fh h3{font-size:24px;margin:0;font-weight:800;letter-spacing:-.02em}',
'.os-chiudi{flex:none;width:40px;height:40px;border-radius:50%;border:none;background:#fff;font-size:20px;line-height:1;box-shadow:0 2px 8px rgba(0,0,0,.08)}',
'.os-fc{overflow:auto;padding:8px 18px 24px;flex:1}',
'.os-et{font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);font-weight:700;margin:16px 2px 8px}',
'.os-lista{background:#fff;border-radius:18px}.os-lista div{display:flex;justify-content:space-between;gap:10px;padding:12px 16px;font-size:14.5px}.os-lista div+div{border-top:1px solid var(--line)}.os-lista i{font-style:normal;color:var(--acc);font-weight:700;white-space:nowrap}',
'.os-mood{background:#EFE3E4;border-radius:16px;padding:14px 16px;font-style:italic;margin-top:16px}',
'.os-ai{font-size:12.5px;color:var(--mute);margin:0 2px 10px}',
'.os-match{text-align:right;color:var(--acc);font-weight:800;font-size:22px;line-height:1;white-space:nowrap}.os-match small{display:block;font-size:11px;color:var(--mute);font-weight:500;margin-top:3px}',
'.os-perche{color:var(--acc);font-size:11.5px;letter-spacing:.1em;font-weight:700;text-transform:uppercase;margin:12px 0 4px}',
'.os-vino p{margin:0;font-size:14px}.os-tip{font-size:12.5px;color:var(--mute);margin-top:8px!important}.os-att{font-size:12.5px;color:#8A5A12;margin-top:8px!important}',
'.os-attesa{display:flex;gap:6px;justify-content:center;padding:40px 0}.os-attesa b{width:8px;height:8px;border-radius:50%;background:var(--acc);animation:osp 1s infinite alternate}.os-attesa b:nth-child(2){animation-delay:.2s}.os-attesa b:nth-child(3){animation-delay:.4s}@keyframes osp{to{opacity:.2}}',
'.os-msg{background:#fff;border-radius:18px;padding:16px;font-size:14.5px;margin-top:16px}',
'.os-fonte{font-size:12px;color:var(--mute);margin:6px 2px 0}',
'@media (prefers-reduced-motion:reduce){.os-foglio{transition:none}.os-attesa b{animation:none}}'
].join('\n');
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function eur(n){return Number(n).toFixed(2).replace('.',',')+' €'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var DOTS=['#E39AA4','#D46A78','#C43C4D','#A6303D','#872532'];
function profilo(p){return '<div class="os-prof">'+VOCI.map(function(v){var val=Math.max(0,Math.min(5,p[v[0]]||0)),s='';for(var n=1;n<=5;n++)s+='<b'+(n<=val?' style="background:'+DOTS[n-1]+';border-color:'+DOTS[n-1]+'"':'')+'></b>';return '<div>'+v[1]+'<em>'+s+'</em></div>'}).join('')+'</div>'}
function traccia(n,o){try{if(window.gtag)gtag('event',n,o||{})}catch(e){}}

/* ---- «nel bicchiere» e temperatura: stesse regole dell'app (lib/frasi-sicure.ts, solo italiano) ---- */
function num(x,d){return typeof x==='number'&&isFinite(x)?x:(d==null?3:d)}
function nelBicchiere(p,colore){var c=String(colore||'').toUpperCase(),k=[];
  if(p.bollicina===true||c==='BOLLICINE')k.push('con bollicina');
  if(num(p.dolcezza,1)>=4)k.push('dolce');else if(num(p.dolcezza,1)===3)k.push('amabile');
  if(num(p.struttura)>=4)k.push('strutturato');else if(num(p.struttura)<=2)k.push('leggero');
  if(Math.max(num(p.acidita),num(p.freschezza))>=4)k.push('fresco');
  if(c==='ROSSO'&&num(p.tannino)>=4)k.push('tannico');
  if(num(p.sapidita)>=4)k.push('sapido');
  if(num(p.aromaticita)>=4)k.push('aromatico');
  if(num(p.persistenza)>=4)k.push('persistente');
  k=k.slice(0,4);if(!k.length)return '';var s=k.join(', ');return s.charAt(0).toUpperCase()+s.slice(1)+'.'}
function servizio(p,colore){var c=String(colore||'').toUpperCase(),t='';
  if(num(p.dolcezza,1)>=4)t='8–10 °C';else if(c==='BOLLICINE'||p.bollicina===true)t='6–8 °C';
  else if(c==='BIANCO')t=num(p.struttura)>=4?'10–12 °C':'8–10 °C';else if(c==='ROSÈ'||c==='ROSE')t='10–12 °C';
  else if(c==='ROSSO')t=num(p.struttura)>=4?'16–18 °C':num(p.struttura)<=2?'14–16 °C':'16 °C';
  return t?'Servilo a '+t+'.':''}

/* ---- il «database» della demo: piatti e vini con i profili salvati dall'app ---- */
var PIATTI={};D.menu.forEach(function(c){c.piatti.forEach(function(p){PIATTI[p.n]=p})});
var CANDIDATI=D.carta.map(function(w,i){return{id:String(i),nome:w.n,colore:w.col,prezzo:w.p,profilo:w.pf}});
function chiave(xs){return xs.slice().sort().join('|')}

/* Sceglie i vini sul momento, come fa /api/consiglia */
function consiglia(scelti){
  var perVino=scelti.filter(function(n){return PIATTI[n].pf.proteina!=='dolce'});
  if(!perVino.length)return{solo_dolci:true};
  var proposte=P.proponiVini(CANDIDATI,perVino.map(function(n){return{nome:n,profilo:PIATTI[n].pf}}));
  var ids=proposte.map(function(x){return +x.vino.id});
  // stessa comanda già chiesta all'app: frasi scritte dall'AI nell'app
  var reg=null,k=chiave(perVino);
  D.tavoli.forEach(function(t){if(chiave(t.piatti)===k)reg=t});
  if(!reg&&perVino.length===1&&D.abbinamenti[perVino[0]])reg={mood:'',r:D.abbinamenti[perVino[0]]};
  if(reg&&reg.r.map(function(x){return x[0]}).join()===ids.join()){
    return{mood:reg.mood,fonte:'app',r:reg.r.map(function(x){var w=D.carta[x[0]];return{w:w,score:x[1],why:x[2]}})};
  }
  // altrimenti: il testo che l'app scrive dai motivi del calcolo
  // Solo i motivi e le attenzioni del calcolo: prima quelli non ancora usati per il vino precedente,
  // così due vini non ripetono la stessa frase.
  var mista=perVino.length>1,usati={};
  return{mood:'',fonte:'calcolo',r:proposte.map(function(p){var w=D.carta[+p.vino.id];
    var ordinati=p.motivi.filter(function(m){return !usati[m]}).concat(p.motivi.filter(function(m){return usati[m]}));
    var scelti=ordinati.slice(0,2);scelti.forEach(function(m){usati[m]=1});
    var m=scelti.length?scelti.join('; '):'equilibrio con il piatto';
    var con='';
    if(mista&&p.adattoA.length===perVino.length)con='Va bene con tutti i piatti della comanda.';
    else if(mista&&p.adattoA.length)con='Va meglio con: '+p.adattoA.join(', ')+'.';
    return{w:w,score:p.punteggio,why:m.charAt(0).toUpperCase()+m.slice(1)+'.',con:con,att:p.attenzioni[0]||''}})};
}

function monta(root){
  if(!document.getElementById('os-css')){var st=el('style');st.id='os-css';st.textContent=CSS;document.head.appendChild(st)}
  var scelti=[],vista='menu',filtro='';
  var box=el('div','os');box.setAttribute('role','region');box.setAttribute('aria-label','Demo: la pagina che vede il cliente al tavolo');
  box.innerHTML='<div class="os-top"><span class="os-marchio">AI <b>Som</b></span><span class="os-lingua">IT</span></div><div class="os-corpo"></div><div class="os-barra"><button type="button" class="a">Il tuo menù · 0</button><button type="button" class="b" disabled>Che vino ci abbino?</button></div><div class="os-foglio" aria-hidden="true"><div class="os-fh"><h3>Il tuo menù</h3><button type="button" class="os-chiudi" aria-label="Chiudi">×</button></div><div class="os-fc"></div></div>';
  root.appendChild(box);
  var corpo=box.querySelector('.os-corpo'),bA=box.querySelector('.os-barra .a'),bB=box.querySelector('.os-barra .b'),foglio=box.querySelector('.os-foglio'),fc=box.querySelector('.os-fc');
  box.querySelector('.os-chiudi').onclick=chiudi;
  function disegna(){
    var h='<h3 class="os-loc">'+esc(D.locale)+'</h3><div class="os-tab"><button type="button" data-v="menu"'+(vista==='menu'?' class="on"':'')+'>Menù</button><button type="button" data-v="carta"'+(vista==='carta'?' class="on"':'')+'>Carta dei vini</button></div>';
    if(vista==='menu'){
      h+='<p class="os-nota">Tocca i piatti che ordini, anche più di uno: alla fine ti suggeriamo il vino giusto.</p>';
      D.menu.forEach(function(c){h+='<div class="os-cat">'+esc(c.nome)+'</div>';c.piatti.forEach(function(p){var on=scelti.indexOf(p.n)>-1;
        h+='<div class="os-piatto'+(on?' on':'')+'"><div class="os-r"><b>'+esc(p.n)+'</b><i>'+eur(p.p)+'</i></div><div class="os-al">'+p.a.split(', ').map(function(a){return '<span>'+esc(a.charAt(0).toUpperCase()+a.slice(1))+'</span>'}).join('')+'</div><button type="button" class="os-agg" data-p="'+esc(p.n)+'" aria-pressed="'+on+'">'+(on?'✓ Aggiunto':'+ Aggiungi')+'</button></div>'})});
      h+='<p class="os-nota" style="margin-top:16px">Coperto: '+eur(D.coperto)+' a persona</p>';
    }else{
      h+='<div class="os-tab" style="flex-wrap:wrap">'+[['','Tutti'],['BIANCO','Bianco'],['ROSSO','Rosso'],['ROSÈ','Rosé'],['BOLLICINE','Bollicine']].map(function(f){return '<button type="button" data-f="'+f[0]+'"'+(filtro===f[0]?' class="on"':'')+'>'+f[1]+'</button>'}).join('')+'</div>';
      D.carta.forEach(function(w){if(filtro&&w.col!==filtro)return;
        h+='<div class="os-vino"><div class="os-r"><div><h4>'+esc(w.n)+'</h4><div class="os-meta">'+esc([NOMECOL[w.col]||w.col,w.vit,w.reg,w.c].filter(Boolean).join(' · '))+'</div></div><div class="os-pz"><i>'+eur(w.p)+'</i><small>BOTTIGLIA</small></div></div>'+profilo(w.pf)+'</div>'});
    }
    corpo.innerHTML=h;
    bA.textContent='Il tuo menù · '+scelti.length;bB.disabled=!scelti.length;
  }
  corpo.addEventListener('click',function(e){
    var t=e.target.closest('button');if(!t)return;
    if(t.dataset.v){vista=t.dataset.v;disegna();corpo.scrollTop=0;return}
    if(t.dataset.f!=null){filtro=t.dataset.f;var y0=corpo.scrollTop;disegna();corpo.scrollTop=y0;return}
    if(t.dataset.p){var i=scelti.indexOf(t.dataset.p);if(i>-1)scelti.splice(i,1);else scelti.push(t.dataset.p);var y=corpo.scrollTop;disegna();corpo.scrollTop=y}
  });
  bA.onclick=function(){if(!scelti.length)return;apri(false)};
  bB.onclick=function(){apri(true)};
  function schedaVino(x){var w=x.w;
    return '<div class="os-vino"><div class="os-r"><div><h4>'+esc(w.n)+'</h4><div class="os-meta">'+esc([NOMECOL[w.col]||w.col,w.vit,w.reg].filter(Boolean).join(' · '))+'</div></div><div class="os-match">'+x.score+'%<small>match</small></div></div>'+
      '<div class="os-perche">Perché funziona</div><p>'+esc(x.why)+'</p>'+(x.con?'<p class="os-tip">'+esc(x.con)+'</p>':'')+(x.att?'<p class="os-att">Da sapere: '+esc(x.att)+'.</p>':'')+
      '<p class="os-tip">'+esc([nelBicchiere(w.pf,w.col),servizio(w.pf,w.col)].filter(Boolean).join(' '))+'</p>'+
      '<div class="os-r" style="margin-top:12px"><span class="os-meta" style="margin:0">'+esc(w.c)+(w.an?' · '+w.an:'')+'</span><i style="font-style:normal;color:var(--acc);font-weight:700">'+eur(w.p)+'</i></div></div>';
  }
  function apri(chiedi){
    var h='<div class="os-et">I tuoi piatti</div><div class="os-lista">'+scelti.map(function(n){return '<div><span>'+esc(n)+'</span><i>'+eur(PIATTI[n].p)+'</i></div>'}).join('')+'</div><p class="os-nota" style="margin:10px 2px 0">Coperto: '+eur(D.coperto)+' a persona. Quando arriva il cameriere, mostragli questa schermata.</p>';
    if(chiedi)h+='<div class="os-ris"><div class="os-attesa" aria-label="Sto cercando"><b></b><b></b><b></b></div></div>';
    fc.innerHTML=h;foglio.classList.add('on');foglio.setAttribute('aria-hidden','false');fc.scrollTop=0;
    if(!chiedi)return;
    var r=consiglia(scelti),out=fc.querySelector('.os-ris');
    traccia('demo_consiglio',{piatti:scelti.length,fonte:r.fonte||'dolci'});
    setTimeout(function(){
      if(r.solo_dolci){out.innerHTML='<div class="os-msg">'+esc(SOLO_DOLCI)+'</div>';return}
      var h2=(r.mood?'<div class="os-mood">'+esc(r.mood)+'</div>':'')+'<div class="os-et">'+r.r.length+' consigliati</div><p class="os-ai">Consigli generati da un\'intelligenza artificiale: per allergie e dubbi chiedi al personale.</p>';
      r.r.forEach(function(x){h2+=schedaVino(x)});
      h2+='<p class="os-fonte">'+(r.fonte==='app'?'Risposta registrata dall\'app AI Som su questo menù.':'Vini e punteggi calcolati ora con lo stesso codice dell\'app. Nell\'app la spiegazione la riscrive l\'AI in una frase più scorrevole.')+'</p>';
      out.innerHTML=h2;
    },matchMedia('(prefers-reduced-motion: reduce)').matches?0:700);
  }
  function chiudi(){foglio.classList.remove('on');foglio.setAttribute('aria-hidden','true')}
  disegna();
  traccia('demo_avviata');
}
window.AisomOsteria={consiglia:consiglia};
function avvia(){document.querySelectorAll('[data-aisom-osteria]').forEach(function(r){if(!r.dataset.ok){r.dataset.ok=1;monta(r)}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',avvia);else avvia();
})();
