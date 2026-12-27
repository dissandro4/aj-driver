// Configuração do estabelecimento. Cliente novo = outro arquivo destes. Dinheiro em pence.
const LOJA = {
  nome: 'A & J Kebab House',
  cidade: 'Weymouth',
  porHora: 1100,
  porOrdem: 100,
  pagaTentativa: true, // foi até a casa e não conseguiu entregar: conta como ordem
  volta: '22 Westham Road, Weymouth, DT4 8NU',
  postcode: 'DT4 8NU',
  telefone: '01305786048',
  foto: true, // oferece foto da entrega
  fotoDias: 7
};
if (typeof module !== 'undefined') module.exports = LOJA;
