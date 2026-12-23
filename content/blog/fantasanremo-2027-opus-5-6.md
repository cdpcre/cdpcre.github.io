---
title: "Too competitive for FantaSanremo: how I brought data science into it"
date: "2026-12-23"
excerpt: "When the Sanremo 2027 line-up was announced, I reopened my app. A story about a passion, a model that didn't work and how I rebuilt it with Claude Opus 5.6."
image: "/images/blog/fantasanremo-2027-opus-5-6/after-2027.png"
tags: ["machine-learning", "ai", "claude"]
---

<figure>
  <img src="/images/blog/fantasanremo-2027-opus-5-6/hero-en.png" alt="Thirty lines connect the predicted and the real FantaSanremo 2026 rankings, and almost all of them cross. Highlighted, LDA &amp; Aka 7even: 28th in the prediction, 1st in reality." />
  <figcaption>FantaSanremo 2026: my first model's predicted order on the left, the real ranking on the right.</figcaption>
</figure>

I have two passions that are harmless on their own: data science and FantaSanremo, a fantasy game based on the Sanremo Festival, Italy's biggest song contest. You pick a team of artists and they score points for what happens on stage. The trouble starts when the two meet, because I am **far too competitive** at FantaSanremo.

Some people pick their team with their heart, others go for the artists they like. I trained a model.

## It all started again with "Sarà Sanremo"

On 11 December, the TV show "Sarà Sanremo" on Rai1 revealed the artists competing in the 2027 Festival. Twenty-five names. For many it was an evening of music, for me it was a new dataset.

In early 2026 I had built an app for choosing a FantaSanremo team, with a model that estimated each artist's score. Its home page claimed 50+ features, 108 examples and 5 models. As every year, help with picking the team wasn't enough for me: I wanted to use data science to **win**.

With the new line-up out, the temptation to reopen it was too strong. But first I had to ask it an awkward question: had it got last year right?

## No, it hadn't

LDA & Aka 7even won FantaSanremo 2026 with 780 points. My model had them **28th out of 30**.

It wasn't just bad luck. The correlation between my predictions and the real ranking was -0.03, meaning none. Despite all those features, I was off by 125 points on average; giving everyone the same score, I would have been off by 127.

For a competitive person that's a bad moment. For someone who works with data it's the most interesting one, because there is a mistake to understand. And the mistake was in the data: of the 108 scores used as examples, 96 were not real but estimated from the Festival placement. I had built a sophisticated model on a largely made-up target.

## Starting again, with less

I rebuilt everything with **Claude Opus 5.6** in Claude Code: data, model and interface. The first version had also been built in Claude Code, but mostly with GLM-4.7.

<figure>
  <img src="/images/blog/fantasanremo-2027-opus-5-6/before-2026.png" alt="Home page of the 2026 version: dark blue background, orange title, cards with coloured icons." />
  <figcaption>Before: the 2026 version.</figcaption>
</figure>

<figure>
  <img src="/images/blog/fantasanremo-2027-opus-5-6/after-2027.png" alt="Home page of the 2027 version: artists standing on the steps of a blue staircase, sorted by rating." />
  <figcaption>After: the 25 artists of 2027 on the Ariston staircase, sorted by rating.</figcaption>
</figure>

This time I started from published results: 168 entries, from 2021 to 2026. With so little data you need a simple model, and of the 50+ features only three are left:

- **Past results:** those who did well before tend to do it again.
- **Group or duo:** on average they beat solo artists in all six editions.
- **Momentum:** how much visits to the artist's Wikipedia page grow between August and October, before the line-up is announced.

In total, 24 traits were tested. Music genre, age, talent shows and popularity gave no stable advantage.

<figure>
  <img src="/images/blog/fantasanremo-2027-opus-5-6/traits.png" alt="Bar chart of the 24 traits analysed, with the three used by the model highlighted." />
  <figcaption>The 24 traits analysed (labels in Italian). The three used by the model are highlighted.</figcaption>
</figure>

## Competitive, but honest

When you want to win, it's tempting to believe the best-looking number. To avoid that, the model was tested on one edition at a time, trained only on the others. Zero means no relationship with the ranking, 1 means an identical order.

| Rank correlation | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|
| Model | 0.16 | 0.07 | 0.49 | 0.61 | 0.38 |
| In-game price | n/a | n/a | 0.15 | -0.06 | 0.23 |

The average is 0.34. But the variables were chosen after trying many of them on the same years: repeating the choice blind brings it down to **0.31**. That is the number I believe. It's a small edge and in 2023 it would have been close to nothing.

Working with an agent takes the same discipline. Opus 5.6 wrote the code and, after the first tests, treated momentum as an almost certain signal. I then asked for a broader analysis of past editions, covering 24 traits, and the verdict became more cautious: none is statistically conclusive on its own. Momentum stayed because it helps in blind tests.

## What I'm taking home

1. **Data first, model second.** Fifty features can't save a wrong target.
2. **Always compare with something trivial.** If you don't clearly beat a constant prediction, you haven't learned anything useful.
3. **With agents, the value moves.** Producing code is fast; checking and asking the right questions is what counts.

And a fourth, less technical one: a passion is the best way to study. No tutorial dataset would have made me check the results so stubbornly.

## See you in February

The Festival runs from 16 to 20 February 2027 and will be the new model's first real test. Prices and the full rules aren't out yet: I'll add them as soon as they are.

If you want to try it, the app (in Italian) is at [fantasanremo-team-build-app.vercel.app](https://fantasanremo-team-build-app.vercel.app/) and the code is on [GitHub](https://github.com/cdpcre/fantasanremo-team-build-app). Yes, I'm giving my rivals an advantage. But it's an advantage of 0.31.

---

*Independent project, not affiliated with FantaSanremo or Rai.*

*Photos in the screenshot from Wikimedia Commons, cropped. Alfa, California, Loredana Bertè, Sarah Toscano, Tananai and The Kolors: Radio Bruno ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)); Emma: Funweek.it (CC BY 3.0); Jalisse: B&D Production Cine & Photo (CC BY 3.0); Paola & Chiara: Rete8 (CC BY 3.0); Settembre: Comune di Napoli ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)); Salmo: Stefano ([CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)); Emma Nolde: EmmaNolde (CC0). Links to the originals are on the artists' pages in the app.*
