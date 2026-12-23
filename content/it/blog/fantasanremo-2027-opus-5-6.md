---
title: "Troppo competitivo per il FantaSanremo: così ci ho messo la data science"
date: "2026-12-23"
excerpt: "La sera in cui hanno annunciato i cantanti di Sanremo 2027 ho riaperto la mia app. Storia di una passione, di un modello che non funzionava e di come l'ho rifatto con Claude Opus 5.6."
tags: ["machine-learning", "ai", "claude"]
---

<figure>
  <img src="/images/blog/fantasanremo-2027-opus-5-6/hero-it.png" alt="Trenta linee uniscono la classifica prevista a quella vera del FantaSanremo 2026 e si incrociano quasi tutte. In evidenza LDA &amp; Aka 7even: 28º nella previsione, 1º nella realtà." />
  <figcaption>FantaSanremo 2026: a sinistra l'ordine previsto dal mio primo modello, a destra la classifica vera.</figcaption>
</figure>

Ho due passioni che, prese separatamente, sono innocue: la data science e il FantaSanremo. Il problema nasce quando si incontrano, perché al FantaSanremo sono **troppo competitivo**.

C'è chi sceglie la squadra con il cuore e chi per simpatia. Io ho addestrato un modello.

## Tutto è ripartito da "Sarà Sanremo"

L'11 dicembre, su Rai1, "Sarà Sanremo" ha svelato i cantanti in gara al Festival 2027. Venticinque nomi. Per molti era una serata di musica, per me era un nuovo dataset.

A inizio 2026 avevo realizzato un'app per scegliere la squadra del FantaSanremo, con un modello che stimava il punteggio di ogni artista. La home dichiarava oltre 50 feature, 108 esempi e 5 modelli. Come ogni anno, non mi bastava un aiuto per scegliere la squadra: volevo sfruttare la data science per **vincere**.

Con il nuovo cast annunciato, la tentazione di riaprirla è stata troppo forte. Prima, però, dovevo farle una domanda scomoda: l'anno scorso ci aveva preso?

## No, non ci aveva preso

LDA & Aka 7even hanno vinto il FantaSanremo 2026 con 780 punti. Il mio modello li metteva al **28° posto su 30**.

Non era solo sfortuna. La correlazione tra le mie previsioni e la classifica vera era -0,03, cioè nessuna. Nonostante tutte quelle feature, sbagliavo in media di 125 punti; dando a tutti lo stesso punteggio avrei sbagliato di 127.

Per una persona competitiva è un brutto momento. Per chi si occupa di dati è il più interessante, perché c'è un errore da capire. E l'errore era nei dati: dei 108 punteggi usati come esempi, 96 non erano reali, ma stimati dal piazzamento al Festival. Avevo costruito un modello sofisticato su un obiettivo in gran parte inventato.

## Ricominciare, con meno

Ho rifatto tutto con **Claude Opus 5.6** in Claude Code: dati, modello e interfaccia. La prima versione era nata sempre in Claude Code, ma usando soprattutto GLM-4.7.

<figure>
  <img src="/images/blog/fantasanremo-2027-opus-5-6/before-2026.png" alt="Home della versione 2026: sfondo blu scuro, titolo arancione, schede con icone colorate." />
  <figcaption>Prima: la versione 2026.</figcaption>
</figure>

<figure>
  <img src="/images/blog/fantasanremo-2027-opus-5-6/after-2027.png" alt="Home della versione 2027: gli artisti disposti sui gradini di una scala blu, ordinati per voto." />
  <figcaption>Dopo: i 25 artisti del 2027 sulla scala dell'Ariston, in ordine di voto.</figcaption>
</figure>

Questa volta sono partito dai risultati pubblicati: 168 partecipazioni, dal 2021 al 2026. Con così pochi dati serve un modello semplice, e delle oltre 50 feature ne sono rimaste tre:

- **Risultati passati:** chi ha già fatto bene tende a rifarlo.
- **Gruppo o duo:** in media hanno battuto i solisti in tutte e sei le edizioni.
- **Slancio:** quanto crescono le visite alla pagina Wikipedia tra agosto e ottobre, prima dell'annuncio del cast.

I tratti provati sono stati 24. Genere musicale, età, talent show e popolarità non hanno dato un vantaggio stabile.

<figure>
  <img src="/images/blog/fantasanremo-2027-opus-5-6/traits.png" alt="Grafico a barre dei 24 tratti analizzati, con i tre usati dal modello in evidenza." />
  <figcaption>I 24 tratti analizzati. In evidenza i tre usati dal modello.</figcaption>
</figure>

## Essere competitivi, ma onesti

Quando vuoi vincere, la tentazione è credere al numero più bello. Per evitarlo il modello è stato messo alla prova su un'edizione alla volta, addestrandolo solo sulle altre. Zero significa nessuna relazione con la classifica, 1 un ordine identico.

| Correlazione di rango | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|
| Modello | 0,16 | 0,07 | 0,49 | 0,61 | 0,38 |
| Quotazione in baudi | n.d. | n.d. | 0,15 | -0,06 | 0,23 |

La media è 0,34. Le variabili, però, sono state scelte dopo averne provate molte sugli stessi anni: ripetendo la scelta alla cieca si scende a **0,31**. È questo il numero a cui credo. È un vantaggio piccolo, e nel 2023 sarebbe stato quasi nullo.

Anche lavorare con un agente richiede la stessa disciplina. Opus 5.6 ha scritto il codice e, dopo i primi test, considerava lo slancio un segnale quasi certo. Poi ho chiesto un'analisi più ampia sugli anni passati, con 24 tratti, e il giudizio è diventato più prudente: nessuno, da solo, è statisticamente conclusivo. Lo slancio è rimasto perché aiuta nelle prove alla cieca.

## Cosa mi porto a casa

1. **Prima i dati, poi il modello.** Cinquanta feature non salvano un obiettivo sbagliato.
2. **Serve un confronto banale.** Se non batti nettamente una previsione costante, non hai imparato nulla di utile.
3. **Con gli agenti il valore si sposta.** Produrre codice è veloce; contano le verifiche e le domande giuste.

E una quarta, meno tecnica: una passione è il modo migliore per studiare. Nessun dataset da tutorial mi avrebbe fatto controllare i risultati con la stessa ostinazione.

## Ci vediamo a febbraio

Il Festival va in onda dal 16 al 20 febbraio 2027 e sarà la prima vera prova del nuovo modello. Quotazioni e regolamento completo non sono ancora usciti: li aggiungerò appena disponibili.

Se volete provarla, l'app è su [fantasanremo-team-build-app.vercel.app](https://fantasanremo-team-build-app.vercel.app/) e il codice su [GitHub](https://github.com/cdpcre/fantasanremo-team-build-app). Sì, sto dando un vantaggio agli avversari. Però è un vantaggio di 0,31.

---

*Progetto indipendente, non collegato a FantaSanremo o Rai.*

*Foto nella schermata, da Wikimedia Commons, ritagliate. Alfa, California, Loredana Bertè, Sarah Toscano, Tananai e The Kolors: Radio Bruno ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)); Emma: Funweek.it (CC BY 3.0); Jalisse: B&D Production Cine & Photo (CC BY 3.0); Paola & Chiara: Rete8 (CC BY 3.0); Settembre: Comune di Napoli ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)); Salmo: Stefano ([CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)); Emma Nolde: EmmaNolde (CC0). I link agli originali sono nelle pagine degli artisti sull'app.*
