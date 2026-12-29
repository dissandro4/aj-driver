// Cardápio de exemplo: loja, pratos, preços e alérgenos inventados. Preços em pence. a = alérgenos (ver pedido/textos.js). al: true = tem álcool.
const LOJA_P = {
  id: 'exemplo', nome: 'Harbour & Co', morada: '1 Example Quay, Weymouth',  marca: { cor: '#1d7985', destaque: '#e2f3f0', modelo: 'claro', trans: true }, barra: '#eef4f3',
  cidade: 'Weymouth', entrega: 200, whats: '', // com número, o pedido vai para o WhatsApp da loja; vazio = teste
  cardapio: [
    ['Kebabs', [
      { id: 'k1', n: 'Lamb kebab', d: 'Salad, warm bread, one sauce', p: { Small: 650, Large: 900 }, a: 'gluten milk' },
      { id: 'k2', n: 'Chicken kebab', d: 'Salad, warm bread, one sauce', p: { Small: 650, Large: 900 }, a: 'gluten milk' },
      { id: 'k3', n: 'Falafel wrap', d: 'Hummus, pickles, salad', p: 700, a: 'gluten sesame' }]],
    ['Pizza', [
      { id: 'p1', n: 'Margherita', d: 'Tomato, mozzarella, basil', p: { '10"': 800, '12"': 1050 }, a: 'gluten milk' },
      { id: 'p2', n: 'Pepperoni', d: 'Tomato, mozzarella, pepperoni', p: { '10"': 900, '12"': 1150 }, a: 'gluten milk sulphites' }]],
    ['Sides', [
      { id: 's1', n: 'Chips', d: 'Freshly fried', p: 300, a: '' },
      { id: 's2', n: 'Halloumi fries', d: 'With sweet chilli', p: 550, a: 'gluten milk' }]],
    ['Drinks', [
      { id: 'd1', n: 'Cola', d: '330 ml can', p: 150, a: '' },
      { id: 'd2', n: 'Water', d: '500 ml', p: 120, a: '' }]]
  ]
};
if (typeof module !== 'undefined') module.exports = LOJA_P;
