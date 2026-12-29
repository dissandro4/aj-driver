// Rascunho lido do menu, ainda não confirmado pelo dono. Nunca vai ao ar assim. Loja, pratos e preços inventados.
const RASCUNHO = {
 "id": "demo-lanterna",
 "nome": "Copper Lantern",
 "morada": "4 Madeup Row, Weymouth",
 "cidade": "Weymouth",
 "entrega": 180,
 "marca": {
  "cor": "#b5622d",
  "destaque": "#f4e3cf",
  "modelo": "claro",
  "trans": true
 },
 "barra": "#fbfbf9",
 "logo": "logo.svg",
 "fonte": "menu3.jpg",
 "cardapio": [
  [
   "Grill",
   [
    {
     "id": "i1",
     "n": "Garden Halloumi Wrap",
     "d": "Walnut pesto, red cabbage",
     "p": {
      "Regular": 805,
      "Large": 1039
     },
     "a": null
    },
    {
     "id": "i2",
     "n": "Harbour Falafel Salad",
     "d": "Rice, peanut sauce",
     "p": {
      "Regular": 562,
      "Large": 793
     },
     "a": "crustaceans eggs milk"
    },
    {
     "id": "i3",
     "n": "Charred Halloumi Bowl",
     "d": "Rice, walnut pesto, sesame dressing",
     "p": {
      "Regular": 492,
      "Large": 768
     },
     "a": "mustard nuts"
    },
    {
     "id": "i4",
     "n": "Velvet Chicken Salad",
     "d": "Butter beans, walnut pesto, mustard mayo",
     "p": {
      "Regular": 501,
      "Large": 651
     },
     "a": "eggs"
    },
    {
     "id": "i5",
     "n": "Velvet Chicken Stew",
     "d": "Toasted seeds, walnut pesto, butter beans",
     "p": {
      "Regular": 650,
      "Large": null
     },
     "a": null,
     "duv": 1
    },
    {
     "id": "i6",
     "n": "Smoky Lamb Pie",
     "d": "Walnut pesto, pickled onion",
     "p": {
      "Regular": 520,
      "Large": 750
     },
     "a": null
    },
    {
     "id": "i7",
     "n": "Velvet Prawn Salad",
     "d": "Pickled onion, butter beans, walnut pesto",
     "p": {
      "Regular": 735,
      "Large": 919
     },
     "a": null
    }
   ]
  ],
  [
   "Sides",
   [
    {
     "id": "i8",
     "n": "Fiery Chicken Skewer",
     "d": "Butter beans, mustard mayo",
     "p": 943,
     "a": null
    },
    {
     "id": "i9",
     "n": "Sweet Chicken Pie",
     "d": "Chilli jam, rice",
     "p": 485,
     "a": null,
     "duv": 1
    },
    {
     "id": "i10",
     "n": "Old Town Aubergine Burger",
     "d": "Walnut pesto, peanut sauce, rice",
     "p": 1450,
     "a": null
    },
    {
     "id": "i11",
     "n": "Smoky Falafel Salad",
     "d": "Mint yoghurt, soft egg, peanut sauce",
     "p": 1370,
     "a": null
    },
    {
     "id": "i12",
     "n": "Sweet Chicken Skewer",
     "d": "Chilli jam, rice, sesame dressing",
     "p": 1531,
     "a": null
    },
    {
     "id": "i13",
     "n": "Velvet Mushroom Roll",
     "d": "Pickled onion, red cabbage, peanut sauce",
     "p": 600,
     "a": "celery sesame sulphites"
    }
   ]
  ]
 ]
};
if (typeof module !== 'undefined') module.exports = RASCUNHO;
