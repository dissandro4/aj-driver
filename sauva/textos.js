// Uma linha por frase, na ordem de CHAVES. Frase nova entra nas doze de uma vez: testes/linguas.test.js trava se faltar.
const CHAVES = 'h1 sub nome add troca dica ia priv vidro noite claro cheio busca achei cartao bom ruim zoom arrasta passosH p1 d1 p2 d2 p3 d3 p4 d4 p5 d5 custoH pedidos medio com ano ds nota precoH comecar comecarP vez vezP h_1 h_2 h_3 h_4 depoisH n1 n2 n3 q1 a1 q2 a2 q3 a3 fimH ordem ganho entregue salvar feitas caixa fechar linha seda pedra doce f1 f6 galH acab ac1 ac2 ac3 precoP m1 m2 tocar parar ant prox s0 s3 dentroH dentroP corT c1 c2 c3 c4 pal tr0 tr1 lema foH foV foF fo1 fd1 fo2 fd2 fo3 fd3 fo4 fd4 fo5 fd5 gaH gaP pfT pfP suT suP frN rk1 rk2 rk3 abre'.split(' ');
const LINGUAS = {
en: ['English', `A delivery app that looks like your shop
Add your logo and the app takes your colours.
Shop name
Add your logo
Change logo
Just the logo, close up. Not the whole card.
An AI finds your logo in the picture.
Your logo stays on this device.
Glass
Night
Light
Bold
Looking for your logo…
Found your logo. Adjust it if you like.
This looks like a card. Zoom in on the logo.
Looks good. Adjust it if you like.
This picture did not work. Try another one.
Zoom
Drag to centre
One photo takes the order to the door
Photo of the label
Point the camera. No typing.
Check the address
Address, phone and amount are already there.
Drive
One tap opens Google Maps or Waze.
Photo at the door
It proves the delivery, then deletes itself.
End of the shift
Pay and shop cash are already added up.
What commission takes in a year
Orders a week
Average order
Platform commission
Commission in a year
Sauva, first year
14% is the rate widely quoted for Just Eat when the shop delivers, before VAT. Sauva does not bring new customers.
Fixed price. No percentage.
Online
You send the logo. We build the app.
At your shop
Someone visits, sets it up and teaches your team.
The label photo becomes an address
Maps or Waze in one tap
Hours, orders and cash added up
Colours taken from your logo
Comes next
Owner's screen with every driver
Shop website to take orders
Card payment
Do I need to be good with computers?
No. Send your logo and pick a style. Your driver opens a link and adds the app to the phone.
Do I have to leave Just Eat or Uber Eats?
No. The app reads their labels too, so you can use both.
What happens to customer details?
They are deleted when the driver ends the shift. Only hours and amounts remain.
See your shop on the phone
Order 12, collect £14.50
Your pay
Delivered
Save
7 orders delivered
Give to the shop
End shift
Fine
Silk
Stone
Round
The shop prints the label
Finds the shortest route
Eight styles, all in your colours
Logo finish
Original
Clean
One colour
First year included. Then £99 a year.
Animated
Simple
Play
Pause
Previous
Next
It goes on the bag, as always.
Several orders at once? The app puts them in order.
What is inside the app
Keep scrolling and watch it open.
Site colour
Deep teal
Sage
Oat
Pearl
Colours
Solid
Translucent
Makes light work.
Simple outside. Clever inside.
Show robots
Hide robots
It reads
AI turns one photo into address, phone and amount.
It finds the way
Several doors become one short round.
It adds up
Hours, pay and shop cash, always right there.
It paints
Your logo becomes the whole look.
It speaks
The driver taps a phrase. The customer gets it in their language.
Your kitchen. Your driver. Keep what you earn.
Platforms charge a percentage of the whole sale, not of the profit. Sauva has one fixed price and never takes a share of what you sell.
On a platform
Good for new customers to find you. You pay a share of every order.
With your own app
For customers who already know you and call you. Your name, a fixed price, no share.
In French, “sauva” means “saved”.
Real AI, on the phone
Exact sums, no guessing
Ready-made phrases
Open the pilot app`],
pt: ['Português', `O app de entregas com a cara da sua loja
Ponha a sua logo e o app pega as suas cores.
Nome da loja
Pôr a minha logo
Trocar a logo
Só a logo, de perto. Não o cartão inteiro.
Uma IA acha a sua logo na imagem.
A sua logo fica neste aparelho.
Vidro
Noite
Claro
Cheio
Procurando a sua logo…
Achei a sua logo. Ajuste se quiser.
Parece um cartão. Aproxime a logo.
Ficou bom. Ajuste se quiser.
Esta imagem não funcionou. Tente outra.
Aproximar
Arraste para centrar
Uma foto leva o pedido até a porta
Foto da etiqueta
É só apontar a câmera. Sem digitar.
Conferir o endereço
Endereço, telefone e valor já estão lá.
Dirigir
Um toque abre o Google Maps ou o Waze.
Foto na porta
Prova a entrega e depois se apaga.
Fim do turno
O ganho e o dinheiro da loja já somados.
Quanto a comissão leva em um ano
Pedidos por semana
Valor médio
Comissão da plataforma
Comissão em um ano
Sauva, primeiro ano
14% é o valor mais citado para o Just Eat quando a loja entrega, sem VAT. A Sauva não traz clientes novos.
Preço fixo. Sem percentagem.
Pela internet
Você manda a logo. Nós montamos o app.
Na sua loja
Alguém vai aí, instala e ensina a equipe.
A foto da etiqueta vira endereço
Maps ou Waze com um toque
Horas, pedidos e dinheiro somados
Cores tiradas da sua logo
Vem a seguir
Tela do dono com todos os drivers
Site da loja para receber pedidos
Pagamento por cartão
Preciso entender de computador?
Não. Mande a logo e escolha um modelo. O driver abre um link e põe o app no telefone.
Tenho de sair do Just Eat ou do Uber Eats?
Não. O app também lê as etiquetas deles, então você pode usar os dois.
O que acontece com os dados dos clientes?
São apagados quando o driver fecha o turno. Ficam só as horas e os valores.
Veja a sua loja no telefone
Ordem 12, receber £14.50
Seu ganho
Entregue
Salvar
7 ordens entregues
Entregar à loja
Fechar turno
Fino
Seda
Pedra
Redondo
A loja imprime a etiqueta
Acha a rota mais curta
Oito modelos, todos nas suas cores
Acabamento da logo
Original
Limpa
Uma cor
Primeiro ano incluído. Depois, £99 por ano.
Animado
Simples
Tocar
Pausar
Voltar
Avançar
Ela vai na sacola, como sempre.
Vários pedidos de uma vez? O app põe em ordem.
O que tem dentro do app
Continue a rolar e veja abrir.
Cor do site
Petróleo
Sálvia
Aveia
Pérola
Cores
Sólido
Translúcido
O app carrega o peso.
Simples por fora. Inteligente por dentro.
Mostrar robôs
Esconder robôs
Ela lê
A IA transforma uma foto em endereço, telefone e valor.
Ela acha o caminho
Várias portas viram uma volta curta.
Ela soma
Horas, ganho e dinheiro da loja, sempre à mão.
Ela pinta
A sua logo vira o visual inteiro.
Ela fala
O driver toca numa frase. O cliente recebe na língua dele.
Sua cozinha. Seu entregador. Fique com o que é seu.
As plataformas cobram uma porcentagem da venda inteira, não do lucro. A Sauva tem um preço fixo e nunca leva uma parte do que você vende.
Numa plataforma
Boa para clientes novos encontrarem você. Você paga uma parte de cada pedido.
Com o seu próprio app
Para clientes que já conhecem você e ligam. O seu nome, preço fixo, sem sócio na venda.
Em francês, “sauva” quer dizer “salvou”.
IA de verdade, no telefone
Conta exata, sem chute
Frases prontas
Abrir o app piloto`],
es: ['Español', `La app de reparto con la imagen de tu tienda
Añade tu logo y la app toma tus colores.
Nombre de la tienda
Añadir mi logo
Cambiar logo
Solo el logo, de cerca. No la tarjeta entera.
Una IA encuentra tu logo en la imagen.
Tu logo se queda en este dispositivo.
Cristal
Noche
Claro
Intenso
Buscando tu logo…
Encontré tu logo. Ajústalo si quieres.
Parece una tarjeta. Acerca el logo.
Quedó bien. Ajústalo si quieres.
Esta imagen no funcionó. Prueba con otra.
Acercar
Arrastra para centrar
Una foto lleva el pedido hasta la puerta
Foto de la etiqueta
Apunta la cámara. Sin escribir.
Revisar la dirección
Dirección, teléfono e importe ya están ahí.
Conducir
Un toque abre Google Maps o Waze.
Foto en la puerta
Prueba la entrega y luego se borra.
Fin del turno
La paga y el dinero de la tienda, ya sumados.
Lo que se lleva la comisión en un año
Pedidos por semana
Pedido medio
Comisión de la plataforma
Comisión en un año
Sauva, primer año
El 14% es la tarifa más citada de Just Eat cuando reparte la tienda, sin VAT. Sauva no trae clientes nuevos.
Precio fijo. Sin porcentajes.
Por internet
Tú envías el logo. Nosotros montamos la app.
En tu tienda
Alguien va, la instala y enseña a tu equipo.
La foto de la etiqueta se vuelve dirección
Maps o Waze con un toque
Horas, pedidos y dinero sumados
Colores tomados de tu logo
Lo que viene
Pantalla del dueño con sus repartidores
Web de la tienda para recibir pedidos
Pago con tarjeta
¿Tengo que saber de ordenadores?
No. Envía tu logo y elige un estilo. El repartidor abre un enlace y añade la app al teléfono.
¿Tengo que dejar Just Eat o Uber Eats?
No. La app también lee sus etiquetas, así que puedes usar ambos.
¿Qué pasa con los datos de los clientes?
Se borran cuando el repartidor cierra el turno. Solo quedan las horas y los importes.
Mira tu tienda en el teléfono
Pedido 12, cobrar £14.50
Tu paga
Entregado
Guardar
7 pedidos entregados
Entregar a la tienda
Cerrar turno
Fino
Seda
Piedra
Redondo
La tienda imprime la etiqueta
Busca la ruta más corta
Ocho estilos, todos con tus colores
Acabado del logo
Original
Limpio
Un color
Primer año incluido. Después, £99 al año.
Animado
Sencillo
Reproducir
Pausar
Anterior
Siguiente
Va en la bolsa, como siempre.
¿Varios pedidos a la vez? La app los pone en orden.
Qué hay dentro de la app
Sigue bajando y mira cómo se abre.
Color del sitio
Petróleo
Salvia
Avena
Perla
Colores
Sólido
Translúcido
La app lleva el peso.
Sencilla por fuera. Inteligente por dentro.
Mostrar robots
Ocultar robots
Lee
La IA convierte una foto en dirección, teléfono e importe.
Encuentra el camino
Varias puertas se vuelven una vuelta corta.
Suma
Horas, paga y dinero de la tienda, siempre a mano.
Pinta
Tu logo se vuelve toda la imagen.
Habla
El repartidor toca una frase. El cliente la recibe en su idioma.
Tu cocina. Tu repartidor. Quédate con lo que ganas.
Las plataformas cobran un porcentaje de toda la venta, no del beneficio. Sauva tiene un precio fijo y nunca se queda con una parte de lo que vendes.
En una plataforma
Buena para que te encuentren clientes nuevos. Pagas una parte de cada pedido.
Con tu propia app
Para clientes que ya te conocen y te llaman. Tu nombre, un precio fijo, sin reparto.
En francés, “sauva” significa “salvó”.
IA de verdad, en el teléfono
Cuentas exactas, sin adivinar
Frases ya preparadas
Abrir la app piloto`],
fr: ['Français', `L'appli de livraison à l'image de votre boutique
Ajoutez votre logo, l'appli reprend vos couleurs.
Nom de la boutique
Ajouter mon logo
Changer le logo
Juste le logo, de près. Pas la carte entière.
Une IA trouve votre logo dans l'image.
Votre logo reste sur cet appareil.
Verre
Nuit
Clair
Intense
Recherche de votre logo…
Logo trouvé. Ajustez-le si besoin.
On dirait une carte. Zoomez sur le logo.
C'est bon. Ajustez-le si besoin.
Cette image n'a pas marché. Essayez-en une autre.
Zoom
Glissez pour centrer
Une photo mène la commande à la porte
Photo de l'étiquette
Visez avec l'appareil. Rien à taper.
Vérifier l'adresse
Adresse, téléphone et montant sont déjà là.
Conduire
Un geste ouvre Google Maps ou Waze.
Photo à la porte
Elle prouve la livraison, puis s'efface.
Fin du service
La paie et la caisse sont déjà calculées.
Ce que la commission prend en un an
Commandes par semaine
Commande moyenne
Commission de la plateforme
Commission sur un an
Sauva, première année
14% est le taux le plus cité pour Just Eat quand la boutique livre, hors VAT. Sauva n’apporte pas de nouveaux clients.
Prix fixe. Aucun pourcentage.
En ligne
Vous envoyez le logo. Nous créons l’app.
Dans votre boutique
Quelqu’un vient, installe l’app et forme l’équipe.
La photo de l'étiquette devient une adresse
Maps ou Waze en un geste
Heures, commandes et caisse calculées
Couleurs tirées de votre logo
À venir
Écran du patron avec tous les livreurs
Site de la boutique pour les commandes
Paiement par carte
Faut-il s'y connaître en informatique ?
Non. Envoyez votre logo et choisissez un style. Le livreur ouvre un lien et ajoute l'appli à son téléphone.
Dois-je quitter Just Eat ou Uber Eats ?
Non. L'appli lit aussi leurs étiquettes, vous pouvez utiliser les deux.
Que deviennent les données des clients ?
Elles sont effacées quand le livreur termine son service. Seuls les heures et les montants restent.
Voyez votre boutique sur le téléphone
Commande 12, encaisser £14.50
Votre paie
Livré
Enregistrer
7 commandes livrées
À remettre à la boutique
Terminer le service
Fin
Soie
Pierre
Rond
La boutique imprime l’étiquette
Trouve le trajet le plus court
Huit styles, tous à vos couleurs
Finition du logo
Original
Épuré
Une couleur
Première année comprise. Ensuite, £99 par an.
Animé
Simple
Lire
Pause
Précédent
Suivant
Elle va sur le sac, comme toujours.
Plusieurs commandes à la fois ? L’app les met en ordre.
Ce qu’il y a dans l’app
Continuez à défiler et regardez-la s’ouvrir.
Couleur du site
Bleu pétrole
Sauge
Avoine
Perle
Couleurs
Opaque
Translucide
L’appli porte le poids.
Simple dehors. Intelligente dedans.
Afficher les robots
Masquer les robots
Elle lit
L’IA transforme une photo en adresse, téléphone et montant.
Elle trouve le chemin
Plusieurs portes deviennent une courte tournée.
Elle compte
Heures, paie et caisse, toujours sous la main.
Elle peint
Votre logo devient tout le style.
Elle parle
Le livreur touche une phrase. Le client la reçoit dans sa langue.
Votre cuisine. Votre livreur. Gardez ce que vous gagnez.
Les plateformes prennent un pourcentage de toute la vente, pas du bénéfice. Sauva a un prix fixe et ne prend jamais une part de vos ventes.
Sur une plateforme
Utile pour que de nouveaux clients vous trouvent. Vous payez une part de chaque commande.
Avec votre propre app
Pour les clients qui vous connaissent déjà et vous appellent. Votre nom, un prix fixe, aucune part.
Comme le verbe sauver : « il sauva ».
Une vraie IA, sur le téléphone
Des calculs exacts, sans deviner
Des phrases toutes prêtes
Ouvrir l’app pilote`],
de: ['Deutsch', `Die Liefer-App im Look Ihres Ladens
Logo hinzufügen, und die App übernimmt Ihre Farben.
Name des Ladens
Mein Logo hinzufügen
Logo ändern
Nur das Logo, ganz nah. Nicht die ganze Karte.
Eine KI findet Ihr Logo im Bild.
Ihr Logo bleibt auf diesem Gerät.
Glas
Nacht
Hell
Kräftig
Ihr Logo wird gesucht…
Logo gefunden. Bei Bedarf anpassen.
Das sieht nach einer Karte aus. Logo heranzoomen.
Sieht gut aus. Bei Bedarf anpassen.
Dieses Bild ging nicht. Bitte ein anderes versuchen.
Zoom
Zum Zentrieren ziehen
Ein Foto bringt die Bestellung zur Tür
Foto vom Etikett
Kamera draufhalten. Kein Tippen.
Adresse prüfen
Adresse, Telefon und Betrag stehen schon da.
Fahren
Ein Tipp öffnet Google Maps oder Waze.
Foto an der Tür
Es belegt die Lieferung und löscht sich dann.
Schichtende
Lohn und Ladenkasse sind schon berechnet.
Was die Provision im Jahr kostet
Bestellungen pro Woche
Durchschnittlicher Bestellwert
Provision der Plattform
Provision im Jahr
Sauva, erstes Jahr
14% ist der meistgenannte Satz für Just Eat, wenn der Laden selbst liefert, ohne VAT. Sauva bringt keine neuen Kunden.
Festpreis. Keine Prozente.
Online
Du schickst das Logo. Wir bauen die App.
In deinem Laden
Jemand kommt, richtet alles ein und schult dein Team.
Aus dem Etikettenfoto wird eine Adresse
Maps oder Waze mit einem Tipp
Stunden, Bestellungen und Kasse berechnet
Farben aus Ihrem Logo
Kommt als Nächstes
Übersicht für Inhaber mit allen Fahrern
Website des Ladens für Bestellungen
Kartenzahlung
Muss ich mich mit Computern auskennen?
Nein. Logo schicken und Stil wählen. Der Fahrer öffnet einen Link und legt die App aufs Telefon.
Muss ich Just Eat oder Uber Eats verlassen?
Nein. Die App liest auch deren Etiketten, Sie können beides nutzen.
Was passiert mit den Kundendaten?
Sie werden gelöscht, wenn der Fahrer die Schicht beendet. Nur Stunden und Beträge bleiben.
Sehen Sie Ihren Laden auf dem Telefon
Bestellung 12, £14.50 kassieren
Ihr Lohn
Geliefert
Speichern
7 Bestellungen geliefert
An den Laden geben
Schicht beenden
Fein
Seide
Stein
Rund
Der Laden druckt das Etikett
Findet den kürzesten Weg
Acht Stile, alle in deinen Farben
Logo-Ausführung
Original
Klar
Einfarbig
Erstes Jahr inklusive. Danach £99 pro Jahr.
Animiert
Einfach
Abspielen
Pause
Zurück
Weiter
Es kommt auf die Tüte, wie immer.
Mehrere Aufträge auf einmal? Die App bringt sie in Reihenfolge.
Was in der App steckt
Scrolle weiter und sieh zu, wie sie sich öffnet.
Farbe der Seite
Petrol
Salbei
Hafer
Perle
Farben
Deckend
Transparent
Die App trägt die Last.
Außen einfach. Innen schlau.
Roboter anzeigen
Roboter ausblenden
Sie liest
KI macht aus einem Foto Adresse, Telefon und Betrag.
Sie findet den Weg
Mehrere Türen werden zu einer kurzen Runde.
Sie rechnet
Stunden, Lohn und Ladenkasse, immer griffbereit.
Sie malt
Ihr Logo wird zum ganzen Look.
Sie spricht
Der Fahrer tippt auf einen Satz. Der Kunde erhält ihn in seiner Sprache.
Ihre Küche. Ihr Fahrer. Behalten Sie, was Sie verdienen.
Plattformen nehmen einen Prozentsatz vom ganzen Umsatz, nicht vom Gewinn. Sauva hat einen festen Preis und nimmt nie einen Anteil an Ihren Verkäufen.
Auf einer Plattform
Gut, damit neue Kunden Sie finden. Sie zahlen einen Anteil jeder Bestellung.
Mit Ihrer eigenen App
Für Kunden, die Sie schon kennen und anrufen. Ihr Name, ein fester Preis, kein Anteil.
Auf Französisch heißt „sauva“ „rettete“.
Echte KI, auf dem Handy
Genau gerechnet, nicht geraten
Fertige Sätze
Pilot-App öffnen`],
it: ['Italiano', `L'app di consegne con il volto del tuo negozio
Aggiungi il logo e l'app prende i tuoi colori.
Nome del negozio
Aggiungi il mio logo
Cambia logo
Solo il logo, da vicino. Non tutto il biglietto.
Un'IA trova il tuo logo nell'immagine.
Il tuo logo resta su questo dispositivo.
Vetro
Notte
Chiaro
Deciso
Cerco il tuo logo…
Logo trovato. Regolalo se vuoi.
Sembra un biglietto. Ingrandisci il logo.
Va bene così. Regolalo se vuoi.
Questa immagine non ha funzionato. Provane un'altra.
Zoom
Trascina per centrare
Una foto porta l'ordine alla porta
Foto dell'etichetta
Inquadra e basta. Niente da scrivere.
Controlla l'indirizzo
Indirizzo, telefono e importo sono già lì.
Guida
Un tocco apre Google Maps o Waze.
Foto alla porta
Prova la consegna, poi si cancella.
Fine turno
Paga e incasso sono già sommati.
Quanto prende la commissione in un anno
Ordini a settimana
Ordine medio
Commissione della piattaforma
Commissione in un anno
Sauva, primo anno
Il 14% è la tariffa più citata per Just Eat quando consegna il negozio, senza VAT. Sauva non porta nuovi clienti.
Prezzo fisso. Nessuna percentuale.
Online
Tu mandi il logo. Noi creiamo l’app.
Nel tuo negozio
Qualcuno viene, installa tutto e forma il personale.
La foto dell'etichetta diventa indirizzo
Maps o Waze con un tocco
Ore, ordini e incasso sommati
Colori presi dal tuo logo
In arrivo
Schermata del titolare con tutti i corrieri
Sito del negozio per ricevere ordini
Pagamento con carta
Devo essere pratico di computer?
No. Manda il logo e scegli uno stile. Il corriere apre un link e aggiunge l'app al telefono.
Devo lasciare Just Eat o Uber Eats?
No. L'app legge anche le loro etichette, puoi usare entrambi.
Che fine fanno i dati dei clienti?
Si cancellano quando il corriere chiude il turno. Restano solo ore e importi.
Guarda il tuo negozio sul telefono
Ordine 12, incassa £14.50
La tua paga
Consegnato
Salva
7 ordini consegnati
Da dare al negozio
Chiudi turno
Sottile
Seta
Pietra
Tondo
Il negozio stampa l’etichetta
Trova il percorso più breve
Otto stili, tutti con i tuoi colori
Finitura del logo
Originale
Pulito
Un colore
Primo anno incluso. Poi £99 all’anno.
Animato
Semplice
Riproduci
Pausa
Indietro
Avanti
Va sul sacchetto, come sempre.
Più ordini insieme? L’app li mette in ordine.
Cosa c’è dentro l’app
Continua a scorrere e guardala aprirsi.
Colore del sito
Petrolio
Salvia
Avena
Perla
Colori
Pieno
Traslucido
L’app porta il peso.
Semplice fuori. Intelligente dentro.
Mostra i robot
Nascondi i robot
Legge
L’IA trasforma una foto in indirizzo, telefono e importo.
Trova la strada
Più porte diventano un giro breve.
Fa i conti
Ore, paga e incasso del negozio, sempre a portata di mano.
Dipinge
Il tuo logo diventa tutto lo stile.
Parla
Il driver tocca una frase. Il cliente la riceve nella sua lingua.
La tua cucina. Il tuo fattorino. Tieni ciò che guadagni.
Le piattaforme prendono una percentuale su tutta la vendita, non sul guadagno. Sauva ha un prezzo fisso e non prende mai una parte di ciò che vendi.
Su una piattaforma
Utile per farti trovare da nuovi clienti. Paghi una parte di ogni ordine.
Con la tua app
Per i clienti che già ti conoscono e ti chiamano. Il tuo nome, un prezzo fisso, nessuna quota.
In francese “sauva” significa “salvò”.
Vera IA, sul telefono
Conti esatti, senza indovinare
Frasi già pronte
Apri l’app pilota`],
nl: ['Nederlands', `De bezorgapp in de stijl van uw winkel
Voeg uw logo toe en de app neemt uw kleuren over.
Naam van de winkel
Mijn logo toevoegen
Logo wijzigen
Alleen het logo, van dichtbij. Niet het hele kaartje.
Een AI vindt uw logo in de foto.
Uw logo blijft op dit apparaat.
Glas
Nacht
Licht
Krachtig
Uw logo wordt gezocht…
Logo gevonden. Pas het aan als u wilt.
Dit lijkt een kaartje. Zoom in op het logo.
Ziet er goed uit. Pas het aan als u wilt.
Deze foto werkte niet. Probeer een andere.
Zoom
Sleep om te centreren
Eén foto brengt de bestelling naar de deur
Foto van het label
Richt de camera. Niets typen.
Adres controleren
Adres, telefoon en bedrag staan er al.
Rijden
Eén tik opent Google Maps of Waze.
Foto bij de deur
Bewijst de bezorging en wist zichzelf daarna.
Einde van de dienst
Loon en kasgeld zijn al opgeteld.
Wat commissie in een jaar kost
Bestellingen per week
Gemiddelde bestelling
Commissie van het platform
Commissie in een jaar
Sauva, eerste jaar
14% is het meest genoemde tarief voor Just Eat als de winkel zelf bezorgt, zonder VAT. Sauva brengt geen nieuwe klanten.
Vaste prijs. Geen percentage.
Online
Jij stuurt het logo. Wij maken de app.
In je winkel
Iemand komt langs, stelt alles in en leert het je team.
De labelfoto wordt een adres
Maps of Waze met één tik
Uren, bestellingen en kas opgeteld
Kleuren uit uw logo
Komt hierna
Scherm voor de eigenaar met alle bezorgers
Winkelwebsite voor bestellingen
Betalen met kaart
Moet ik handig zijn met computers?
Nee. Stuur uw logo en kies een stijl. De bezorger opent een link en zet de app op de telefoon.
Moet ik weg bij Just Eat of Uber Eats?
Nee. De app leest ook hun labels, dus u kunt beide gebruiken.
Wat gebeurt er met klantgegevens?
Ze worden gewist als de bezorger de dienst afsluit. Alleen uren en bedragen blijven.
Bekijk uw winkel op de telefoon
Bestelling 12, £14.50 innen
Uw loon
Bezorgd
Opslaan
7 bestellingen bezorgd
Aan de winkel geven
Dienst afsluiten
Fijn
Zijde
Steen
Rond
De winkel print het label
Vindt de kortste route
Acht stijlen, allemaal in jouw kleuren
Logo-afwerking
Origineel
Schoon
Eén kleur
Eerste jaar inbegrepen. Daarna £99 per jaar.
Geanimeerd
Eenvoudig
Afspelen
Pauze
Vorige
Volgende
Het gaat op de tas, zoals altijd.
Meerdere bestellingen tegelijk? De app zet ze op volgorde.
Wat er in de app zit
Scroll verder en zie hem opengaan.
Kleur van de site
Petrol
Salie
Haver
Parel
Kleuren
Dekkend
Doorschijnend
De app draagt de last.
Eenvoudig van buiten. Slim van binnen.
Robots tonen
Robots verbergen
Ze leest
AI maakt van één foto adres, telefoon en bedrag.
Ze vindt de weg
Meerdere deuren worden één korte ronde.
Ze telt op
Uren, loon en winkelgeld, altijd bij de hand.
Ze schildert
Uw logo wordt de hele stijl.
Ze spreekt
De bezorger tikt op een zin. De klant krijgt die in zijn eigen taal.
Jouw keuken. Jouw bezorger. Houd wat je verdient.
Platforms rekenen een percentage van de hele verkoop, niet van de winst. Sauva heeft één vaste prijs en neemt nooit een deel van je verkoop.
Op een platform
Goed om door nieuwe klanten gevonden te worden. Je betaalt een deel van elke bestelling.
Met je eigen app
Voor klanten die je al kennen en bellen. Jouw naam, een vaste prijs, geen aandeel.
In het Frans betekent “sauva” “redde”.
Echte AI, op de telefoon
Exact gerekend, niet gegokt
Kant-en-klare zinnen
Open de pilot-app`],
pl: ['Polski', `Aplikacja do dostaw w stylu Twojego sklepu
Dodaj logo, a aplikacja przejmie Twoje kolory.
Nazwa sklepu
Dodaj moje logo
Zmień logo
Samo logo, z bliska. Nie cała wizytówka.
AI znajdzie Twoje logo na zdjęciu.
Twoje logo zostaje na tym urządzeniu.
Szkło
Noc
Jasny
Mocny
Szukam Twojego logo…
Logo znalezione. Popraw, jeśli chcesz.
To wygląda na wizytówkę. Przybliż logo.
Wygląda dobrze. Popraw, jeśli chcesz.
To zdjęcie nie zadziałało. Spróbuj innego.
Przybliż
Przeciągnij, aby wyśrodkować
Jedno zdjęcie prowadzi zamówienie do drzwi
Zdjęcie etykiety
Skieruj aparat. Bez pisania.
Sprawdź adres
Adres, telefon i kwota już tam są.
Jazda
Jedno dotknięcie otwiera Google Maps lub Waze.
Zdjęcie przy drzwiach
Potwierdza dostawę, a potem samo się usuwa.
Koniec zmiany
Zarobek i gotówka sklepu już policzone.
Ile prowizja zabiera w rok
Zamówienia tygodniowo
Średnie zamówienie
Prowizja platformy
Prowizja w rok
Sauva, pierwszy rok
14% to najczęściej podawana stawka Just Eat, gdy dowozi sklep, bez VAT. Sauva nie przyprowadza nowych klientów.
Stała cena. Bez procentów.
Przez internet
Wysyłasz logo. My tworzymy aplikację.
W Twoim sklepie
Ktoś przyjeżdża, ustawia wszystko i uczy zespół.
Zdjęcie etykiety zamienia się w adres
Maps lub Waze jednym dotknięciem
Godziny, zamówienia i gotówka policzone
Kolory z Twojego logo
Następne w planie
Ekran właściciela ze wszystkimi kierowcami
Strona sklepu do przyjmowania zamówień
Płatność kartą
Czy muszę znać się na komputerach?
Nie. Wyślij logo i wybierz styl. Kierowca otwiera link i dodaje aplikację do telefonu.
Czy muszę zrezygnować z Just Eat lub Uber Eats?
Nie. Aplikacja czyta też ich etykiety, więc możesz używać obu.
Co się dzieje z danymi klientów?
Są usuwane, gdy kierowca kończy zmianę. Zostają tylko godziny i kwoty.
Zobacz swój sklep w telefonie
Zamówienie 12, pobierz £14.50
Twój zarobek
Dostarczone
Zapisz
Dostarczone zamówienia: 7
Do oddania sklepowi
Zakończ zmianę
Cienki
Jedwab
Kamień
Okrągły
Sklep drukuje etykietę
Znajduje najkrótszą trasę
Osiem stylów, wszystkie w twoich kolorach
Wykończenie logo
Oryginał
Czyste
Jeden kolor
Pierwszy rok w cenie. Potem £99 rocznie.
Animacja
Prosto
Odtwórz
Pauza
Wstecz
Dalej
Trafia na torbę, jak zawsze.
Kilka zamówień naraz? Aplikacja ustawi je w kolejności.
Co jest w środku aplikacji
Przewijaj dalej i patrz, jak się otwiera.
Kolor strony
Morski
Szałwia
Owies
Perła
Kolory
Pełny
Półprzezroczysty
Aplikacja dźwiga ciężar.
Prosta z zewnątrz. Mądra w środku.
Pokaż roboty
Ukryj roboty
Czyta
AI zamienia jedno zdjęcie w adres, telefon i kwotę.
Znajduje drogę
Kilka drzwi staje się jedną krótką trasą.
Liczy
Godziny, zarobek i gotówka sklepu zawsze pod ręką.
Maluje
Twoje logo staje się całym wyglądem.
Mówi
Kierowca dotyka zdania. Klient dostaje je w swoim języku.
Twoja kuchnia. Twój kierowca. Zatrzymaj to, co zarabiasz.
Platformy pobierają procent od całej sprzedaży, a nie od zysku. Sauva ma jedną stałą cenę i nigdy nie bierze części Twojej sprzedaży.
Na platformie
Dobra, by znaleźli Cię nowi klienci. Płacisz część każdego zamówienia.
Z własną aplikacją
Dla klientów, którzy już Cię znają i dzwonią. Twoja nazwa, stała cena, bez udziału.
Po francusku „sauva” znaczy „uratował”.
Prawdziwa AI, w telefonie
Dokładne obliczenia, bez zgadywania
Gotowe zdania
Otwórz aplikację pilotażową`],
ro: ['Română', `Aplicația de livrări cu imaginea magazinului tău
Adaugă logoul, iar aplicația îți preia culorile.
Numele magazinului
Adaugă logoul meu
Schimbă logoul
Doar logoul, de aproape. Nu tot cardul.
Un AI îți găsește logoul în imagine.
Logoul tău rămâne pe acest dispozitiv.
Sticlă
Noapte
Deschis
Intens
Îți caut logoul…
Am găsit logoul. Ajustează-l dacă vrei.
Pare un card. Apropie logoul.
Arată bine. Ajustează-l dacă vrei.
Imaginea nu a mers. Încearcă alta.
Apropie
Trage pentru a centra
O fotografie duce comanda până la ușă
Fotografia etichetei
Îndreaptă camera. Fără tastat.
Verifică adresa
Adresa, telefonul și suma sunt deja acolo.
Condu
O atingere deschide Google Maps sau Waze.
Fotografie la ușă
Dovedește livrarea, apoi se șterge singură.
Sfârșitul turei
Câștigul și banii magazinului, deja adunați.
Cât ia comisionul într-un an
Comenzi pe săptămână
Comanda medie
Comisionul platformei
Comision într-un an
Sauva, primul an
14% este tariful cel mai des citat pentru Just Eat când livrează magazinul, fără VAT. Sauva nu aduce clienți noi.
Preț fix. Fără procente.
Online
Tu trimiți logo-ul. Noi facem aplicația.
La magazinul tău
Cineva vine, instalează tot și învață echipa.
Fotografia etichetei devine adresă
Maps sau Waze dintr-o atingere
Ore, comenzi și bani adunați
Culori luate din logoul tău
Urmează
Ecranul patronului cu toți șoferii
Site-ul magazinului pentru comenzi
Plata cu cardul
Trebuie să mă pricep la calculatoare?
Nu. Trimite logoul și alege un stil. Șoferul deschide un link și adaugă aplicația pe telefon.
Trebuie să renunț la Just Eat sau Uber Eats?
Nu. Aplicația citește și etichetele lor, deci le poți folosi pe ambele.
Ce se întâmplă cu datele clienților?
Se șterg când șoferul încheie tura. Rămân doar orele și sumele.
Vezi magazinul tău pe telefon
Comanda 12, încasează £14.50
Câștigul tău
Livrat
Salvează
7 comenzi livrate
De dat magazinului
Încheie tura
Fin
Mătase
Piatră
Rotund
Magazinul tipărește eticheta
Găsește ruta cea mai scurtă
Opt stiluri, toate în culorile tale
Finisaj logo
Original
Curat
O culoare
Primul an este inclus. Apoi £99 pe an.
Animat
Simplu
Redă
Pauză
Înapoi
Înainte
Merge pe pungă, ca de obicei.
Mai multe comenzi deodată? Aplicația le pune în ordine.
Ce este în aplicație
Derulează mai departe și privește cum se deschide.
Culoarea site-ului
Petrol
Salvie
Ovăz
Perlă
Culori
Opac
Translucid
Aplicația duce greul.
Simplă pe dinafară. Isteață pe dinăuntru.
Arată roboții
Ascunde roboții
Citește
AI transformă o fotografie în adresă, telefon și sumă.
Găsește drumul
Mai multe uși devin un tur scurt.
Adună
Ore, câștig și banii magazinului, mereu la îndemână.
Pictează
Logoul tău devine tot aspectul.
Vorbește
Livratorul atinge o frază. Clientul o primește în limba lui.
Bucătăria ta. Livratorul tău. Păstrează ce câștigi.
Platformele iau un procent din toată vânzarea, nu din profit. Sauva are un preț fix și nu ia niciodată o parte din ce vinzi.
Pe o platformă
Bună ca să te găsească clienți noi. Plătești o parte din fiecare comandă.
Cu aplicația ta
Pentru clienții care te cunosc deja și te sună. Numele tău, preț fix, fără cotă.
În franceză, „sauva” înseamnă „a salvat”.
AI adevărat, pe telefon
Calcule exacte, fără ghicit
Fraze gata pregătite
Deschide aplicația pilot`],
tr: ['Türkçe', `Dükkânınıza benzeyen teslimat uygulaması
Logonuzu ekleyin, uygulama renklerinizi alsın.
Dükkân adı
Logomu ekle
Logoyu değiştir
Sadece logo, yakından. Kartın tamamı değil.
Yapay zekâ görselde logonuzu bulur.
Logonuz bu cihazda kalır.
Cam
Gece
Açık
Canlı
Logonuz aranıyor…
Logonuz bulundu. İsterseniz ayarlayın.
Bu bir karta benziyor. Logoyu yakınlaştırın.
Güzel oldu. İsterseniz ayarlayın.
Bu görsel olmadı. Başka bir tane deneyin.
Yakınlaştır
Ortalamak için sürükleyin
Tek fotoğraf siparişi kapıya götürür
Etiketin fotoğrafı
Kamerayı tutun. Yazmak yok.
Adresi kontrol et
Adres, telefon ve tutar hazır.
Yola çık
Tek dokunuşla Google Maps veya Waze açılır.
Kapıda fotoğraf
Teslimatı kanıtlar, sonra kendini siler.
Vardiya sonu
Kazanç ve dükkânın parası hesaplanmış olur.
Komisyon bir yılda ne kadar alıyor
Haftalık sipariş
Ortalama sipariş
Platform komisyonu
Bir yıllık komisyon
Sauva, ilk yıl
%14, dükkân kendi teslim ettiğinde Just Eat için en çok anılan orandır, VAT hariç. Sauva yeni müşteri getirmez.
Sabit fiyat. Yüzde yok.
İnternetten
Logoyu sen gönder. Uygulamayı biz kurarız.
Dükkânında
Biri gelir, kurar ve ekibine öğretir.
Etiket fotoğrafı adrese dönüşür
Tek dokunuşla Maps veya Waze
Saat, sipariş ve para hesaplanır
Renkler logonuzdan alınır
Sırada
Tüm sürücüleri gösteren patron ekranı
Sipariş almak için dükkân sitesi
Kartla ödeme
Bilgisayardan anlamam gerekir mi?
Hayır. Logonuzu gönderin, bir stil seçin. Sürücü bir bağlantı açar ve uygulamayı telefonuna ekler.
Just Eat veya Uber Eats'ten çıkmam gerekir mi?
Hayır. Uygulama onların etiketlerini de okur, ikisini birlikte kullanabilirsiniz.
Müşteri bilgilerine ne olur?
Sürücü vardiyayı bitirince silinir. Yalnızca saatler ve tutarlar kalır.
Dükkânınızı telefonda görün
Sipariş 12, £14.50 alınacak
Kazancınız
Teslim edildi
Kaydet
7 sipariş teslim edildi
Dükkâna verilecek
Vardiyayı bitir
İnce
İpek
Taş
Yuvarlak
Dükkân etiketi basar
En kısa rotayı bulur
Sekiz stil, hepsi senin renklerinde
Logo görünümü
Orijinal
Sade
Tek renk
İlk yıl dahil. Sonra yılda £99.
Animasyonlu
Sade
Oynat
Duraklat
Geri
İleri
Her zamanki gibi torbaya yapıştırılır.
Aynı anda birkaç sipariş mi? Uygulama sıraya koyar.
Uygulamanın içinde ne var
Kaydırmaya devam et, açılışını izle.
Site rengi
Petrol mavisi
Adaçayı
Yulaf
İnci
Renkler
Opak
Yarı saydam
Yükü uygulama taşır.
Dışı sade. İçi akıllı.
Robotları göster
Robotları gizle
Okur
Yapay zekâ tek fotoğrafı adres, telefon ve tutara çevirir.
Yolu bulur
Birçok kapı tek kısa tura dönüşür.
Toplar
Saatler, kazanç ve dükkân parası hep elinizin altında.
Boyar
Logonuz tüm görünüme dönüşür.
Konuşur
Sürücü bir cümleye dokunur. Müşteri kendi dilinde alır.
Sizin mutfağınız. Sizin kuryeniz. Kazancınız sizde kalsın.
Platformlar kârdan değil, satışın tamamından yüzde alır. Sauva sabit fiyatlıdır ve satışınızdan asla pay almaz.
Bir platformda
Yeni müşterilerin sizi bulması için iyidir. Her siparişten pay ödersiniz.
Kendi uygulamanızla
Sizi zaten tanıyan ve arayan müşteriler için. Sizin adınız, sabit fiyat, pay yok.
Fransızcada “sauva”, “kurtardı” demektir.
Telefonda gerçek yapay zekâ
Tahmin yok, kesin hesap
Hazır cümleler
Pilot uygulamayı aç`],
ar: ['العربية', `تطبيق توصيل يشبه متجرك
أضف شعارك وسيأخذ التطبيق ألوانك.
اسم المتجر
أضف شعاري
تغيير الشعار
الشعار فقط وعن قرب، وليس البطاقة كاملة.
الذكاء الاصطناعي يجد شعارك في الصورة.
شعارك يبقى على هذا الجهاز.
زجاجي
ليلي
فاتح
قوي
جارٍ البحث عن شعارك…
وجدنا شعارك. عدّله إن أردت.
تبدو كبطاقة. قرّب الشعار.
يبدو جيدًا. عدّله إن أردت.
لم تنجح هذه الصورة. جرّب غيرها.
تقريب
اسحب للتوسيط
صورة واحدة توصل الطلب إلى الباب
صورة الملصق
وجّه الكاميرا، دون كتابة.
تأكد من العنوان
العنوان والهاتف والمبلغ جاهزة.
انطلق
لمسة واحدة تفتح خرائط Google أو Waze.
صورة عند الباب
تثبت التسليم ثم تُحذف تلقائيًا.
نهاية المناوبة
الأجر ونقد المتجر محسوبان مسبقًا.
كم تأخذ العمولة في السنة
الطلبات في الأسبوع
متوسط الطلب
عمولة المنصة
العمولة في السنة
Sauva، السنة الأولى
14% هي النسبة الأكثر ذكرًا لـ Just Eat عندما يوصل المتجر بنفسه، قبل VAT. لا يجلب Sauva زبائن جددًا.
سعر ثابت بلا نسبة.
عبر الإنترنت
ترسل الشعار ونحن نبني التطبيق.
في متجرك
يأتي شخص إليك، يجهز كل شيء ويعلّم فريقك.
صورة الملصق تصبح عنوانًا
الخرائط أو Waze بلمسة واحدة
الساعات والطلبات والنقد محسوبة
ألوان مأخوذة من شعارك
قادم لاحقًا
شاشة لصاحب المتجر تعرض كل السائقين
موقع للمتجر لاستقبال الطلبات
الدفع بالبطاقة
هل أحتاج إلى خبرة في الحاسوب؟
لا. أرسل شعارك واختر شكلًا. يفتح السائق رابطًا ويضيف التطبيق إلى هاتفه.
هل عليّ ترك Just Eat أو Uber Eats؟
لا. التطبيق يقرأ ملصقاتهم أيضًا، فيمكنك استخدام الاثنين.
ماذا يحدث لبيانات الزبائن؟
تُحذف عندما ينهي السائق مناوبته. تبقى الساعات والمبالغ فقط.
شاهد متجرك على الهاتف
الطلب 12، تحصيل £14.50
أجرك
تم التسليم
حفظ
تم تسليم 7 طلبات
يُسلَّم للمتجر
إنهاء المناوبة
رفيع
حرير
حجر
مستدير
يطبع المتجر الملصق
يجد أقصر طريق
ثمانية أنماط، كلها بألوانك
شكل الشعار
الأصلي
نقي
لون واحد
السنة الأولى مشمولة. ثم £99 في السنة.
متحرك
بسيط
تشغيل
إيقاف مؤقت
السابق
التالي
يوضع على الكيس كالعادة.
عدة طلبات معًا؟ التطبيق يرتبها.
ماذا يوجد داخل التطبيق
تابع التمرير وشاهده ينفتح.
لون الموقع
أزرق بترولي
مريمية
شوفاني
لؤلؤي
الألوان
معتم
شبه شفاف
التطبيق يحمل العبء.
بسيط من الخارج. ذكي من الداخل.
إظهار الروبوتات
إخفاء الروبوتات
يقرأ
يحوّل الذكاء الاصطناعي صورة واحدة إلى عنوان وهاتف ومبلغ.
يجد الطريق
عدة أبواب تصبح جولة قصيرة واحدة.
يجمع الحساب
الساعات والأجر ونقود المتجر، دائمًا في متناول يدك.
يرسم
شعارك يصبح المظهر كله.
يتكلم
يلمس السائق عبارة، فتصل إلى العميل بلغته.
مطبخك. سائقك. احتفظ بما تكسبه.
تأخذ المنصات نسبة من البيع كله، لا من الربح. لدى Sauva سعر ثابت ولا تأخذ أبدًا حصة مما تبيع.
على منصة
جيدة ليجدك زبائن جدد. تدفع حصة من كل طلب.
مع تطبيقك الخاص
للزبائن الذين يعرفونك ويتصلون بك. اسمك، وسعر ثابت، بلا حصة.
بالفرنسية، كلمة “sauva” تعني “أنقذ”.
ذكاء اصطناعي حقيقي على الهاتف
حساب دقيق بلا تخمين
عبارات جاهزة
افتح التطبيق التجريبي`],
ur: ['اردو', `آپ کی دکان جیسی ڈیلیوری ایپ
اپنا لوگو لگائیں، ایپ آپ کے رنگ لے لے گی۔
دکان کا نام
میرا لوگو لگائیں
لوگو بدلیں
صرف لوگو، قریب سے۔ پورا کارڈ نہیں۔
اے آئی تصویر میں آپ کا لوگو ڈھونڈتی ہے۔
آپ کا لوگو اسی فون پر رہتا ہے۔
شیشہ
رات
روشن
گہرا
آپ کا لوگو ڈھونڈا جا رہا ہے…
لوگو مل گیا۔ چاہیں تو ٹھیک کریں۔
یہ کارڈ لگتا ہے۔ لوگو کو قریب کریں۔
اچھا لگ رہا ہے۔ چاہیں تو ٹھیک کریں۔
یہ تصویر نہیں چلی۔ دوسری آزمائیں۔
قریب کریں
درمیان میں لانے کے لیے کھینچیں
ایک تصویر آرڈر کو دروازے تک لے جاتی ہے
لیبل کی تصویر
کیمرا دکھائیں۔ کچھ لکھنا نہیں۔
پتا دیکھ لیں
پتا، فون اور رقم پہلے سے موجود ہیں۔
گاڑی چلائیں
ایک ٹچ سے Google Maps یا Waze کھلتا ہے۔
دروازے پر تصویر
ڈیلیوری کا ثبوت، پھر خود مٹ جاتی ہے۔
شفٹ کا اختتام
کمائی اور دکان کی رقم کا حساب تیار۔
کمیشن ایک سال میں کتنا لیتا ہے
ہفتے کے آرڈر
اوسط آرڈر
پلیٹ فارم کا کمیشن
ایک سال کا کمیشن
Sauva، پہلا سال
14% وہ شرح ہے جو Just Eat کے لیے سب سے زیادہ بتائی جاتی ہے جب دکان خود ڈیلیور کرے، VAT کے بغیر۔ Sauva نئے گاہک نہیں لاتا۔
مقررہ قیمت۔ کوئی فیصد نہیں۔
آن لائن
آپ لوگو بھیجیں۔ ایپ ہم بناتے ہیں۔
آپ کی دکان پر
کوئی آ کر سب لگاتا ہے اور آپ کی ٹیم کو سکھاتا ہے۔
لیبل کی تصویر پتا بن جاتی ہے
ایک ٹچ میں Maps یا Waze
گھنٹے، آرڈر اور رقم کا حساب
رنگ آپ کے لوگو سے
آگے آ رہا ہے
مالک کی اسکرین، تمام ڈرائیوروں کے ساتھ
آرڈر لینے کے لیے دکان کی ویب سائٹ
کارڈ سے ادائیگی
کیا مجھے کمپیوٹر آنا چاہیے؟
نہیں۔ لوگو بھیجیں اور انداز چنیں۔ ڈرائیور لنک کھول کر ایپ فون میں شامل کر لیتا ہے۔
کیا مجھے Just Eat یا Uber Eats چھوڑنا ہوگا؟
نہیں۔ ایپ ان کے لیبل بھی پڑھتی ہے، آپ دونوں استعمال کر سکتے ہیں۔
گاہکوں کی معلومات کا کیا ہوتا ہے؟
ڈرائیور کے شفٹ ختم کرنے پر مٹ جاتی ہیں۔ صرف گھنٹے اور رقم باقی رہتی ہے۔
اپنی دکان فون پر دیکھیں
آرڈر 12، £14.50 وصول کریں
آپ کی کمائی
پہنچا دیا
محفوظ کریں
7 آرڈر پہنچائے
دکان کو دینا ہے
شفٹ ختم کریں
باریک
ریشم
پتھر
گول
دکان لیبل پرنٹ کرتی ہے
سب سے چھوٹا راستہ ڈھونڈتی ہے
آٹھ انداز، سب آپ کے رنگوں میں
لوگو کی شکل
اصل
صاف
ایک رنگ
پہلا سال شامل ہے۔ پھر £99 سالانہ۔
متحرک
سادہ
چلائیں
روکیں
پیچھے
آگے
ہمیشہ کی طرح تھیلے پر لگتا ہے۔
ایک ساتھ کئی آرڈر؟ ایپ انہیں ترتیب دیتی ہے۔
ایپ کے اندر کیا ہے
اسکرول کرتے رہیں اور اسے کھلتا دیکھیں۔
سائٹ کا رنگ
گہرا فیروزی
سیج
جئی
موتی
رنگ
ٹھوس
نیم شفاف
بوجھ ایپ اٹھاتی ہے۔
باہر سے سادہ۔ اندر سے ذہین۔
روبوٹ دکھائیں
روبوٹ چھپائیں
یہ پڑھتی ہے
اے آئی ایک تصویر سے پتہ، فون اور رقم نکالتی ہے۔
یہ راستہ ڈھونڈتی ہے
کئی دروازے ایک مختصر چکر بن جاتے ہیں۔
یہ حساب جوڑتی ہے
گھنٹے، کمائی اور دکان کی رقم، ہمیشہ سامنے۔
یہ رنگ بھرتی ہے
آپ کا لوگو پوری شکل بن جاتا ہے۔
یہ بولتی ہے
ڈرائیور ایک جملہ چھوتا ہے۔ گاہک کو اپنی زبان میں ملتا ہے۔
آپ کا کچن۔ آپ کا ڈرائیور۔ اپنی کمائی اپنے پاس رکھیں۔
پلیٹ فارم منافع پر نہیں، پوری فروخت پر فیصد لیتے ہیں۔ Sauva کی ایک مقررہ قیمت ہے اور یہ آپ کی فروخت میں سے کبھی حصہ نہیں لیتی۔
پلیٹ فارم پر
نئے گاہکوں تک پہنچنے کے لیے اچھا ہے۔ آپ ہر آرڈر کا حصہ دیتے ہیں۔
اپنی ایپ کے ساتھ
ان گاہکوں کے لیے جو آپ کو جانتے ہیں اور کال کرتے ہیں۔ آپ کا نام، مقررہ قیمت، کوئی حصہ نہیں۔
فرانسیسی میں “sauva” کا مطلب ہے “بچا لیا”۔
فون پر اصلی AI
درست حساب، کوئی اندازہ نہیں
تیار جملے
پائلٹ ایپ کھولیں`]
};
for (const k in LINGUAS) { const l = LINGUAS[k][1].split('\n'); LINGUAS[k] = { nome: LINGUAS[k][0], n: l.length, t: Object.fromEntries(CHAVES.map((c, i) => [c, l[i]])) }; }
if (typeof module !== 'undefined') module.exports = { LINGUAS, CHAVES };
