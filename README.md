# brand-review-agent

An AI agent that checks every website change against the brand and design rules before it goes live. It runs in Claude Code.

[Em português](#em-português)

<p>
  <img src="example/before.jpg" width="49%" alt="Product page of a table lamp, before the review">
  <img src="example/after.jpg" width="49%" alt="The same page, after the review">
</p>

These two pages look almost the same. The one on the left breaks nine rules, and its order button does not even receive the click. The agent points to each problem, with the line of code and the fix. [Read its report](example/report.md).

## Why it exists

In a creative team, the same remarks come back with every new page: the wrong font, a color outside the palette, a button too small for a thumb. Here each remark becomes a numbered rule, and all of them are checked every time.

## How it works

- [`brand.md`](brand.md) holds the rules in plain language. The creative lead edits this file, with no code.
- [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md) is the agent. It can read files and nothing else. It reports, and a person decides.
- [`eval.mjs`](eval.mjs) measures the agent. It runs the review several times and compares each report with an answer key the agent cannot see.

## Result

Measured on December 25, 2026, with three runs per page:

| Page | Planted problems | Found | False alarms |
| --- | --- | --- | --- |
| [before.html](example/before.html) | 9 | 9 in every run | 0 |
| [after.html](example/after.html) | 0 | 0 | 0 |

It is a small test, with one page and problems chosen by hand. It shows that the agent follows the rules, not that it sees everything.

## What it does not see

The agent reads code and does not open the page. In the shop it was adapted from, an invisible layer once covered the order buttons for about an hour, and the review had let it through. Two things came out of that day: rule 9, and a browser test that clicks the order buttons after each release.

## Use it in your project

1. Copy `brand.md` and the `.claude/agents` folder.
2. Write your own rules and keep the numbers.
3. In Claude Code, ask: "Use the brand-reviewer agent on the files I changed."

To measure it again, run `node eval.mjs 3` with Claude Code installed.

The lamp photos are only here for the example. The MIT license covers the code and the text.

---

## Em português

Um agente de IA que confere cada mudança do site com as regras de marca e de design antes de ela ir ao ar. Roda no Claude Code.

As duas páginas acima parecem iguais. A da esquerda quebra nove regras, e o botão de pedido nem recebe o clique. O agente aponta cada problema, com a linha do código e o conserto.

**Por que existe.** Em equipe de criação, a mesma observação volta a cada página nova: a fonte errada, uma cor fora da paleta, um botão pequeno demais para o dedo. Aqui cada observação vira uma regra numerada, e todas são conferidas sempre.

**Como funciona.** O `brand.md` guarda as regras em linguagem comum, e quem lidera a criação edita esse arquivo sem mexer em código. O agente só lê e aponta. Quem decide é uma pessoa.

**Resultado.** Em 25/12/2026, com três rodadas por página, ele achou os nove problemas em todas e não inventou nenhum na página corrigida. É um teste pequeno, com uma página e problemas escolhidos à mão.

**O que ele não vê.** O agente lê o código e não abre a página. Na loja de onde ele veio, uma camada invisível já cobriu os botões de pedido por cerca de uma hora, e a revisão tinha deixado passar. Daí nasceram a regra 9 e um teste que clica nos botões a cada publicação.
