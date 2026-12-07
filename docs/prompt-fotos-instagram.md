Use o Claude in Chrome pra pegar fotos do Instagram público do Estúdio Areia e colocar no site.

**Projeto:** repositório `joaonoronha-png/site-pilates`, branch `claude/blissful-brown-2rpbei`. É um site estático: `index.html` (site), `painel.html` (área do estúdio). Não tem build. Hoje os espaços de foto são `<div class="foto" data-foto="...">` com um desenho de vaso e a etiqueta "foto provisória". O `data-foto` diz o que deve entrar ali. O estúdio é das ceramistas Flávia Cordeiro e Nélia Mello, e eu tenho autorização pra usar as fotos.

**Regra número 1: qualidade.** Já tentaram usar prints de tela recortados e ficou horrível. Baixe a imagem ORIGINAL de cada post, na maior resolução que o Instagram servir (1080px ou mais). Nada de print com a interface do Instagram, nada borrado ou pixelado. Se uma foto não tiver qualidade boa, descarte.

## 1. Baixar as fotos

Abra https://www.instagram.com/estudioareia_ceramica/ numa aba nova e percorra o feed, os reels (use a capa ou um frame nítido) e os destaques. Quero **bastante foto, entre 25 e 40**, mais do que os espaços que o site tem hoje. Separe por tema:

- **Logo:** a foto de perfil, na maior resolução possível.
- **Peças prontas:** pratos, canecas, vasos, peças azuis, a técnica "craterado" (https://www.instagram.com/p/DfdUcnshofl/), o prato "Árvore do Amor" (https://www.instagram.com/p/DgLjDLVR-1C/), a peça "Um mar de beleza" (https://www.instagram.com/p/DgdneA0NqeP/). É a categoria mais importante: pegue o máximo de peças diferentes.
- **Processo:** mãos no barro, torno, modelagem, esmaltação, forno, peças cruas secando (ex.: https://www.instagram.com/p/DgivM7fNKIQ/, https://www.instagram.com/p/DgfsmW6Gwnr/).
- **Aulas:** alunos trabalhando na bancada (ex.: https://www.instagram.com/p/DgXnG54BEGk/, https://www.instagram.com/p/DgIjVeXI5hW/, https://www.instagram.com/p/DgQky17owKr/).
- **O espaço:** o ateliê, prateleiras com peças, bancadas, a entrada.
- **As fundadoras:** fotos boas da Flávia e da Nélia (destaque "Inauguração", posts). NÃO coloque legenda dizendo quem é quem, porque isso ainda vai ser confirmado.
- **Eventos:** Cerâmica & Vinho (https://www.instagram.com/p/Df5jwTdu2O6/), Bazar de Natal, inauguração.
- **Encomendas:** peças personalizadas e corporativas, porta-lápis da festa infantil.

Salve em `img/<tema>/` com nomes descritivos (ex.: `img/pecas/prato-arvore-do-amor.jpg`). Converta para WebP ou JPEG otimizado, com até 1600px no lado maior e cerca de 250 KB cada. Monte também um `img/fotos.json` com, para cada foto: arquivo, tema, uma legenda curta e o link do post de origem.

## 2. Colocar no site

- Troque cada placeholder existente pela foto que melhor bate com o `data-foto` dele, com `object-fit: cover` e enquadramento bom (rosto e peça nunca cortados). Tire a etiqueta "foto provisória" de onde tiver foto real.
- **Galeria nova, maior:** a seção "Peças, processos e texturas" hoje tem só 6 espaços. Transforme numa galeria com TODAS as fotos boas:
  - filtros por tema (Peças, Processo, Aulas, Espaço, Eventos, Encomendas);
  - grade estilo mosaico no computador e 2 colunas no celular;
  - clique abre a foto grande (lightbox) com legenda, setas e as teclas ← → e Esc;
  - imagens com `loading="lazy"` pra não pesar o site.
- Coloque fotos também onde hoje não tem nenhuma e faz sentido: fundo da seção de encomendas, cards das oficinas, a foto das fundadoras em "Quem ensina".
- Não mexa na abertura animada, no quadro de horários, no agendamento nem no painel. Mantenha as cores e fontes do site.

## 3. Conferir antes de salvar

Abra o site no Chrome e confira no computador e numa largura de celular (390px): fotos nítidas, sem esticar, carregando rápido, galeria e lightbox funcionando. **Me mostre prints do resultado e espere eu aprovar antes de fazer commit.** Sou exigente com o visual.

Depois que eu aprovar, faça commit e push no branch `claude/blissful-brown-2rpbei`.
