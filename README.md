# Dr. Leonardo Pimenta — Página de Links

Página de links (link-in-bio) 100% mobile para o Dr. Leonardo Pimenta — Nutrologia & Emagrecimento.

Recria a arte aprovada pelo cliente em alta resolução, com botões interativos (efeito **shimmer** dourado) posicionados sobre os três cards e um modal de **lista de espera** para a Imersão Online.

## Como editar os links

Todos os links ficam no topo do arquivo [`script.js`](script.js), no bloco `CONFIG`:

```js
const CONFIG = {
  // CARD 1 — Consultas e Agendamentos (WhatsApp)
  whatsapp: {
    numero: "5511999998888",            // DDI + DDD + número, só dígitos
    mensagem: "Olá! Gostaria de agendar uma consulta."
  },

  // CARD 2 — Programa de Acompanhamento (cole o link do fluxo)
  programaLink: "",

  // CARD 3 — Imersão Online (endpoint que recebe os leads)
  waitlistEndpoint: ""
};
```

- **Card 1 – Consultas:** abre o WhatsApp (`wa.me`) com a mensagem pronta.
- **Card 2 – Programa:** placeholder até o fluxo estar pronto; cole a URL em `programaLink`.
- **Card 3 – Imersão:** abre o modal de lista de espera (nome, telefone, e-mail).
  - Com `waitlistEndpoint` vazio → modo demonstração (salva no `localStorage`).
  - Com um endpoint (Formspree, Google Apps Script, webhook) → envia os leads por `POST` em JSON.

## Estrutura

```
index.html         # marcação + barra marquee + hotspots dos botões
styles.css         # estilo, shimmer, marquee e modal
script.js          # configuração (CONFIG) + interações
assets/hero.webp   # cabeçalho (logo + nome + foto)
assets/cards.webp  # os 3 cards de serviços
```

Entre o cabeçalho e os cards há uma **barra infinita (marquee)** premium com texto em degradê dourado e separadores em ícone SVG.

## Dev local

```bash
python3 -m http.server 4182
# http://localhost:4182  (use ?debug=1 para destacar os botões)
```

---
© 2026 Dr. Leonardo Pimenta. Todos os direitos reservados.
