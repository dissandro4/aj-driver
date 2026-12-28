// App piloto da própria Sauva. Valores e endereços de exemplo; nada daqui é de loja real. Dinheiro em pence.
const LOJA = {
  nome: 'Sauva', app: 'Sauva', chave: 'sauva-v1', prefixo: 'sauva', piloto: true, equipe: true,
  marca: { cor: '#1d7985', destaque: '#e2f3f0', modelo: 'claro', trans: true }, barra: '#eef4f3',
  cidade: 'Weymouth', porHora: 1250, porOrdem: 150, porMilha: 0, unidade: 'mi', anoFiscal: [4, 6], pagaTentativa: true,
  volta: 'Weymouth, DT4 7TB', postcode: 'DT4 7TB', telefone: '', ocr: '../../ocr/', foto: true, fotoDias: 7
};
if (typeof module !== 'undefined') module.exports = LOJA;
