// Cardápio de exemplo: loja, pratos, preços e alérgenos inventados. Preços em pence. a = alérgenos (ver pedido/textos.js). al: true = tem álcool.
// grupos = molhos, acompanhamentos e extras; g diz quais grupos o prato oferece; min e max, quantos se pode escolher. lingua = a do papel da loja. zonas = onde entrega: começo do código postal e a cidade certa; fora dela não aceita; depois de mudar, rodar node lojas/ceps.js. paga = cash, card (maquininha na entrega), link (a loja manda o link depois de aceitar).
const LOJA_P = {
  id: 'exemplo', nome: 'Harbour & Co', morada: '1 Example Quay, Weymouth', logo: 'logo.svg', marca: { cor: '#1d7985', destaque: '#e2f3f0', modelo: 'claro', trans: true }, barra: '#eef4f3',
  cidade: 'Weymouth', zonas: { DT3: 'Weymouth', DT4: 'Weymouth', DT5: 'Portland' }, entrega: 200, lingua: 'en', paga: ['cash', 'card', 'link'], whats: '', // com número, o pedido vai para o WhatsApp da loja; vazio = teste
  grupos: {
    sauce: { n: 'Sauce', min: 0, max: 2, o: [{ id: 'm1', n: 'Garlic mayo', p: 0, a: 'eggs mustard' }, { id: 'm2', n: 'Chilli', p: 0, a: '' }, { id: 'm3', n: 'Mint yoghurt', p: 0, a: 'milk' }, { id: 'm4', n: 'Tahini', p: 50, a: 'sesame' }] },
    side: { n: 'Side', min: 0, max: 1, o: [{ id: 'l1', n: 'Chips', p: 250, a: '' }, { id: 'l2', n: 'Halloumi fries', p: 450, a: 'gluten milk' }, { id: 'l3', n: 'Side salad', p: 200, a: '' }] },
    extra: { n: 'Extra', min: 0, max: 4, o: [{ id: 'e1', n: 'Cheese', p: 100, a: 'milk' }, { id: 'e2', n: 'Extra meat', p: 200, a: '' }, { id: 'e3', n: 'Jalapeños', p: 50, a: '' }] }
  },
  cardapio: [
    ['Kebabs', [
      { id: 'k1', n: 'Lamb kebab', d: 'Salad, warm bread', p: { Small: 650, Large: 900 }, a: 'gluten milk', g: ['sauce', 'side', 'extra'] },
      { id: 'k2', n: 'Chicken kebab', d: 'Salad, warm bread', p: { Small: 650, Large: 900 }, a: 'gluten milk', g: ['sauce', 'side', 'extra'] },
      { id: 'k3', n: 'Falafel wrap', d: 'Hummus, pickles, salad', p: 700, a: 'gluten sesame', g: ['sauce', 'side'] }]],
    ['Pizza', [
      { id: 'p1', n: 'Margherita', d: 'Tomato, mozzarella, basil', p: { '10"': 800, '12"': 1050 }, a: 'gluten milk', g: ['extra', 'side'] },
      { id: 'p2', n: 'Pepperoni', d: 'Tomato, mozzarella, pepperoni', p: { '10"': 900, '12"': 1150 }, a: 'gluten milk sulphites', g: ['extra', 'side'] }]],
    ['Sides', [
      { id: 's1', n: 'Chips', d: 'Freshly fried', p: 300, a: '' },
      { id: 's2', n: 'Halloumi fries', d: 'With sweet chilli', p: 550, a: 'gluten milk' }]],
    ['Drinks', [
      { id: 'd1', n: 'Cola', d: '330 ml can', p: 150, a: '' },
      { id: 'd2', n: 'Water', d: '500 ml', p: 120, a: '' },
      { id: 'd3', n: 'Lager', d: '330 ml bottle', p: 350, a: 'gluten', al: true }]]
  ]
};
if (typeof module !== 'undefined') module.exports = LOJA_P;
