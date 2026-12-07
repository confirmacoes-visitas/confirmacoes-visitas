// Configuração do sistema de confirmação de visitas.
// Para mudar um endereço, acrescentar empreendimento ou imobiliária, edite só este arquivo.
window.CONFIG = {
  // URL do Apps Script da planilha (Implantar → Nova implantação → App da Web).
  // Enquanto estiver vazia, o site funciona normalmente, mas não grava na planilha.
  SCRIPT_URL: "",

  // Empreendimentos da Avanço Realizações (fonte: avancorealizacoes.com.br)
  EMPREENDIMENTOS: [
    { id: "marino", nome: "Marino by Breton", endereco: "Avenida Sobral Pinto, 4225 — Barra da Tijuca, Rio de Janeiro" },
    { id: "bhd", nome: "Barra Home Design", endereco: "Avenida Aldemir Martins, 750 — Barra da Tijuca, Rio de Janeiro" },
    { id: "signature", nome: "Signature Praia do Pepê", endereco: "Avenida do Pepê, 360 — Barra da Tijuca, Rio de Janeiro" },
    { id: "playa", nome: "Playa Exclusive Residences", endereco: "Avenida Sobral Pinto, 1385 (Posto 6) — Barra da Tijuca, Rio de Janeiro" },
    { id: "horizon", nome: "Horizon Pedra Branca", endereco: "Stand: Rua Benvindo de Novaes, esquina com Estrada dos Bandeirantes — Vargem Pequena, Rio de Janeiro",
      maps: "Rua Wellington Jones Paiva, 135, Vargem Pequena, Rio de Janeiro" },
    { id: "terrah", nome: "Terrah Américas Clube", endereco: "Rua Dom Bosco — Recreio dos Bandeirantes, Rio de Janeiro" },
    { id: "santahelena", nome: "Collection Santa Helena", endereco: "Avenida Luther King, 166 (Cond. Santa Helena) — Barra da Tijuca, Rio de Janeiro", unidades: ["Casa 1", "Casa 2"] },
    { id: "santahelena2", nome: "Collection Santa Helena 2", endereco: "Avenida Luther King, 99 — Barra da Tijuca, Rio de Janeiro" },
    { id: "alameda", nome: "Collection Alameda", endereco: "Rua José Leal da Silva, 135 (Cond. Alameda dos Eucaliptos) — Barra da Tijuca, Rio de Janeiro",
      unidades: ["Casa 1", "Casa 2", "Casa 3", "Casa 4", "Casa 5"] }
  ],

  // Imobiliárias parceiras: nome e cores aparecem no topo da página do cliente.
  // Para usar o logo de verdade, coloque o arquivo em assets/ e preencha "logo" (ex.: "assets/lopes.png").
  IMOBILIARIAS: [
    { id: "lopes", nome: "Lopes", sub: "Prime", cor: "#eb194b" },
    { id: "sawala", nome: "Sawala", sub: "Imóveis", cor: "#c8101a" },
    { id: "somma", nome: "Somma", sub: "Rio", cor: "#0a6fd6" },
    { id: "patrimovel", nome: "Patrimóvel", sub: "Imobiliária", cor: "#141414" }
  ],

  // Visual usado para corretor autônomo (o nome digitado vira a "marca").
  AUTONOMO: { id: "autonomo", cor: "#1a2632", sub: "Corretor de imóveis" }
};
