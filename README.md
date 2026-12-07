# Estúdio Areia · Cerâmica autoral

Site do Estúdio Areia (Flávia Cordeiro e Nélia Mello), Barra da Tijuca, RJ.

**Status: protótipo para aprovação.** Tudo marcado com o selo "a confirmar" depende de informações do estúdio. Veja [`docs/pendencias.md`](docs/pendencias.md).

## Arquivos
- `index.html`: site (estúdio, professoras, aulas, quadro de horários com agendamento, galeria, oficinas, encomendas, visite).
- `painel.html`: área do estúdio (agendamentos, lista de espera, turmas e vagas).

## Como ver
Abra `index.html` no navegador. Nenhuma instalação é necessária.

No protótipo, agendamentos e vagas ficam salvos no `localStorage` do navegador. A versão final precisa de:
- login e banco de dados para o painel (ex.: Supabase);
- pagamento real por Pix e cartão (ex.: Mercado Pago);
- fotos originais do estúdio.
