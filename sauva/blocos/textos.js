// Site: página de Pedidos (h1 a tb) e página dos dois juntos (em a st). Uma linha por frase; entra nas doze de uma vez.
const CHAVES_S = 'h1 sub cta demo demoP s1 d1 s2 d2 s3 d3 inc i1 i2 i3 i4 i5 nx n1 n2 tb em jh js j1 k1 j2 k2 j3 k3 ca cp lo lp st'.split(' ');
const S_LINGUAS = Object.fromEntries(Object.entries({
en: `Your customer orders straight from your shop
A menu page with your logo and your colours. It opens from a link, with nothing to install.
Try an order
Try both sides
Order as a customer, accept as the shop, change prices as the owner. The shop and dishes are invented, and nothing is sent.
You share a link
On WhatsApp, on Instagram or on a card at the counter.
The customer orders
They choose, see the delivery cost and say if they have an allergy.
You accept
The paper comes out in your language, ready for the kitchen and the driver.
What works today
It stops and warns when a dish has what the customer is allergic to
It checks the postcode and shows the delivery cost before the order
You set the prices and the delivery cost
Cash, card machine or payment link
Twelve languages for the customer
Comes next
Link with the driver app
Card payment on the page
Works on its own. It can also work with Sauva Driver.
Coming soon
The accepted order is already on the driver’s phone
Orders and Driver work apart. Linked, nobody types the same thing twice.
The shop accepts
One tap chooses the driver.
The driver receives
Address, phone, amount and whether it is paid.
The shop follows
It sees when the order left and when it arrived.
Start with one. Add the other when you want.
Each product is complete by itself. The link is a choice, never a condition.
Only what the driver needs
The address travels locked, and we cannot read it. The allergy stays in the kitchen.
The link already works in our tests. It is not in the app yet.`,
pt: `Seu cliente pede direto na sua loja
Uma página com o seu cardápio, a sua logo e as suas cores. Abre por um link, sem instalar nada.
Fazer um pedido de teste
Experimente os dois lados
Peça como cliente, aceite como loja, mude os preços como dono. A loja e os pratos são inventados, e nada é enviado.
Você manda um link
No WhatsApp, no Instagram ou num cartão no balcão.
O cliente pede
Ele escolhe, vê o custo da entrega e diz se tem alergia.
Você aceita
O papel sai na sua língua, pronto para a cozinha e para o driver.
O que já funciona
Para e avisa quando o prato tem algo a que o cliente é alérgico
Confere o código postal e mostra a entrega antes do pedido
Você decide os preços e o custo da entrega
Dinheiro, maquininha ou link de pagamento
Doze línguas para o cliente
Vem depois
Ligação com o app do driver
Pagamento com cartão na página
Funciona sozinho. Também pode trabalhar com o Sauva Driver.
Em breve
O pedido aceito já está no telefone do driver
Pedidos e Driver funcionam separados. Ligados, ninguém digita a mesma coisa duas vezes.
A loja aceita
Um toque escolhe o driver.
O driver recebe
Endereço, telefone, valor e se já está pago.
A loja acompanha
Vê quando o pedido saiu e quando chegou.
Comece com um. Junte o outro quando quiser.
Cada produto é completo sozinho. A ligação é uma escolha, nunca uma condição.
Só o que o driver precisa
O endereço viaja trancado, e nós não conseguimos ler. A alergia fica na cozinha.
A ligação já funciona nos nossos testes. Ainda não está no app.`,
es: `Tu cliente pide directo en tu tienda
Una página con tu menú, tu logo y tus colores. Se abre con un enlace, sin instalar nada.
Hacer un pedido de prueba
Prueba los dos lados
Pide como cliente, acepta como tienda, cambia los precios como dueño. La tienda y los platos son inventados, y no se envía nada.
Compartes un enlace
En WhatsApp, en Instagram o en una tarjeta en el mostrador.
El cliente pide
Elige, ve el costo de la entrega y dice si tiene alergia.
Tú aceptas
El papel sale en tu idioma, listo para la cocina y para el repartidor.
Lo que ya funciona
Se detiene y avisa cuando un plato tiene algo a lo que el cliente es alérgico
Revisa el código postal y muestra la entrega antes del pedido
Tú decides los precios y el costo de la entrega
Efectivo, datáfono o enlace de pago
Doce idiomas para el cliente
Viene después
Conexión con la app del repartidor
Pago con tarjeta en la página
Funciona solo. También puede trabajar con Sauva Driver.
Muy pronto
El pedido aceptado ya está en el teléfono del repartidor
Pedidos y Reparto funcionan por separado. Conectados, nadie escribe lo mismo dos veces.
La tienda acepta
Un toque elige al repartidor.
El repartidor recibe
Dirección, teléfono, importe y si ya está pagado.
La tienda sigue el pedido
Ve cuándo salió y cuándo llegó.
Empieza con uno. Añade el otro cuando quieras.
Cada producto está completo por sí solo. La conexión es una opción, nunca una condición.
Solo lo que el repartidor necesita
La dirección viaja cerrada y no podemos leerla. La alergia se queda en la cocina.
La conexión ya funciona en nuestras pruebas. Todavía no está en la app.`,
fr: `Votre client commande directement chez vous
Une page avec votre menu, votre logo et vos couleurs. Elle s’ouvre avec un lien, sans rien installer.
Essayer une commande
Essayez les deux côtés
Commandez comme client, acceptez comme boutique, changez les prix comme patron. La boutique et les plats sont inventés, et rien n’est envoyé.
Vous partagez un lien
Sur WhatsApp, sur Instagram ou sur une carte au comptoir.
Le client commande
Il choisit, voit le prix de la livraison et signale une allergie.
Vous acceptez
Le ticket sort dans votre langue, prêt pour la cuisine et le livreur.
Ce qui marche aujourd’hui
Elle s’arrête et prévient si un plat contient ce qui donne une allergie au client
Elle vérifie le code postal et montre la livraison avant la commande
Vous fixez les prix et le coût de la livraison
Espèces, terminal de carte ou lien de paiement
Douze langues pour le client
Bientôt
Liaison avec l’app du livreur
Paiement par carte sur la page
Fonctionne seule. Peut aussi travailler avec Sauva Driver.
Bientôt disponible
La commande acceptée est déjà sur le téléphone du livreur
Commandes et Livreur fonctionnent séparément. Reliés, personne n’écrit deux fois la même chose.
La boutique accepte
Un geste choisit le livreur.
Le livreur reçoit
Adresse, téléphone, montant et si c’est payé.
La boutique suit
Elle voit quand la commande est partie et arrivée.
Commencez par l’un. Ajoutez l’autre quand vous voulez.
Chaque produit est complet à lui seul. La liaison est un choix, jamais une condition.
Seulement ce dont le livreur a besoin
L’adresse voyage verrouillée et nous ne pouvons pas la lire. L’allergie reste en cuisine.
La liaison marche déjà dans nos essais. Elle n’est pas encore dans l’app.`,
de: `Ihr Kunde bestellt direkt bei Ihnen
Eine Seite mit Ihrer Karte, Ihrem Logo und Ihren Farben. Sie öffnet sich über einen Link, ohne Installation.
Bestellung testen
Testen Sie beide Seiten
Bestellen Sie als Kunde, nehmen Sie als Laden an, ändern Sie Preise als Inhaber. Laden und Gerichte sind erfunden, und nichts wird gesendet.
Sie teilen einen Link
Auf WhatsApp, auf Instagram oder auf einer Karte an der Theke.
Der Kunde bestellt
Er wählt, sieht die Lieferkosten und nennt Allergien.
Sie nehmen an
Der Zettel kommt in Ihrer Sprache, fertig für Küche und Fahrer.
Was heute funktioniert
Sie stoppt und warnt, wenn ein Gericht etwas enthält, wogegen der Kunde allergisch ist
Sie prüft die Postleitzahl und zeigt die Lieferkosten vor der Bestellung
Sie bestimmen Preise und Lieferkosten
Bar, Kartengerät oder Zahlungslink
Zwölf Sprachen für den Kunden
Kommt als Nächstes
Verbindung mit der Fahrer-App
Kartenzahlung auf der Seite
Funktioniert allein. Kann auch mit Sauva Driver arbeiten.
Demnächst
Die angenommene Bestellung ist schon auf dem Telefon des Fahrers
Bestellen und Fahrer laufen getrennt. Verbunden tippt niemand etwas zweimal.
Der Laden nimmt an
Ein Tipp wählt den Fahrer.
Der Fahrer bekommt
Adresse, Telefon, Betrag und ob bezahlt ist.
Der Laden sieht mit
Er sieht, wann die Bestellung losging und ankam.
Beginnen Sie mit einem. Nehmen Sie das andere dazu, wann Sie möchten.
Jedes Produkt ist für sich vollständig. Die Verbindung ist eine Wahl, nie eine Bedingung.
Nur was der Fahrer braucht
Die Adresse reist verschlossen, und wir können sie nicht lesen. Die Allergie bleibt in der Küche.
Die Verbindung funktioniert schon in unseren Tests. In der App ist sie noch nicht.`,
it: `Il tuo cliente ordina direttamente da te
Una pagina con il tuo menu, il tuo logo e i tuoi colori. Si apre da un link, senza installare nulla.
Prova un ordine
Prova i due lati
Ordina come cliente, accetta come negozio, cambia i prezzi come titolare. Il negozio e i piatti sono inventati, e non viene inviato nulla.
Condividi un link
Su WhatsApp, su Instagram o su un cartoncino al banco.
Il cliente ordina
Sceglie, vede il costo della consegna e dice se ha un’allergia.
Tu accetti
Il foglio esce nella tua lingua, pronto per la cucina e per il driver.
Cosa funziona oggi
Si ferma e avvisa quando un piatto ha qualcosa a cui il cliente è allergico
Controlla il codice postale e mostra la consegna prima dell’ordine
Decidi tu i prezzi e il costo della consegna
Contanti, POS o link di pagamento
Dodici lingue per il cliente
In arrivo
Collegamento con l’app del driver
Pagamento con carta nella pagina
Funziona da solo. Può lavorare anche con Sauva Driver.
Presto
L’ordine accettato è già sul telefono del driver
Ordini e Driver funzionano separati. Collegati, nessuno scrive due volte la stessa cosa.
Il negozio accetta
Un tocco sceglie il driver.
Il driver riceve
Indirizzo, telefono, importo e se è già pagato.
Il negozio segue
Vede quando l’ordine è partito e quando è arrivato.
Comincia con uno. Aggiungi l’altro quando vuoi.
Ogni prodotto è completo da solo. Il collegamento è una scelta, mai una condizione.
Solo ciò che serve al driver
L’indirizzo viaggia chiuso e noi non possiamo leggerlo. L’allergia resta in cucina.
Il collegamento funziona già nelle nostre prove. Non è ancora nell’app.`,
nl: `Je klant bestelt rechtstreeks bij jou
Een pagina met jouw menu, jouw logo en jouw kleuren. Opent met een link, zonder iets te installeren.
Probeer een bestelling
Probeer beide kanten
Bestel als klant, neem aan als winkel, wijzig prijzen als eigenaar. De winkel en gerechten zijn verzonnen en er wordt niets verstuurd.
Je deelt een link
Op WhatsApp, op Instagram of op een kaartje op de toonbank.
De klant bestelt
Die kiest, ziet de bezorgkosten en meldt een allergie.
Jij neemt aan
Het papier komt in jouw taal, klaar voor de keuken en de bezorger.
Wat nu werkt
Stopt en waarschuwt als een gerecht iets bevat waar de klant allergisch voor is
Controleert de postcode en toont de bezorgkosten vóór de bestelling
Jij bepaalt de prijzen en de bezorgkosten
Contant, pinapparaat of betaallink
Twaalf talen voor de klant
Komt hierna
Koppeling met de bezorgapp
Betalen met kaart op de pagina
Werkt op zichzelf. Kan ook samenwerken met Sauva Driver.
Binnenkort
De aangenomen bestelling staat al op de telefoon van de bezorger
Bestellen en Bezorger werken los. Gekoppeld typt niemand iets twee keer.
De winkel neemt aan
Eén tik kiest de bezorger.
De bezorger ontvangt
Adres, telefoon, bedrag en of het betaald is.
De winkel volgt
Die ziet wanneer de bestelling vertrok en aankwam.
Begin met één. Voeg de andere toe wanneer je wilt.
Elk product is op zichzelf compleet. De koppeling is een keuze, nooit een voorwaarde.
Alleen wat de bezorger nodig heeft
Het adres reist op slot en wij kunnen het niet lezen. De allergie blijft in de keuken.
De koppeling werkt al in onze tests. Ze zit nog niet in de app.`,
pl: `Twój klient zamawia prosto w twoim lokalu
Strona z twoim menu, logo i kolorami. Otwiera się z linku, bez instalowania.
Wypróbuj zamówienie
Wypróbuj obie strony
Zamów jako klient, przyjmij jako lokal, zmień ceny jako właściciel. Lokal i dania są zmyślone i nic nie jest wysyłane.
Udostępniasz link
Na WhatsAppie, na Instagramie albo na karteczce przy ladzie.
Klient zamawia
Wybiera, widzi koszt dostawy i mówi o alergii.
Ty przyjmujesz
Kartka wychodzi w twoim języku, gotowa dla kuchni i kierowcy.
Co działa dziś
Zatrzymuje i ostrzega, gdy danie zawiera coś, na co klient ma alergię
Sprawdza kod pocztowy i pokazuje koszt dostawy przed zamówieniem
Ty ustalasz ceny i koszt dostawy
Gotówka, terminal lub link do płatności
Dwanaście języków dla klienta
Co dalej
Połączenie z aplikacją kierowcy
Płatność kartą na stronie
Działa samodzielnie. Może też pracować z Sauva Driver.
Wkrótce
Przyjęte zamówienie jest już w telefonie kierowcy
Zamówienia i Kierowca działają osobno. Połączone, nikt nie wpisuje niczego dwa razy.
Lokal przyjmuje
Jedno dotknięcie wybiera kierowcę.
Kierowca dostaje
Adres, telefon, kwotę i informację, czy zapłacono.
Lokal śledzi
Widzi, kiedy zamówienie wyjechało i dotarło.
Zacznij od jednego. Dodaj drugie, kiedy chcesz.
Każdy produkt jest kompletny sam w sobie. Połączenie to wybór, nigdy warunek.
Tylko to, czego potrzebuje kierowca
Adres podróżuje zamknięty i nie możemy go odczytać. Alergia zostaje w kuchni.
Połączenie działa już w naszych testach. Nie ma go jeszcze w aplikacji.`,
ro: `Clientul tău comandă direct din magazinul tău
O pagină cu meniul, sigla și culorile tale. Se deschide dintr-un link, fără instalare.
Încearcă o comandă
Încearcă ambele părți
Comandă ca client, acceptă ca magazin, schimbă prețurile ca patron. Magazinul și felurile sunt inventate și nu se trimite nimic.
Trimiți un link
Pe WhatsApp, pe Instagram sau pe un cartonaș la tejghea.
Clientul comandă
Alege, vede costul livrării și spune dacă are alergie.
Tu accepți
Hârtia iese în limba ta, gata pentru bucătărie și șofer.
Ce funcționează azi
Se oprește și avertizează când un fel conține ceva la care clientul este alergic
Verifică codul poștal și arată livrarea înainte de comandă
Tu decizi prețurile și costul livrării
Numerar, aparat de card sau link de plată
Douăsprezece limbi pentru client
Urmează
Legătura cu aplicația șoferului
Plata cu cardul în pagină
Funcționează singură. Poate lucra și cu Sauva Driver.
În curând
Comanda acceptată este deja pe telefonul șoferului
Comenzi și Șofer merg separat. Legate, nimeni nu scrie același lucru de două ori.
Magazinul acceptă
O atingere alege șoferul.
Șoferul primește
Adresa, telefonul, suma și dacă este plătit.
Magazinul urmărește
Vede când a plecat comanda și când a ajuns.
Începe cu unul. Adaugă-l pe celălalt când vrei.
Fiecare produs este complet singur. Legătura este o alegere, niciodată o condiție.
Doar ce îi trebuie șoferului
Adresa călătorește încuiată și noi nu o putem citi. Alergia rămâne în bucătărie.
Legătura merge deja în testele noastre. Nu este încă în aplicație.`,
tr: `Müşteriniz doğrudan dükkânınızdan sipariş verir
Menünüz, logonuz ve renklerinizle bir sayfa. Bir bağlantıyla açılır, kurulum yok.
Sipariş deneyin
İki tarafı da deneyin
Müşteri gibi sipariş verin, dükkân gibi kabul edin, sahip gibi fiyat değiştirin. Dükkân ve yemekler uydurmadır, hiçbir şey gönderilmez.
Bir bağlantı paylaşırsınız
WhatsApp’ta, Instagram’da ya da tezgâhtaki bir kartta.
Müşteri sipariş verir
Seçer, teslimat ücretini görür ve alerjisini söyler.
Siz kabul edersiniz
Fiş kendi dilinizde çıkar, mutfak ve kurye için hazırdır.
Bugün çalışanlar
Yemekte müşterinin alerjisi olan bir şey varsa durur ve uyarır
Posta kodunu kontrol eder, ücreti siparişten önce gösterir
Fiyatlara ve teslimat ücretine siz karar verirsiniz
Nakit, kart cihazı veya ödeme bağlantısı
Müşteri için on iki dil
Sırada
Kurye uygulamasıyla bağlantı
Sayfada kartla ödeme
Tek başına çalışır. Sauva Driver ile de çalışabilir.
Yakında
Kabul edilen sipariş zaten kuryenin telefonunda
Sipariş ve Kurye ayrı çalışır. Bağlanınca kimse aynı şeyi iki kez yazmaz.
Dükkân kabul eder
Tek dokunuş kuryeyi seçer.
Kurye alır
Adres, telefon, tutar ve ödenip ödenmediği.
Dükkân izler
Siparişin ne zaman çıktığını ve vardığını görür.
Biriyle başlayın. Diğerini istediğinizde ekleyin.
Her ürün tek başına tamdır. Bağlantı bir seçimdir, asla şart değildir.
Yalnızca kuryeye gereken
Adres kilitli gider, biz okuyamayız. Alerji bilgisi mutfakta kalır.
Bağlantı testlerimizde çalışıyor. Henüz uygulamada değil.`,
ar: `زبونك يطلب مباشرة من متجرك
صفحة بقائمتك وشعارك وألوانك. تُفتح برابط، دون تثبيت أي شيء.
جرّب طلبًا
جرّب الجانبين
اطلب كزبون، واقبل كمتجر، وغيّر الأسعار كمالك. المتجر والأطباق من الخيال، ولا يُرسل أي شيء.
ترسل رابطًا
على واتساب أو إنستغرام أو على بطاقة عند الصندوق.
الزبون يطلب
يختار، ويرى تكلفة التوصيل، ويذكر الحساسية.
أنت تقبل
تخرج الورقة بلغتك، جاهزة للمطبخ والسائق.
ما يعمل اليوم
تتوقف وتنبّه عندما يحتوي الطبق على ما يسبب حساسية للزبون
تتحقق من الرمز البريدي وتعرض تكلفة التوصيل قبل الطلب
أنت تحدد الأسعار وتكلفة التوصيل
نقدًا أو بجهاز البطاقة أو برابط دفع
اثنتا عشرة لغة للزبون
القادم
الربط مع تطبيق السائق
الدفع بالبطاقة في الصفحة
يعمل وحده. ويمكنه العمل أيضًا مع Sauva Driver.
قريبًا
الطلب المقبول موجود بالفعل على هاتف السائق
الطلبات والسائق يعملان منفصلين. وعند الربط لا يكتب أحد الشيء مرتين.
المتجر يقبل
لمسة واحدة تختار السائق.
السائق يستلم
العنوان والهاتف والمبلغ وهل دُفع.
المتجر يتابع
يرى متى خرج الطلب ومتى وصل.
ابدأ بواحد. وأضف الآخر متى شئت.
كل منتج كامل بذاته. الربط اختيار وليس شرطًا.
فقط ما يحتاجه السائق
العنوان ينتقل مقفلًا ولا يمكننا قراءته. ومعلومة الحساسية تبقى في المطبخ.
الربط يعمل في اختباراتنا. وليس في التطبيق بعد.`,
ur: `آپ کا گاہک سیدھا آپ کی دکان سے آرڈر کرے
آپ کے مینو، لوگو اور رنگوں والا صفحہ۔ لنک سے کھلتا ہے، کچھ انسٹال نہیں کرنا۔
آرڈر آزمائیں
دونوں طرف آزمائیں
گاہک بن کر آرڈر دیں، دکان بن کر قبول کریں، مالک بن کر قیمت بدلیں۔ دکان اور کھانے فرضی ہیں، کچھ بھیجا نہیں جاتا۔
آپ لنک بھیجتے ہیں
واٹس ایپ پر، انسٹاگرام پر یا کاؤنٹر کے کارڈ پر۔
گاہک آرڈر دیتا ہے
وہ چنتا ہے، ڈیلیوری کی رقم دیکھتا ہے اور الرجی بتاتا ہے۔
آپ قبول کرتے ہیں
پرچی آپ کی زبان میں نکلتی ہے، کچن اور ڈرائیور کے لیے تیار۔
جو آج کام کرتا ہے
کھانے میں گاہک کی الرجی والی چیز ہو تو رک کر خبردار کرتا ہے
پوسٹ کوڈ چیک کرتا ہے اور آرڈر سے پہلے ڈیلیوری کی رقم دکھاتا ہے
قیمتیں اور ڈیلیوری کی رقم آپ طے کرتے ہیں
نقد، کارڈ مشین یا ادائیگی کا لنک
گاہک کے لیے بارہ زبانیں
آگے کیا
ڈرائیور ایپ سے جوڑ
صفحے پر کارڈ سے ادائیگی
اکیلا کام کرتا ہے۔ Sauva Driver کے ساتھ بھی چل سکتا ہے۔
جلد آ رہا ہے
قبول شدہ آرڈر پہلے ہی ڈرائیور کے فون پر ہے
آرڈرز اور ڈرائیور الگ چلتے ہیں۔ جڑ جائیں تو کوئی ایک چیز دو بار نہیں لکھتا۔
دکان قبول کرتی ہے
ایک ٹچ سے ڈرائیور چنیں۔
ڈرائیور کو ملتا ہے
پتہ، فون، رقم اور ادا ہوا یا نہیں۔
دکان دیکھتی رہتی ہے
آرڈر کب نکلا اور کب پہنچا۔
ایک سے شروع کریں۔ دوسرا جب چاہیں جوڑیں۔
ہر پروڈکٹ اپنے آپ میں مکمل ہے۔ جوڑنا آپ کی مرضی ہے، شرط نہیں۔
صرف وہ جو ڈرائیور کو چاہیے
پتہ بند ہو کر جاتا ہے اور ہم اسے پڑھ نہیں سکتے۔ الرجی کی بات کچن میں رہتی ہے۔
یہ جوڑ ہمارے ٹیسٹ میں چلتا ہے۔ ابھی ایپ میں نہیں ہے۔`
}).map(([k, s]) => { const l = s.split('\n'); return [k, { n: l.length, t: Object.fromEntries(CHAVES_S.map((c, i) => [c, l[i]])) }]; }));
if (typeof module !== 'undefined') module.exports = { CHAVES_S, S_LINGUAS };
