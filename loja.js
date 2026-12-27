// Configuração do estabelecimento. Cliente novo = outro arquivo destes. Dinheiro em pence.
const LOJA = {
  nome: 'A & J Kebab House',
  cidade: 'Weymouth',
  porHora: 1100,
  porOrdem: 100,
  porMilha: 0, // por milha ou km, da loja até a casa; 0 = não paga
  unidade: 'mi', // 'mi' ou 'km'
  anoFiscal: [4, 6], // começa em 6 de abril (Reino Unido)
  pagaTentativa: true, // foi até a casa e não conseguiu entregar: conta como ordem
  volta: '22 Westham Road, Weymouth, DT4 8NU',
  postcode: 'DT4 8NU',
  telefone: '01305786048',
  ligar: 'https://dissandro4.github.io/aj-driver/ligar.html', // só usada dentro do Claude
  foto: true, // oferece foto da entrega
  fotoDias: 7
};
if (typeof module !== 'undefined') module.exports = LOJA;
