# Confirmação de visita · Avanço Realizações

Site estático (sem servidor) para o cliente confirmar ou recusar uma visita agendada.

## Como usar

1. O corretor abre **`gerar.html`**, preenche cliente, empreendimento, data, horário e local, e clica em **Gerar link**.
2. Envia a mensagem pronta ao cliente pelo WhatsApp (botão direto) ou copia o link.
3. O cliente abre o link (`index.html?v=...`) e toca em **Sim, estarei lá** ou **Não poderei ir**.
   - No "não", escolhe o motivo (remarcar, imprevisto, sem interesse, outro), pode sugerir novo horário e deixar um comentário.
4. A resposta abre no WhatsApp do cliente já escrita, endereçada ao WhatsApp do corretor. É só ele tocar em enviar.

Os dados da visita ficam dentro do próprio link (codificados), então não há banco de dados.

## Publicar

Qualquer hospedagem de arquivos estáticos serve: GitHub Pages, Netlify, Vercel.
No GitHub Pages: *Settings → Pages → Deploy from branch → main / (root)*.

## Personalizar

- Cores e fontes: `assets/style.css` (variáveis no topo: azul-marinho `#1a2632` e fonte Poppins, as mesmas do site da Avanço).
- Logo: o cabeçalho usa um logotipo em texto. Para usar o logo oficial, troque o bloco `.wordmark` em `index.html` e `gerar.html` por `<img src="assets/logo.svg" alt="Avanço Realizações">` (de preferência a versão branca do logo, já que o fundo é escuro).
