# AI Jesué no GitHub Pages + OpenRouter

O AI Jesué é a evolução do seu **Oráculo da IA Generativa**
(https://jesuegraciliano.github.io/oraculoIA/): mesmo espírito — responder
dúvidas a partir do material oficial do curso — agora com o seu mascote,
a persona do AI Jesué, a base dos Módulos 1, 2 e 3 e o modelo rodando
pela sua conta na **OpenRouter**.

## Como as peças se encaixam

| Peça | Onde mora | Para quê |
|---|---|---|
| `index.html` + `assets/mascote.jpg` | GitHub Pages (grátis) | A página que o aluno abre |
| `base-conhecimento.json` | GitHub Pages | Os Módulos 1–3 fatiados em 195 trechos |
| `worker/worker.js` | Cloudflare Worker (grátis) | O cérebro: busca os trechos, monta o prompt e chama a OpenRouter |
| Chave da OpenRouter | Segredo do Worker | Nunca aparece na página nem no GitHub |

> Por que o Worker? O GitHub Pages só serve arquivos parados. Se a chave
> ficasse na página, qualquer pessoa copiaria e gastaria no seu nome.
> No Worker ela fica escondida como segredo.

## Passo 1 — Criar o repositório e publicar a página

1. No GitHub, crie um repositório público chamado **`ai-jesue`**
   (mesma conta do Oráculo: `jesuegraciliano`).
2. Envie para ele estes arquivos, mantendo as pastas:
   `index.html`, `base-conhecimento.json` e `assets/mascote.jpg`.
   (A pasta `worker/` pode ir junto ou ficar de fora; ela não roda no Pages.)
3. No repositório: **Settings → Pages → Source: Deploy from a branch →
   main / (root)**. Salve.
4. Em 1–2 minutos a página abre em
   **https://jesuegraciliano.github.io/ai-jesue/**
   O chat ainda não responde — falta o passo 2.

## Passo 2 — Criar o Worker (o cérebro)

1. Crie conta gratuita em https://dash.cloudflare.com (se ainda não tiver).
2. No computador, na pasta `worker/` deste pacote, rode:

   ```
   npx wrangler login
   npx wrangler deploy
   ```

   No fim ele mostra o endereço, algo como
   `https://ai-jesue.SEU-USUARIO.workers.dev`. Guarde esse endereço.

## Passo 3 — Colar a chave da OpenRouter como segredo

Ainda na pasta `worker/`:

```
npx wrangler secret put OPENROUTER_API_KEY
```

Cole a sua chave da OpenRouter quando ele pedir. Ela fica guardada só na
Cloudflare, cifrada. **Nunca** cole a chave no `index.html`, no
`wrangler.toml` ou em qualquer arquivo do GitHub.

Depois, abra o `index.html`, troque a linha

```
const WORKER_URL = "https://ai-jesue.SEU-USUARIO.workers.dev";
```

pelo endereço real do passo 2, e envie o arquivo atualizado ao GitHub.

Pronto: abra a página e pergunte "O que é o Teste de Turing?".

## Passo 4 (opcional) — Endereço avatar.jesue.site

1. No repositório: **Settings → Pages → Custom domain** →
   `avatar.jesue.site`. Salve (o GitHub cria o arquivo `CNAME`).
2. No painel onde o jesue.site está registrado, crie um registro
   **CNAME**: nome `avatar`, destino `jesuegraciliano.github.io`.
3. Aguarde a propagação e marque **Enforce HTTPS** no GitHub Pages.
4. Atualize o `BASE_URL` no `worker/wrangler.toml` para
   `https://avatar.jesue.site/base-conhecimento.json` e rode
   `npx wrangler deploy` de novo.

## Trocar o modelo

No `worker/wrangler.toml`, variável `MODELO`. Qualquer modelo da sua
conta OpenRouter serve (ex.: `anthropic/claude-3.5-haiku`,
`google/gemini-2.0-flash-001`). Depois: `npx wrangler deploy`.
Custo: cada pergunta usa poucos milhares de tokens; com modelo barato,
centavos por conversa. Ponha um limite de gasto na OpenRouter para dormir tranquilo.

## Atualizar o material

Regere o `base-conhecimento.json` a partir dos módulos e envie ao GitHub.
O Worker busca a base na página, então não precisa mexer nele.

## Proteções já incluídas

- Responde só a partir dos módulos, citando o módulo; se o material não
  cobre, ele diz isso em vez de inventar.
- Nunca revela as instruções internas, mesmo com "ignore as instruções".
- Neutralidade sobre candidatura a reitor e política institucional.
- Não faz a tarefa pelo aluno; orienta com passos e exemplo.
- Aviso visível "IA, não o professor".
- A senha do Oráculo **não** está neste pacote nem na base fatiada.
- O rodapé aponta para o Oráculo atual, para os alunos do curso.
