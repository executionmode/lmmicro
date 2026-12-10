# LM Micro

Simulador gratuito de micrômetro (milímetro e polegada) em um arquivo só, instalável como app (PWA).

- Micrômetro inteiro com lupa e zoom, leitura em 3 passos e modo treino (A/B/C).
- Faixas 0–25, 25–50, 50–75, 75–100, 100–125 e 125–150 mm (0–1 a 5–6 pol).
- Toque no tambor gira 1 centésimo (1 milésimo na polegada): embaixo aumenta, em cima diminui.
- PWA: `manifest.json`, `sw.js` (offline) e ícones em `icons/` feitos a partir de `logo/lm_micro_logo.png`.

Como publicar na Vercel: projeto estático, sem build (`vercel --prod` na raiz). `vercel.json` já configura os cabeçalhos do service worker e do manifesto.

Feito para o Instagram @le_marcuss.
