(function(){
const L=(a,b)=>[a,b];
const AREAS={
  prirodni:L('Prirodni brojevi','Природни бројеви'),
  deljivost:L('Deljivost','Дељивост'),
  skupovi:L('Skupovi','Скупови'),
  razlomci:L('Razlomci','Разломци'),
  geometrija:L('Geometrija','Геометрија'),
  testovi:L('Testovi','Тестови'),
  vezbanje:L('Pametno vežbanje','Паметно вежбање'),
  podsetnik:L('Podsetnik','Подсетник'),
  takmicenje:L('Takmičarski kutak','Такмичарски кутак'),
  izvestaj:L('Izveštaj','Извештај'),
  razred6:L('6. razred','6. разред'),
  razred7:L('7. razred','7. разред'),
  razred8:L('8. razred','8. разред')
};

const CYR_TO_LAT={
  'а':'a','б':'b','в':'v','г':'g','д':'d','ђ':'dj','е':'e','ж':'z','з':'z','и':'i','ј':'j','к':'k',
  'л':'l','љ':'lj','м':'m','н':'n','њ':'nj','о':'o','п':'p','р':'r','с':'s','т':'t','ћ':'c','у':'u',
  'ф':'f','х':'h','ц':'c','ч':'c','џ':'dz','ш':'s'
};
function norm(str){
  let out='';
  for(const ch of String(str||'').toLowerCase()){
    if(CYR_TO_LAT[ch])out+=CYR_TO_LAT[ch];
    else if(ch==='č'||ch==='ć')out+='c';
    else if(ch==='ž')out+='z';
    else if(ch==='š')out+='s';
    else if(ch==='đ')out+='dj';
    else out+=ch;
  }
  return out.replace(/\s+/g,' ').trim();
}

const ITEMS=[
  /* Prirodni brojevi */
  {id:'ostatak',url:'/lekcija.html?id=ostatak',area:'prirodni',kind:'lesson',t:L('Deljenje sa ostatkom','Дељење са остатком'),k:'kolicnik delilac deljenik ostatak formula a b q r prirodni brojevi'},
  {id:'jednacine',url:'/lekcija.html?id=jednacine',area:'prirodni',kind:'lesson',t:L('Jednačine i nejednačine','Једначине и неједначине'),k:'jednacina nejednacina nepoznata x sabirak umanjenik umanjilac cinilac skup resenja'},
  {id:'pridruzivanje',url:'/lekcija.html?id=pridruzivanje',area:'prirodni',kind:'lesson',t:L('Pridruživanje','Придруживање'),k:'preslikavanje pravilo tabela strelice funkcija ulaz izlaz'},

  /* Deljivost */
  {id:'skupovi-ds',url:'/lekcija.html?id=skupovi-ds',area:'deljivost',kind:'lesson',t:L('Skupovi delilaca i sadržalaca','Скупови делилаца и садржалаца'),k:'delioci sadrzaoci D(n) S(n) deljivost'},
  {id:'lekcija',url:'/lekcija.html?id=lekcija',area:'deljivost',kind:'lesson',t:L('Deljivost prirodnih brojeva','Дељивост природних бројева'),k:'delilac sadrzalac deljivost bez ostatka zbir proizvod'},
  {id:'kriterijumi-2-5-10',url:'/lekcija.html?id=kriterijumi-2-5-10',area:'deljivost',kind:'lesson',t:L('Deljivost sa 2, 5 i dekadnim jedinicama','Дељивост са 2, 5 и декадним јединицама'),k:'kriterijumi pravila parni poslednja cifra 10 100 1000'},
  {id:'kriterijumi-4-25',url:'/lekcija.html?id=kriterijumi-4-25',area:'deljivost',kind:'lesson',t:L('Deljivost sa 4 i 25','Дељивост са 4 и 25'),k:'poslednje dve cifre dvocifreni zavrsetak 00 25 50 75'},
  {id:'kriterijumi-3-9',url:'/lekcija.html?id=kriterijumi-3-9',area:'deljivost',kind:'lesson',t:L('Deljivost sa 3 i 9','Дељивост са 3 и 9'),k:'zbir cifara pravilo deljivosti'},
  {id:'kriterijumi-pregled',url:'/lekcija.html?id=kriterijumi-pregled',area:'deljivost',kind:'lesson',t:L('Uslovi deljivosti — pregled','Услови дељивости — преглед'),k:'kombinovana deljivost 6 12 15 18 36 45 tabela pravila'},
  {id:'prosti',url:'/lekcija.html?id=prosti',area:'deljivost',kind:'lesson',t:L('Prosti i složeni brojevi','Прости и сложени бројеви'),k:'prost slozen broj 1 nije ni prost ni slozen dva delioca'},
  {id:'sito',url:'/lekcija.html?id=sito',area:'deljivost',kind:'lesson',t:L('Eratostenovo sito','Ератостеново сито'),k:'prosti brojevi do 100 tabela precrtavanje'},
  {id:'cinioci',url:'/lekcija.html?id=cinioci',area:'deljivost',kind:'lesson',t:L('Rastavljanje na proste činioce','Растављање на просте чиниоце'),k:'faktorizacija vertikalna crta stepen kanonski zapis'},
  {id:'nzd',url:'/lekcija.html?id=nzd',area:'deljivost',kind:'lesson',t:L('Najveći zajednički delilac (NZD)','Највећи заједнички делилац (НЗД)'),k:'nzd uzajamno prosti buketi paketi plocice'},
  {id:'euklid',url:'/lekcija.html?id=euklid',area:'deljivost',kind:'lesson',t:L('Euklidov algoritam','Еуклидов алгоритам'),k:'nzd velikih brojeva uzastopno deljenje ostatak skracivanje'},
  {id:'nzs',url:'/lekcija.html?id=nzs',area:'deljivost',kind:'lesson',t:L('Najmanji zajednički sadržalac (NZS)','Најмањи заједнички садржалац (НЗС)'),k:'nzs autobusi susret period zajednicki imenilac'},
  {id:'veza-nzd-nzs',url:'/lekcija.html?id=veza-nzd-nzs',area:'deljivost',kind:'lesson',t:L('Veza između NZD i NZS','Веза између НЗД и НЗС'),k:'nzd puta nzs jednako a puta b formula parovi'},

  /* Skupovi */
  {id:'skupovi',url:'/lekcija.html?id=skupovi',area:'skupovi',kind:'lesson',t:L('Skup i elementi skupa','Скуп и елементи скупа'),k:'pripada ne pripada prazan skup nabrajanje osobina viticaste zagrade'},
  {id:'podskup',url:'/lekcija.html?id=podskup',area:'skupovi',kind:'lesson',t:L('Podskup i jednakost skupova','Подскуп и једнакост скупова'),k:'pravi podskup jednaki skupovi inkluzija'},
  {id:'unija-presek',url:'/lekcija.html?id=unija-presek',area:'skupovi',kind:'lesson',t:L('Unija i presek skupova','Унија и пресек скупова'),k:'unija presek disjunktni venov dijagram'},
  {id:'razlika-skupova',url:'/lekcija.html?id=razlika-skupova',area:'skupovi',kind:'lesson',t:L('Razlika skupova i Venovi dijagrami','Разлика скупова и Венови дијаграми'),k:'razlika A bez B venov dijagram tackice'},
  {id:'primena-skupova',url:'/lekcija.html?id=primena-skupova',area:'skupovi',kind:'lesson',t:L('Primena skupova','Примена скупова'),k:'tekstualni zadaci odeljenje sport sekcije venov dijagram formula unije'},

  /* Razlomci i decimalni brojevi */
  {id:'pojam-razlomka',url:'/lekcija.html?id=pojam-razlomka',area:'razlomci',kind:'lesson',t:L('Pojam i delovi razlomka','Појам и делови разломка'),k:'brojilac imenilac razlomacka crta kolicnik deo celine'},
  {id:'vrste-razlomaka',url:'/lekcija.html?id=vrste-razlomaka',area:'razlomci',kind:'lesson',t:L('Vrste razlomaka i mešoviti brojevi','Врсте разломака и мешовити бројеви'),k:'pravi nepravi prividan mesoviti broj pretvaranje'},
  {id:'brojevna-poluprava',url:'/lekcija.html?id=brojevna-poluprava',area:'razlomci',kind:'lesson',t:L('Razlomci na brojevnoj polupravoj','Разломци на бројевној полуправој'),k:'jedinicna duz koordinata tacke podeoci'},
  {id:'prosirivanje-skracivanje',url:'/lekcija.html?id=prosirivanje-skracivanje',area:'razlomci',kind:'lesson',t:L('Proširivanje i skraćivanje razlomaka','Проширивање и скраћивање разломака'),k:'skratiti prosiriti skracuju neskrativ razlomak precrtavanje zajednicki imenilac nzd'},
  {id:'uporedjivanje-razlomaka',url:'/lekcija.html?id=uporedjivanje-razlomaka',area:'razlomci',kind:'lesson',t:L('Upoređivanje razlomaka','Упоређивање разломака'),k:'veci manji redjanje rastuce opadajuce unakrsno'},
  {id:'decimalni-zapis',url:'/lekcija.html?id=decimalni-zapis',area:'razlomci',kind:'lesson',t:L('Decimalni zapis razlomka','Децимални запис разломка'),k:'desetinke stotinke hiljaditinke dekadni razlomak zarez'},
  {id:'zaokruzivanje-decimalnih',url:'/lekcija.html?id=zaokruzivanje-decimalnih',area:'razlomci',kind:'lesson',t:L('Zaokruživanje decimalnih brojeva','Заокруживање децималних бројева'),k:'priblizno jednako zaokruzi desetinke stotinke'},
  {id:'sabiranje-razlomaka',url:'/lekcija.html?id=sabiranje-razlomaka',area:'razlomci',kind:'lesson',t:L('Sabiranje razlomaka','Сабирање разломака'),k:'zbir mesoviti brojevi nzs zajednicki imenilac'},
  {id:'oduzimanje-razlomaka',url:'/lekcija.html?id=oduzimanje-razlomaka',area:'razlomci',kind:'lesson',t:L('Oduzimanje razlomaka','Одузимање разломака'),k:'razlika pozajmljivanje celog mesoviti brojevi'},
  {id:'mnozenje-razlomaka',url:'/lekcija.html?id=mnozenje-razlomaka',area:'razlomci',kind:'lesson',t:L('Množenje razlomaka','Множење разломака'),k:'proizvod unakrsno skracivanje precrtavanje distributivnost'},
  {id:'deljenje-razlomaka',url:'/lekcija.html?id=deljenje-razlomaka',area:'razlomci',kind:'lesson',t:L('Deljenje razlomaka','Дељење разломака'),k:'reciprocan broj okretanje kolicnik skracivanje precrtavanje'},
  {id:'sabiranje-decimalnih',url:'/lekcija.html?id=sabiranje-decimalnih',area:'razlomci',kind:'lesson',t:L('Sabiranje decimalnih brojeva','Сабирање децималних бројева'),k:'zarez ispod zareza potpisivanje grupisanje'},
  {id:'oduzimanje-decimalnih',url:'/lekcija.html?id=oduzimanje-decimalnih',area:'razlomci',kind:'lesson',t:L('Oduzimanje decimalnih brojeva','Одузимање децималних бројева'),k:'dopunjavanje nula kusur pozajmljivanje'},
  {id:'mnozenje-decimalnih',url:'/lekcija.html?id=mnozenje-decimalnih',area:'razlomci',kind:'lesson',t:L('Množenje decimalnih brojeva','Множење децималних бројева'),k:'pomeranje zareza 10 100 1000 broj decimala'},
  {id:'deljenje-decimalnih',url:'/lekcija.html?id=deljenje-decimalnih',area:'razlomci',kind:'lesson',t:L('Deljenje decimalnih brojeva','Дељење децималних бројева'),k:'oslobadjanje delioca decimala pomeranje zareza'},
  {id:'izrazi-razlomci-decimalni',url:'/lekcija.html?id=izrazi-razlomci-decimalni',area:'razlomci',kind:'lesson',t:L('Brojevni izrazi (razlomci i decimalni)','Бројевни изрази (разломци и децимални)'),k:'redosled operacija zagrade mesoviti izrazi jednacine'},

  /* Geometrija */
  {id:'osnovni-geometrijski-pojmovi',url:'/lekcija.html?id=osnovni-geometrijski-pojmovi',area:'geometrija',kind:'lesson',t:L('Tačke i prave u ravni','Тачке и праве у равни'),k:'tacka prava poluprava duz ravan kolinearne'},
  {id:'polozaj-pravih',url:'/lekcija.html?id=polozaj-pravih',area:'geometrija',kind:'lesson',t:L('Odnos dve prave u ravni','Однос две праве у равни'),k:'paralelne normalne pod pravim uglom presek secice'},
  {id:'duz-i-duzina',url:'/lekcija.html?id=duz-i-duzina',area:'geometrija',kind:'lesson',t:L('Duž i dužina duži','Дуж и дужина дужи'),k:'srediste merenje lenjir rastojanje cm mm dm'},
  {id:'kruznica-i-krug',url:'/lekcija.html?id=kruznica-i-krug',area:'geometrija',kind:'lesson',t:L('Kružnica i krug','Кружница и круг'),k:'centar poluprecnik precnik tetiva luk sestar'},
  {id:'prenos-racunanje-duzi',url:'/lekcija.html?id=prenos-racunanje-duzi',area:'geometrija',kind:'lesson',t:L('Prenošenje, sabiranje i oduzimanje duži','Преношење, сабирање и одузимање дужи'),k:'sestar konstrukcija zbir razlika duzi'},
  {id:'centralna-simetrija',url:'/lekcija.html?id=centralna-simetrija',area:'geometrija',kind:'lesson',t:L('Centralna simetrija','Централна симетрија'),k:'centar simetrije prosireno gradivo slika tacke'},
  {id:'vektori',url:'/lekcija.html?id=vektori',area:'geometrija',kind:'lesson',t:L('Vektori','Вектори'),k:'pravac smer intenzitet jednaki suprotni prosireno'},
  {id:'translacija',url:'/lekcija.html?id=translacija',area:'geometrija',kind:'lesson',t:L('Translacija','Транслација'),k:'pomeranje vektor translacije prosireno gradivo'},
  {id:'paralelogram',url:'/lekcija.html?id=paralelogram',area:'geometrija',kind:'lesson',t:L('Paralelogram','Паралелограм'),k:'dijagonale naspramne stranice uglovi obim prosireno'},
  {id:'ugao-vrste-uglova',url:'/lekcija.html?id=ugao-vrste-uglova',area:'geometrija',kind:'lesson',t:L('Ugao i vrste uglova','Угао и врсте углова'),k:'ostar prav tup opruzen pun nekonveksan unakrsni uporedni'},
  {id:'merenje-crtanje-uglova',url:'/lekcija.html?id=merenje-crtanje-uglova',area:'geometrija',kind:'lesson',t:L('Merenje i crtanje uglova','Мерење и цртање углова'),k:'ugao ugla uglomer stepeni minuti 60 pretvaranje laboratorija'},
  {id:'racunanje-uglovima',url:'/lekcija.html?id=racunanje-uglovima',area:'geometrija',kind:'lesson',t:L('Računanje sa uglovima','Рачунање са угловима'),k:'komplement suplement sabiranje oduzimanje mnozenje deljenje stepeni minuti'},
  {id:'mnogougaona-linija-oblast',url:'/lekcija.html?id=mnogougaona-linija-oblast',area:'geometrija',kind:'lesson',t:L('Mnogougaona linija i oblast','Многоугаона линија и област'),k:'otvorena zatvorena izlomljena linija obim mnogougla'},
  {id:'polozaj-prave-i-kruznice',url:'/lekcija.html?id=polozaj-prave-i-kruznice',area:'geometrija',kind:'lesson',t:L('Položaj prave i kružnice','Положај праве и кружнице'),k:'tangenta secica rastojanje spoljasnja dodir kruznica'},
  {id:'osna-simetrija',url:'/lekcija.html?id=osna-simetrija',area:'geometrija',kind:'lesson',t:L('Osna simetrija','Осна симетрија'),k:'osa simetrije ogledalo slika figure'},
  {id:'simetrala-duzi',url:'/lekcija.html?id=simetrala-duzi',area:'geometrija',kind:'lesson',t:L('Simetrala duži','Симетрала дужи'),k:'konstrukcija sestarom normala polovi duz jednako udaljena'},
  {id:'simetrala-ugla',url:'/lekcija.html?id=simetrala-ugla',area:'geometrija',kind:'lesson',t:L('Simetrala ugla i konstrukcije','Симетрала угла и конструкције'),k:'polovi ugao 60 30 90 45 75 konstrukcija sestarom'},
  {id:'mesovito-geometrija',url:'/lekcija.html?id=mesovito-geometrija',area:'geometrija',kind:'practice',t:L('Mešovito vežbanje — Geometrija','Мешовито вежбање — Геометрија'),k:'ponavljanje geometrija zadaci'},

  /* Pripreme za pismene zadatke */
  {id:'priprema-prvi-pismeni',url:'/lekcija.html?id=priprema-prvi-pismeni',area:'testovi',kind:'practice',t:L('Priprema za prvi pismeni zadatak','Припрема за први писмени задатак'),k:'1. pismeni kontrolni prirodni skupovi osnovni pojmovi'},
  {id:'priprema-drugi-pismeni',url:'/lekcija.html?id=priprema-drugi-pismeni',area:'testovi',kind:'practice',t:L('Priprema za drugi pismeni zadatak','Припрема за други писмени задатак'),k:'2. pismeni kontrolni deljivost nzd nzs paralelogram razlomci'},
  {id:'priprema-treci-pismeni',url:'/lekcija.html?id=priprema-treci-pismeni',area:'testovi',kind:'practice',t:L('Priprema za treći pismeni zadatak','Припрема за трећи писмени задатак'),k:'3. pismeni kontrolni razlomci decimalni izrazi jednacine'},
  {id:'priprema-cetvrti-pismeni',url:'/lekcija.html?id=priprema-cetvrti-pismeni',area:'testovi',kind:'practice',t:L('Priprema za četvrti pismeni zadatak','Припрема за четврти писмени задатак'),k:'4. pismeni zavrsni kontrolni uglovi simetrala kruznica'},

  /* 5 Pismenih testova (45 min · 100 poena) */
  {id:'inicijalni-test',url:'/lekcija.html?id=inicijalni-test',area:'testovi',kind:'test',t:L('Inicijalni test (pismeni 45 min + kviz)','Иницијални тест (писмени 45 мин + квиз)'),k:'pocetak 5. razreda provera 4. razred 100 poena ocena obim povrsina pravougaonik kvadrat'},
  {id:'zavrsni-test',url:'/lekcija.html?id=zavrsni-test',area:'testovi',kind:'test',t:L('Završni test — Prirodni brojevi i deljivost','Завршни тест — Природни бројеви и дељивост'),k:'pismeni kontrolni 45 min 100 poena ocena nzd nzs deljivost'},
  {id:'test-skupovi',url:'/lekcija.html?id=test-skupovi',area:'testovi',kind:'test',t:L('Završni test — Skupovi','Завршни тест — Скупови'),k:'pismeni kontrolni 45 min 100 poena ocena venov dijagram unija presek'},
  {id:'test-razlomci',url:'/lekcija.html?id=test-razlomci',area:'testovi',kind:'test',t:L('Završni test — Razlomci i decimalni brojevi','Завршни тест — Разломци и децимални бројеви'),k:'pismeni kontrolni 45 min 100 poena ocena skracivanje izrazi'},
  {id:'test-geometrija',url:'/lekcija.html?id=test-geometrija',area:'testovi',kind:'test',t:L('Završni test — Geometrija','Завршни тест — Геометрија'),k:'pismeni kontrolni 45 min 100 poena ocena uglovi konstrukcije paralelogram'},

  /* Pregledi oblasti 5. razreda */
  {id:'area-g5-prirodni',url:'/oblast.html?oblast=prirodni',area:'prirodni',kind:'area',t:L('Oblast 01: Prirodni brojevi (5. razred)','Област 01: Природни бројеви (5. разред)'),k:'prirodni brojevi oblast deljenje ostatak jednacine nejednacine pridruzivanje 5 razred'},
  {id:'area-g5-deljivost',url:'/oblast.html?oblast=deljivost',area:'deljivost',kind:'area',t:L('Oblast 02: Deljivost (5. razred)','Област 02: Дељивост (5. разред)'),k:'deljivost oblast prosti brojevi nzd nzs euklid sito 5 razred'},
  {id:'area-g5-skupovi',url:'/oblast.html?oblast=skupovi',area:'skupovi',kind:'area',t:L('Oblast 03: Skupovi (5. razred)','Област 03: Скупови (5. разред)'),k:'skupovi oblast unija presek razlika podskup venov dijagram 5 razred'},
  {id:'area-g5-razlomci',url:'/oblast.html?oblast=razlomci',area:'razlomci',kind:'area',t:L('Oblast 04: Razlomci i decimalni brojevi (5. razred)','Област 04: Разломци и децимални бројеви (5. разред)'),k:'razlomci oblast decimalni mesoviti skracivanje prosirivanje izrazi 5 razred'},
  {id:'area-g5-geometrija',url:'/oblast.html?oblast=geometrija',area:'geometrija',kind:'area',t:L('Oblast 05: Geometrija (5. razred)','Област 05: Геометрија (5. разред)'),k:'geometrija oblast uglovi kruznica simetrija vektori translacija paralelogram 5 razred'},

  /* Pametno vežbanje */
  {id:'sp-prirodni',url:'/pametno-vezbanje.html?oblast=prirodni',area:'vezbanje',kind:'smart',t:L('Pametno vežbanje — Prirodni brojevi','Паметно вежбање — Природни бројеви'),k:'interaktivno vezbanje nivoi prirodni ostatak jednacine pridruzivanje zadaci'},
  {id:'sp-deljivost',url:'/pametno-vezbanje.html?oblast=deljivost',area:'vezbanje',kind:'smart',t:L('Pametno vežbanje — Prirodni brojevi i deljivost','Паметно вежбање — Природни бројеви и дељивост'),k:'interaktivno vezbanje nivoi slabe tacke zadaci'},
  {id:'sp-skupovi',url:'/pametno-vezbanje.html?oblast=skupovi',area:'vezbanje',kind:'smart',t:L('Pametno vežbanje — Skupovi','Паметно вежбање — Скупови'),k:'interaktivno vezbanje nivoi venov dijagram zadaci'},
  {id:'sp-razlomci',url:'/pametno-vezbanje.html?oblast=razlomci',area:'vezbanje',kind:'smart',t:L('Pametno vežbanje — Razlomci i decimalni','Паметно вежбање — Разломци и децимални'),k:'interaktivno vezbanje nivoi slabe tacke zadaci'},
  {id:'sp-geometrija',url:'/pametno-vezbanje.html?oblast=geometrija',area:'vezbanje',kind:'smart',t:L('Pametno vežbanje — Geometrija','Паметно вежбање — Геометрија'),k:'interaktivno vezbanje nivoi uglovi kruznica zadaci'},

  /* Alati i podsetnici */
  {id:'podsetnik-formula',url:'/podsetnik.html',area:'podsetnik',kind:'tool',t:L('Podsetnik svih formula 5. razreda','Подсетник свих формула 5. разреда'),k:'formule podsetnik puskice pravila definicije stampa pdf sva pravila 5 razred obim povrsina'},
  {id:'takmicenje-5',url:'/takmicenje.html',area:'takmicenje',kind:'tool',t:L('Takmičarski kutak — 5. razred (15 zadataka)','Такмичарски кутак — 5. разред (15 задатака)'),k:'takmicenje opstinsko okruzno olimpijada mozgalice napredni daroviti tezi zadaci'},
  {id:'izvestaj-napretka',url:'/izvestaj.html',area:'izvestaj',kind:'tool',t:L('Moj izveštaj napretka (A4 štampa + kopija)','Мој извештај напретка (А4 штампа + копија)'),k:'izvestaj napredak ocene rezultati stampa pdf roditelji nastavnik export import kopija json sveska gresaka'}
];

const QUICK_CHIPS=[
  L('Formule','Формуле'),
  L('Takmičenje','Такмичење'),
  L('Izveštaj','Извештај'),
  L('Razlomci','Разломци'),
  L('Skraćivanje','Скраћивање'),
  L('NZD i NZS','НЗД и НЗС'),
  L('Venov dijagram','Венов дијаграм'),
  L('Uglovi','Углови'),
  L('Pismeni test','Писмени тест')
];

const QUICK_CHIPS_G6=[
  L('Formule 6.','Формуле 6.'),
  L('Takmičenje 6.','Такмичење 6.'),
  L('Izveštaj 6.','Извештај 6.'),
  L('Celi brojevi','Цели бројеви'),
  L('Trougao','Троугао'),
  L('Racionalni','Рационални'),
  L('Četvorougao','Четвороугао'),
  L('Površina','Површина'),
  L('Procenti','Проценти')
];

const QUICK_CHIPS_G7=[
  L('Formule 7.','Формуле 7.'),
  L('Takmičenje 7.','Такмичење 7.'),
  L('Izveštaj 7.','Извештај 7.'),
  L('Kvadratni koren','Квадратни корен'),
  L('Pitagora','Питагора'),
  L('Stepeni','Степени'),
  L('Mnogougao','Многоугао'),
  L('Polinomi','Полиноми'),
  L('Krug i podaci','Круг и подаци')
];

const QUICK_CHIPS_G8=[
  L('Formule 8.','Формуле 8.'),
  L('Takmičenje 8.','Такмичење 8.'),
  L('Izveštaj 8.','Извештај 8.'),
  L('Mala matura','Мала матура'),
  L('Sličnost','Сличност'),
  L('Linearna funkcija','Линеарна функција'),
  L('Sistemi jednačina','Системи једначина'),
  L('Prizma i piramida','Призма и пирамида'),
  L('Valjak i kupa','Ваљак и купа')
];

const STOP_WORDS=new Set(['kako','se','sta','je','su','za','od','u','i','na','sa','ili','da','li','koliko','koji','koje','koja','kad','kada','gde','svi','sve']);
function stemWord(w){
  if(w.startsWith('razlom'))return 'razlom';
  if(w.startsWith('skrat')||w.startsWith('skrac'))return 'skrac';
  if(w.startsWith('prosir'))return 'prosir';
  if(w.startsWith('jednac'))return 'jednac';
  if(w.startsWith('nejednac'))return 'nejednac';
  if(w.startsWith('procen'))return 'procen';
  if(w.startsWith('razlom'))return 'razlom';
  if(w.startsWith('troug'))return 'troug';
  if(w.startsWith('cetvoroug'))return 'cetvoroug';
  if(w.startsWith('proporc'))return 'proporc';
  if(w.startsWith('koord'))return 'koord';
  if(w.startsWith('ugao')||w.startsWith('ugla')||w.startsWith('uglo'))return 'ugl';
  if(w.startsWith('povrsin'))return 'povrsin';
  if(w.startsWith('takmic'))return 'takmic';
  if(w.startsWith('simetr'))return 'simetr';
  if(w.startsWith('decimal'))return 'decimal';
  if(w.startsWith('deljiv')||w.startsWith('deljen'))return w.slice(0,5);
  return w;
}
function editDistLe1(a,b){
  if(a===b)return true;
  const la=a.length,lb=b.length;
  if(Math.abs(la-lb)>1)return false;
  if(la===lb){
    let diff=0;
    for(let i=0;i<la;i++){
      if(a[i]!==b[i]){
        if(i+1<la&&a[i]===b[i+1]&&a[i+1]===b[i]){diff++;i++;continue}
        diff++;
      }
      if(diff>1)return false;
    }
    return diff<=1;
  }
  const sh=la<lb?a:b,lg=la<lb?b:a;
  let i=0,j=0,diff=0;
  while(i<sh.length&&j<lg.length){
    if(sh[i]===lg[j]){i++;j++}
    else{diff++;j++;if(diff>1)return false}
  }
  return true;
}

function indexOne(item){
  const areaLabel=(AREAS[item.area]||['',''])[0];
  const nTitle=norm(item.t[0]);
  const nArea=norm(areaLabel);
  const nAll=norm(`${item.t[0]} ${areaLabel} ${item.k||''}`);
  const tokens=Array.from(new Set(nAll.split(' ').filter(Boolean)));
  const stems=new Set(tokens.map(stemWord));
  const grade=item.grade||(item.area==='razred8'||String(item.url||'').includes('razred=8')?8:(item.area==='razred7'||String(item.url||'').includes('razred=7')?7:(item.area==='razred6'||String(item.url||'').includes('razred=6')?6:5)));
  return Object.assign({},item,{grade,nTitle,nArea,nAll,tokens,stems});
}
const INDEX=ITEMS.map(indexOne);

function activeGrade(){return window.MatematikONGrades?.getActiveGrade?.()||5}
function script(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function tx(a,b){return script()==='latn'?a:b}
function pick(p){return Array.isArray(p)?p[script()==='latn'?0:1]:p}

function readJson(key){
  try{return JSON.parse(localStorage.getItem(key))||{}}catch(e){return{}}
}

function itemBadge(item){
  const pfx=item.grade===5||!item.grade?'matematikon-':`matematikon-g${item.grade}-`;
  const exKey=`${pfx}exams-v1`;
  const lrKey=`${pfx}learning-v1`;
  const nbKey=`${pfx}notebook-v1`;
  if(item.kind==='test'){
    const scores=readJson(exKey).scores||{};
    const pts=[12,14,16,18,20,20];
    const calc=m=>{let earned=0,graded=0;pts.forEach((p,i)=>{const v=(m||{})[String(i)];if(v==='full'){earned+=p;graded++}else if(v==='half'){earned+=Math.round(p/2);graded++}else if(v==='zero'){graded++}});return{earned,graded,complete:graded===6,grade:earned>=85?5:earned>=70?4:earned>=55?3:earned>=40?2:1}};
    const a=calc(scores[item.id]),b=calc(scores[item.id+':B']);
    const best=(a.complete&&b.complete)?(b.earned>a.earned?b:a):(b.complete?b:(a.complete?a:(b.graded>a.graded?b:a)));
    if(best.complete)return `<span class="sr-prog">📝 ${best.earned}/100 · ${tx('Ocena','Оцена')} ${best.grade}</span>`;
    if(best.graded>0)return `<span class="sr-prog">📝 ${best.graded}/6</span>`;
    return '';
  }
  if(item.kind==='lesson'||item.kind==='practice'){
    const prog=readJson(lrKey).completed||{};
    const nb=readJson(nbKey).done||{};
    let nbCnt=0;
    for(let i=0;i<6;i++)if(nb[`${item.id}:${i}`])nbCnt++;
    if(nbCnt>0)return `<span class="sr-prog">📓 ${nbCnt}/6</span>`;
    if(prog[item.id])return `<span class="sr-prog">✓ ${tx('Završeno','Завршено')}</span>`;
  }
  return '';
}

function wordMatchesItem(w,it){
  if(it.nAll.includes(w))return 2;
  const sw=stemWord(w);
  if(sw.length>=3&&(it.stems.has(sw)||it.nAll.includes(sw)))return 1.5;
  if(w.length>=5&&it.tokens.some(tk=>tk.length>=4&&editDistLe1(w,tk)))return 1;
  return 0;
}

function searchItems(rawQuery){
  const g=activeGrade();
  const q=norm(rawQuery);
  if(!q){
    const preferred=INDEX.filter(it=>(it.grade===g)&&(it.kind==='tool'||it.kind==='test'||it.kind==='smart'));
    const pool=preferred.length?preferred:INDEX.filter(it=>it.kind==='tool'||it.kind==='test'||it.kind==='smart');
    return pool.sort((a,b)=>(a.kind==='tool'?-1:b.kind==='tool'?1:0)).slice(0,14);
  }
  const rawWords=q.split(' ').filter(Boolean);
  const meaningful=rawWords.filter(w=>!STOP_WORDS.has(w));
  const words=meaningful.length?meaningful:rawWords;
  const scored=[];
  for(const it of INDEX){
    let matchBonus=0,ok=true;
    for(const w of words){
      const m=wordMatchesItem(w,it);
      if(!m){ok=false;break}
      matchBonus+=m;
    }
    if(!ok)continue;
    let score=matchBonus*10;
    if(it.nTitle.startsWith(q))score+=100;
    else if(it.nTitle.includes(q))score+=60;
    else if(words.every(w=>it.nTitle.includes(w)||it.nTitle.includes(stemWord(w))))score+=40;
    else if(it.nArea.includes(q))score+=20;
    if(it.grade===g)score+=12;
    if(it.kind==='test'&&q.includes('test'))score+=15;
    if(it.kind==='tool'&&(q.includes('formul')||q.includes('takmic')||q.includes('izvestaj')))score+=25;
    scored.push({it,score});
  }
  scored.sort((a,b)=>b.score-a.score);
  return scored.slice(0,14).map(x=>x.it);
}

let modalBackdrop=null,inputEl=null,listEl=null,metaEl=null,chipsEl=null,activeIdx=0,lastResults=[],lastFocus=null;

function kindIcon(kind){
  if(kind==='area')return '📚';
  if(kind==='tool')return '📐';
  if(kind==='test')return '📝';
  if(kind==='smart')return '✦';
  if(kind==='practice')return '✓';
  return '📘';
}
function kindLabel(kind){
  if(kind==='area')return tx('OBLAST','ОБЛАСТ');
  if(kind==='tool')return tx('ALAT / KUTAK','АЛАТ / КУТАК');
  if(kind==='test')return tx('PISMENI TEST','ПИСМЕНИ ТЕСТ');
  if(kind==='smart')return tx('VEŽBANJE','ВЕЖБАЊЕ');
  if(kind==='practice')return tx('PRIPREMA','ПРИПРЕМА');
  return tx('LEKCIJA','ЛЕКЦИЈА');
}

function renderResults(){
  if(!listEl||!inputEl)return;
  const q=inputEl.value.trim();
  lastResults=searchItems(q);
  activeIdx=0;
  if(metaEl){
    metaEl.textContent=q
      ?tx(`Pronađeno: ${lastResults.length}`,`Пронађено: ${lastResults.length}`)
      :tx('Preporučeno: pismeni testovi i pametno vežbanje','Препоручено: писмени тестови и паметно вежбање');
  }
  if(!lastResults.length){
    listEl.innerHTML=`<div class="search-empty"><strong>${tx('Nema rezultata za ovaj upit','Нема резултата за овај упит')}</strong><span>${tx('Probaj kraću reč, npr. „razlomci“, „NZS“, „skupovi“ ili „uglovi“.','Пробај краћу реч, нпр. „разломци“, „НЗС“, „скупови“ или „углови“.')}</span></div>`;
    return;
  }
  listEl.innerHTML=lastResults.map((it,i)=>`
    <a class="search-result-item ${i===activeIdx?'active':''}" href="${it.url}" data-sr-idx="${i}" role="option" aria-selected="${i===activeIdx}">
      <span class="sr-icon" aria-hidden="true">${kindIcon(it.kind)}</span>
      <div class="sr-body">
        <strong>${pick(it.t)}</strong>
        <small>${kindLabel(it.kind)} · ${pick(AREAS[it.area])}</small>
      </div>
      ${itemBadge(it)}
      <b class="sr-arrow" aria-hidden="true">→</b>
    </a>
  `).join('');
}

function syncActive(){
  if(!listEl)return;
  const rows=listEl.querySelectorAll('.search-result-item');
  rows.forEach((el,i)=>{
    const on=i===activeIdx;
    el.classList.toggle('active',on);
    el.setAttribute('aria-selected',String(on));
    if(on)el.scrollIntoView({block:'nearest'});
  });
}

function renderModalCopy(){
  if(!modalBackdrop)return;
  modalBackdrop.setAttribute('aria-label',tx('Pretraga sajta MatematikOS','Претрага сајта МатематикОШ'));
  if(inputEl){
    inputEl.placeholder=tx('Pretraži lekcije, formule, pojmove ili testove (npr. skraćivanje, NZS, uglovi)…','Претражи лекције, формуле, појмове или тестове (нпр. скраћивање, НЗС, углови)…');
    inputEl.setAttribute('aria-label',tx('Pretraga lekcija i testova','Претрага лекција и тестова'));
  }
  const closeBtn=modalBackdrop.querySelector('[data-search-close]');
  if(closeBtn)closeBtn.setAttribute('aria-label',tx('Zatvori pretragu','Затвори претрагу'));
  const foot=modalBackdrop.querySelector('.search-modal-foot');
  if(foot)foot.innerHTML=`<span>↑↓ ${tx('izbor','избор')}</span><span>↵ ${tx('otvori','отвори')}</span><span>Esc ${tx('zatvori','затвори')}</span>`;
  if(chipsEl){
    const chips=activeGrade()===8?QUICK_CHIPS_G8:activeGrade()===7?QUICK_CHIPS_G7:activeGrade()===6?QUICK_CHIPS_G6:QUICK_CHIPS;
    chipsEl.innerHTML=chips.map(c=>`<button type="button" class="search-chip" data-search-chip="${pick(c)}">${pick(c)}</button>`).join('');
    chipsEl.querySelectorAll('[data-search-chip]').forEach(btn=>btn.addEventListener('click',()=>{
      if(!inputEl)return;
      inputEl.value=btn.dataset.searchChip;
      renderResults();
      inputEl.focus();
    }));
  }
  renderResults();
}

function ensureModal(){
  if(modalBackdrop)return;
  modalBackdrop=document.createElement('div');
  modalBackdrop.className='search-modal-backdrop';
  modalBackdrop.setAttribute('role','dialog');
  modalBackdrop.setAttribute('aria-modal','true');
  modalBackdrop.setAttribute('aria-label','Pretraga sajta MatematikOS');
  modalBackdrop.innerHTML=`
    <div class="search-modal">
      <div class="search-modal-head">
        <span class="search-input-icon" aria-hidden="true">🔍</span>
        <input type="search" class="search-modal-input" autocomplete="off" spellcheck="false" aria-label="Pretraga lekcija i testova">
        <button type="button" class="search-close-btn" data-search-close>✕</button>
      </div>
      <div class="search-chips" data-search-chips></div>
      <div class="search-meta" data-search-meta></div>
      <div class="search-results" role="listbox" data-search-results></div>
      <div class="search-modal-foot"></div>
    </div>
  `;
  document.body.appendChild(modalBackdrop);
  inputEl=modalBackdrop.querySelector('.search-modal-input');
  listEl=modalBackdrop.querySelector('[data-search-results]');
  metaEl=modalBackdrop.querySelector('[data-search-meta]');
  chipsEl=modalBackdrop.querySelector('[data-search-chips]');

  modalBackdrop.addEventListener('click',e=>{if(e.target===modalBackdrop)closeSearch()});
  modalBackdrop.querySelector('[data-search-close]')?.addEventListener('click',closeSearch);
  inputEl.addEventListener('input',renderResults);
  inputEl.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'&&lastResults.length){e.preventDefault();activeIdx=(activeIdx+1)%lastResults.length;syncActive()}
    else if(e.key==='ArrowUp'&&lastResults.length){e.preventDefault();activeIdx=(activeIdx-1+lastResults.length)%lastResults.length;syncActive()}
    else if(e.key==='Enter'&&lastResults[activeIdx]){e.preventDefault();location.href=lastResults[activeIdx].url}
    else if(e.key==='Escape'){e.preventDefault();closeSearch()}
  });
  renderModalCopy();
}

function openSearch(prefill=''){
  ensureModal();
  lastFocus=document.activeElement;
  if(prefill&&inputEl)inputEl.value=prefill;
  renderModalCopy();
  modalBackdrop.classList.add('active');
  document.body.classList.add('search-open');
  setTimeout(()=>{inputEl?.focus();inputEl?.select()},20);
}

function closeSearch(){
  if(!modalBackdrop)return;
  modalBackdrop.classList.remove('active');
  document.body.classList.remove('search-open');
  if(lastFocus&&typeof lastFocus.focus==='function')lastFocus.focus();
}

let headerBtn=null,homeBar=null;

function mountUi(){
  const controls=document.querySelector('.site-controls');
  if(controls&&!controls.querySelector('.search-trigger')){
    headerBtn=document.createElement('button');
    headerBtn.type='button';
    headerBtn.className='search-trigger';
    headerBtn.addEventListener('click',()=>openSearch());
    controls.insertBefore(headerBtn,controls.firstChild);
  }
  const areaSection=document.querySelector('#oblasti .area-card-grid');
  if(areaSection&&!document.querySelector('.home-search-bar')){
    homeBar=document.createElement('button');
    homeBar.type='button';
    homeBar.className='home-search-bar';
    homeBar.addEventListener('click',()=>openSearch());
    areaSection.parentNode.insertBefore(homeBar,areaSection);
  }
  renderLabels();
}

function renderLabels(){
  const areaSection=document.querySelector('#oblasti .area-card-grid');
  if(areaSection&&(!homeBar||!homeBar.isConnected)){
    homeBar=document.createElement('button');
    homeBar.type='button';
    homeBar.className='home-search-bar';
    homeBar.addEventListener('click',()=>openSearch());
    areaSection.parentNode.insertBefore(homeBar,areaSection);
  }
  if(headerBtn){
    const lbl=tx('Pretraga','Претрага');
    headerBtn.innerHTML=`<span aria-hidden="true">🔍</span><em>${lbl}</em><kbd>Ctrl K</kbd>`;
    headerBtn.setAttribute('aria-label',tx('Pretraži lekcije i testove (Ctrl+K)','Претражи лекције и тестове (Ctrl+K)'));
    headerBtn.setAttribute('title',tx('Pretraga (Ctrl+K)','Претрага (Ctrl+K)'));
  }
  if(homeBar){
    homeBar.innerHTML=`<span aria-hidden="true">🔍</span><strong>${tx('Brza pretraga: ukucaj lekciju, pojam ili test (npr. skraćivanje, NZS, paralelogram)…','Брза претрага: укуцај лекцију, појам или тест (нпр. скраћивање, НЗС, паралелограм)…')}</strong><kbd>Ctrl K</kbd>`;
  }
  if(modalBackdrop?.classList.contains('active'))renderModalCopy();
}

document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault();
    if(modalBackdrop?.classList.contains('active'))closeSearch();
    else openSearch();
    return;
  }
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
    const tag=(document.activeElement?.tagName||'').toLowerCase();
    if(tag!=='input'&&tag!=='textarea'&&!document.activeElement?.isContentEditable){
      e.preventDefault();
      openSearch();
    }
  }
  if(e.key==='Escape'&&modalBackdrop?.classList.contains('active')){
    e.preventDefault();
    closeSearch();
  }
});

function registerItems(extraItems){
  if(!Array.isArray(extraItems))return;
  const existing=new Set(ITEMS.map(x=>x.url));
  extraItems.forEach(it=>{
    if(it&&it.url&&!existing.has(it.url)){
      ITEMS.push(it);
      INDEX.push(indexOne(it));
      existing.add(it.url);
    }
  });
}

/* Kompletan indeks za 6. razred (oblasti, 48 lekcija, 4 pripreme, 7 testova, 6 vežbanja i alati) */
registerItems([
  /* Alati i oblasti 6. razreda */
  {id:'g6-home',url:'/index.html?razred=6',area:'razred6',kind:'area',t:L('6. razred — Pregled svih 6 oblasti','6. разред — Преглед свих 6 области'),k:'sesti razred 6 razred celi brojevi trougao racionalni cetvorougao povrsina proporcionalnost procenti'},
  {id:'g6-podsetnik',url:'/podsetnik.html?razred=6',area:'razred6',kind:'tool',t:L('Podsetnik svih formula 6. razreda (48 lekcija)','Подсетник свих формула 6. разреда (48 лекција)'),k:'formule podsetnik puskice pravila definicije stampa pdf 6 razred sesti celi trougao racionalni cetvorougao povrsina procenti'},
  {id:'g6-takmicenje',url:'/takmicenje.html?razred=6',area:'razred6',kind:'tool',t:L('Takmičarski kutak — 6. razred (15 zadataka)','Такмичарски кутак — 6. разред (15 задатака)'),k:'takmicenje opstinsko okruzno olimpijada mozgalice daroviti 6 razred sesti'},
  {id:'g6-izvestaj',url:'/izvestaj.html?razred=6',area:'razred6',kind:'tool',t:L('Moj izveštaj napretka — 6. razred (A4 + JSON)','Мој извештај напретка — 6. разред (А4 + JSON)'),k:'izvestaj napredak ocene rezultati stampa pdf roditelji export import 6 razred sesti'},
  {id:'g6-celi',url:'/oblast.html?razred=6&oblast=celi-brojevi',area:'razred6',kind:'area',t:L('6. razred: Celi brojevi','6. разред: Цели бројеви'),k:'celi brojevi negativni apsolutna vrednost skup Z brojevna prava 6 razred'},
  {id:'g6-trougao',url:'/oblast.html?razred=6&oblast=trougao',area:'razred6',kind:'area',t:L('6. razred: Trougao','6. разред: Троугао'),k:'trougao uglovi transverzala nejednakost podudarnost SSS SUS USU 6 razred'},
  {id:'g6-racionalni',url:'/oblast.html?razred=6&oblast=racionalni-brojevi',area:'razred6',kind:'area',t:L('6. razred: Racionalni brojevi','6. разред: Рационални бројеви'),k:'racionalni brojevi skup Q negativni razlomci jednacine nejednacine 6 razred'},
  {id:'g6-cetvorougao',url:'/oblast.html?razred=6&oblast=cetvorougao',area:'razred6',kind:'area',t:L('6. razred: Četvorougao i preslikavanja','6. разред: Четвороугао и пресликавања'),k:'cetvorougao paralelogram romb kvadrat trapez deltoid simetrija vektori translacija 6 razred'},
  {id:'g6-povrsina',url:'/oblast.html?razred=6&oblast=povrsina',area:'razred6',kind:'area',t:L('6. razred: Površina trougla i četvorouglova','6. разред: Површина троугла и четвороуглова'),k:'povrsina jedinice ar hektar paralelogram trougao trapez romb deltoid slozene figure 6 razred'},
  {id:'g6-proporcionalnost',url:'/oblast.html?razred=6&oblast=proporcionalnost',area:'razred6',kind:'area',t:L('6. razred: Koordinate, proporcionalnost i procenti','6. разред: Координате, пропорционалност и проценти'),k:'koordinatni sistem kvadranti razmera proporcija direktna obrnuta proporcionalnost procenti popust dijagram prosek 6 razred'},
  {id:'g6-testovi',url:'/oblast.html?razred=6&oblast=testovi',area:'razred6',kind:'area',t:L('6. razred: Vežbanje i testovi (4 pismena + 7 testova)','6. разред: Вежбање и тестови (4 писмена + 7 тестова)'),k:'testovi pismeni zadatak priprema inicijalni zavrsni grupa a b 6 razred'},

  /* Pametno vežbanje (svih 6 oblasti 6. razreda) */
  {id:'g6-sp-celi',url:'/pametno-vezbanje.html?razred=6&oblast=celi-brojevi',area:'razred6',kind:'smart',t:L('Pametno vežbanje (6.) — Celi brojevi','Паметно вежбање (6.) — Цели бројеви'),k:'pametno vezbanje celi brojevi 6 razred'},
  {id:'g6-sp-trougao',url:'/pametno-vezbanje.html?razred=6&oblast=trougao',area:'razred6',kind:'smart',t:L('Pametno vežbanje (6.) — Trougao','Паметно вежбање (6.) — Троугао'),k:'pametno vezbanje trougao uglovi 6 razred'},
  {id:'g6-sp-racionalni',url:'/pametno-vezbanje.html?razred=6&oblast=racionalni-brojevi',area:'razred6',kind:'smart',t:L('Pametno vežbanje (6.) — Racionalni brojevi','Паметно вежбање (6.) — Рационални бројеви'),k:'pametno vezbanje racionalni brojevi skup Q 6 razred'},
  {id:'g6-sp-cetvorougao',url:'/pametno-vezbanje.html?razred=6&oblast=cetvorougao',area:'razred6',kind:'smart',t:L('Pametno vežbanje (6.) — Četvorougao','Паметно вежбање (6.) — Четвороугао'),k:'pametno vezbanje cetvorougao simetrija vektori 6 razred'},
  {id:'g6-sp-povrsina',url:'/pametno-vezbanje.html?razred=6&oblast=povrsina',area:'razred6',kind:'smart',t:L('Pametno vežbanje (6.) — Površina','Паметно вежбање (6.) — Површина'),k:'pametno vezbanje povrsina trougao trapez romb 6 razred'},
  {id:'g6-sp-proporcionalnost',url:'/pametno-vezbanje.html?razred=6&oblast=proporcionalnost',area:'razred6',kind:'smart',t:L('Pametno vežbanje (6.) — Proporcionalnost i procenti','Паметно вежбање (6.) — Пропорционалност и проценти'),k:'pametno vezbanje proporcionalnost procenti koordinate 6 razred'},

  /* 48 lekcija 6. razreda */
  {id:'g6-skup-celih',url:'/lekcija.html?razred=6&id=g6-skup-celih',area:'razred6',kind:'lesson',t:L('6. razred: Skup celih brojeva i brojevna prava','6. разред: Скуп целих бројева и бројевна права'),k:'celi brojevi skup Z brojevna prava negativni 6 razred'},
  {id:'g6-suprotni-apsolutna',url:'/lekcija.html?razred=6&id=g6-suprotni-apsolutna',area:'razred6',kind:'lesson',t:L('6. razred: Suprotni brojevi i apsolutna vrednost','6. разред: Супротни бројеви и апсолутна вредност'),k:'suprotni brojevi apsolutna vrednost rastojanje 6 razred'},
  {id:'g6-uporedjivanje-celih',url:'/lekcija.html?razred=6&id=g6-uporedjivanje-celih',area:'razred6',kind:'lesson',t:L('6. razred: Upoređivanje celih brojeva','6. разред: Упоређивање целих бројева'),k:'uporedjivanje celih brojeva veci manji negativni 6 razred'},
  {id:'g6-sabiranje-celih',url:'/lekcija.html?razred=6&id=g6-sabiranje-celih',area:'razred6',kind:'lesson',t:L('6. razred: Sabiranje celih brojeva','6. разред: Сабирање целих бројева'),k:'sabiranje celih brojeva znak zbir 6 razred'},
  {id:'g6-oduzimanje-celih',url:'/lekcija.html?razred=6&id=g6-oduzimanje-celih',area:'razred6',kind:'lesson',t:L('6. razred: Oduzimanje celih brojeva i rastojanje','6. разред: Одузимање целих бројева и растојање'),k:'oduzimanje celih brojeva rastojanje razlika 6 razred'},
  {id:'g6-zagrade-celi',url:'/lekcija.html?razred=6&id=g6-zagrade-celi',area:'razred6',kind:'lesson',t:L('6. razred: Sabiranje i oduzimanje — zagrade','6. разред: Сабирање и одузимање — заграде'),k:'oslobadjanje od zagrada celi brojevi 6 razred'},
  {id:'g6-mnozenje-celih',url:'/lekcija.html?razred=6&id=g6-mnozenje-celih',area:'razred6',kind:'lesson',t:L('6. razred: Množenje celih brojeva','6. разред: Множење целих бројева'),k:'mnozenje celih brojeva pravilo znakova minus puta minus 6 razred'},
  {id:'g6-deljenje-celih',url:'/lekcija.html?razred=6&id=g6-deljenje-celih',area:'razred6',kind:'lesson',t:L('6. razred: Deljenje celih brojeva','6. разред: Дељење целих бројева'),k:'deljenje celih brojeva kolicnik pravilo znakova 6 razred'},
  {id:'g6-izrazi-celi',url:'/lekcija.html?razred=6&id=g6-izrazi-celi',area:'razred6',kind:'lesson',t:L('6. razred: Brojevni izrazi u skupu Z','6. разред: Бројевни изрази у скупу Z'),k:'brojevni izrazi redosled operacija stepeni celi brojevi 6 razred'},
  {id:'g6-jednacine-celi',url:'/lekcija.html?razred=6&id=g6-jednacine-celi',area:'razred6',kind:'lesson',t:L('6. razred: Jednačine i nejednačine u skupu Z','6. разред: Једначине и неједначине у скупу Z'),k:'jednacine nejednacine celi brojevi apsolutna 6 razred'},

  {id:'g6-pojam-vrste-trougla',url:'/lekcija.html?razred=6&id=g6-pojam-vrste-trougla',area:'razred6',kind:'lesson',t:L('6. razred: Pojam i vrste trougla','6. разред: Појам и врсте троугла'),k:'trougao vrste jednakokraki jednakostranicni pravougli 6 razred'},
  {id:'g6-zbir-uglova-trougla',url:'/lekcija.html?razred=6&id=g6-zbir-uglova-trougla',area:'razred6',kind:'lesson',t:L('6. razred: Zbir unutrašnjih uglova trougla','6. разред: Збир унутрашњих углова троугла'),k:'zbir uglova trougla 180 stepeni 6 razred'},
  {id:'g6-spoljasnji-uglovi-trougla',url:'/lekcija.html?razred=6&id=g6-spoljasnji-uglovi-trougla',area:'razred6',kind:'lesson',t:L('6. razred: Spoljašnji uglovi trougla','6. разред: Спољашњи углови троугла'),k:'spoljasnji uglovi trougla 360 6 razred'},
  {id:'g6-uglovi-transverzala',url:'/lekcija.html?razred=6&id=g6-uglovi-transverzala',area:'razred6',kind:'lesson',t:L('6. razred: Uglovi na transverzali','6. разред: Углови на трансверзали'),k:'uglovi na transverzali paralelne prave saglasni naizmenicni 6 razred'},
  {id:'g6-odnos-stranica-nejednakost',url:'/lekcija.html?razred=6&id=g6-odnos-stranica-nejednakost',area:'razred6',kind:'lesson',t:L('6. razred: Odnos stranica i uglova i nejednakost trougla','6. разред: Однос страница и углова и неједнакост троугла'),k:'nejednakost trougla odnos stranica uglova 6 razred'},
  {id:'g6-podudarnost-trouglova',url:'/lekcija.html?razred=6&id=g6-podudarnost-trouglova',area:'razred6',kind:'lesson',t:L('6. razred: Podudarnost trouglova (SSS, SUS, USU, SSU)','6. разред: Подударност троуглова (SSS, SUS, USU, SSU)'),k:'podudarnost trouglova SSS SUS USU SSU dokaz 6 razred'},
  {id:'g6-znacajne-tacke-trougla',url:'/lekcija.html?razred=6&id=g6-znacajne-tacke-trougla',area:'razred6',kind:'lesson',t:L('6. razred: Značajne tačke i kružnice trougla','6. разред: Значајне тачке и кружнице троугла'),k:'znacajne tacke trougla ortocentar teziste opisana upisana kruznica 6 razred'},
  {id:'g6-konstrukcije-trouglova',url:'/lekcija.html?razred=6&id=g6-konstrukcije-trouglova',area:'razred6',kind:'lesson',t:L('6. razred: Konstrukcije trouglova','6. разред: Конструкције троуглова'),k:'konstrukcije trouglova sestar lenjir diskusija 6 razred'},

  {id:'g6-skup-racionalnih',url:'/lekcija.html?razred=6&id=g6-skup-racionalnih',area:'razred6',kind:'lesson',t:L('6. razred: Skup racionalnih brojeva i brojevna prava','6. разред: Скуп рационалних бројева и бројевна права'),k:'racionalni brojevi skup Q brojevna prava negativni razlomci 6 razred'},
  {id:'g6-suprotni-apsolutna-q',url:'/lekcija.html?razred=6&id=g6-suprotni-apsolutna-q',area:'razred6',kind:'lesson',t:L('6. razred: Apsolutna vrednost i suprotni racionalni brojevi','6. разред: Апсолутна вредност и супротни рационални бројеви'),k:'apsolutna vrednost suprotni racionalni brojevi skup Q 6 razred'},
  {id:'g6-ekvivalentni-decimalni',url:'/lekcija.html?razred=6&id=g6-ekvivalentni-decimalni',area:'razred6',kind:'lesson',t:L('6. razred: Ekvivalentni razlomci i decimalni zapis','6. разред: Еквивалентни разломци и децимални запис'),k:'ekvivalentni razlomci periodicni decimalni zapis 6 razred'},
  {id:'g6-uporedjivanje-q',url:'/lekcija.html?razred=6&id=g6-uporedjivanje-q',area:'razred6',kind:'lesson',t:L('6. razred: Upoređivanje racionalnih brojeva','6. разред: Упоређивање рационалних бројева'),k:'uporedjivanje racionalnih brojeva negativni razlomci 6 razred'},
  {id:'g6-sabiranje-oduzimanje-q',url:'/lekcija.html?razred=6&id=g6-sabiranje-oduzimanje-q',area:'razred6',kind:'lesson',t:L('6. razred: Sabiranje i oduzimanje u skupu Q','6. разред: Сабирање и одузимање у скупу Q'),k:'sabiranje oduzimanje racionalni brojevi skup Q 6 razred'},
  {id:'g6-mnozenje-q',url:'/lekcija.html?razred=6&id=g6-mnozenje-q',area:'razred6',kind:'lesson',t:L('6. razred: Množenje racionalnih brojeva','6. разред: Множење рационалних бројева'),k:'mnozenje racionalnih brojeva unakrsno skracivanje precrtavanje 6 razred'},
  {id:'g6-deljenje-q',url:'/lekcija.html?razred=6&id=g6-deljenje-q',area:'razred6',kind:'lesson',t:L('6. razred: Deljenje racionalnih brojeva','6. разред: Дељење рационалних бројева'),k:'deljenje racionalnih brojeva reciprocan dvojni razlomak 6 razred'},
  {id:'g6-izrazi-q',url:'/lekcija.html?razred=6&id=g6-izrazi-q',area:'razred6',kind:'lesson',t:L('6. razred: Složeni brojevni izrazi u skupu Q','6. разред: Сложени бројевни изрази у скупу Q'),k:'slozeni brojevni izrazi skup Q zagrade 6 razred'},
  {id:'g6-jednacine-q',url:'/lekcija.html?razred=6&id=g6-jednacine-q',area:'razred6',kind:'lesson',t:L('6. razred: Jednačine u skupu Q','6. разред: Једначине у скупу Q'),k:'jednacine u skupu Q racionalni brojevi 6 razred'},
  {id:'g6-nejednacine-q',url:'/lekcija.html?razred=6&id=g6-nejednacine-q',area:'razred6',kind:'lesson',t:L('6. razred: Nejednačine u skupu Q','6. разред: Неједначине у скупу Q'),k:'nejednacine u skupu Q obrtanje znaka negativan broj 6 razred'},

  {id:'g6-cetvorougao-uglovi',url:'/lekcija.html?razred=6&id=g6-cetvorougao-uglovi',area:'razred6',kind:'lesson',t:L('6. razred: Četvorougao, dijagonale i zbir uglova','6. разред: Четвороугао, дијагонале и збир углова'),k:'cetvorougao dijagonale zbir uglova 360 6 razred'},
  {id:'g6-paralelogram-osobine',url:'/lekcija.html?razred=6&id=g6-paralelogram-osobine',area:'razred6',kind:'lesson',t:L('6. razred: Paralelogram i njegove osobine','6. разред: Паралелограм и његове особине'),k:'paralelogram osobine dijagonale stranice uglovi 6 razred'},
  {id:'g6-pravougaonik-romb-kvadrat',url:'/lekcija.html?razred=6&id=g6-pravougaonik-romb-kvadrat',area:'razred6',kind:'lesson',t:L('6. razred: Pravougaonik, romb i kvadrat','6. разред: Правоугаоник, ромб и квадрат'),k:'pravougaonik romb kvadrat dijagonale 6 razred'},
  {id:'g6-trapez-srednja-linija',url:'/lekcija.html?razred=6&id=g6-trapez-srednja-linija',area:'razred6',kind:'lesson',t:L('6. razred: Trapez i srednja linija trapeza','6. разред: Трапез и средња линија трапеза'),k:'trapez jednakokraki pravougli srednja linija 6 razred'},
  {id:'g6-deltoid',url:'/lekcija.html?razred=6&id=g6-deltoid',area:'razred6',kind:'lesson',t:L('6. razred: Deltoid','6. разред: Делтоид'),k:'deltoid osa simetrije normalne dijagonale 6 razred'},
  {id:'g6-osna-centralna-simetrija',url:'/lekcija.html?razred=6&id=g6-osna-centralna-simetrija',area:'razred6',kind:'lesson',t:L('6. razred: Osna i centralna simetrija','6. разред: Осна и централна симетрија'),k:'osna centralna simetrija x osa y osa koordinatni pocetak 6 razred'},
  {id:'g6-vektori-translacija',url:'/lekcija.html?razred=6&id=g6-vektori-translacija',area:'razred6',kind:'lesson',t:L('6. razred: Vektori i translacija','6. разред: Вектори и транслација'),k:'vektori translacija intenzitet pravac smer koordinate 6 razred'},
  {id:'g6-konstrukcije-cetvorouglova',url:'/lekcija.html?razred=6&id=g6-konstrukcije-cetvorouglova',area:'razred6',kind:'lesson',t:L('6. razred: Konstrukcije četvorouglova','6. разред: Конструкције четвороуглова'),k:'konstrukcije cetvorouglova paralelogram romb trapez sestar 6 razred'},

  {id:'g6-merenje-povrsine-jedinice',url:'/lekcija.html?razred=6&id=g6-merenje-povrsine-jedinice',area:'razred6',kind:'lesson',t:L('6. razred: Merenje površine i jedinice','6. разред: Мерење површине и јединице'),k:'merenje povrsine jedinice ar hektar m2 dm2 cm2 6 razred'},
  {id:'g6-povrsina-pravougaonika-paralelograma',url:'/lekcija.html?razred=6&id=g6-povrsina-pravougaonika-paralelograma',area:'razred6',kind:'lesson',t:L('6. razred: Površina pravougaonika, kvadrata i paralelograma','6. разред: Површина правоугаоника, квадрата и паралелограма'),k:'povrsina pravougaonik kvadrat paralelogram dve visine 6 razred'},
  {id:'g6-povrsina-trougla',url:'/lekcija.html?razred=6&id=g6-povrsina-trougla',area:'razred6',kind:'lesson',t:L('6. razred: Površina trougla','6. разред: Површина троугла'),k:'povrsina trougla pravougli visina na hipotenuzu tezisna duz 6 razred'},
  {id:'g6-povrsina-trapeza',url:'/lekcija.html?razred=6&id=g6-povrsina-trapeza',area:'razred6',kind:'lesson',t:L('6. razred: Površina trapeza','6. разред: Површина трапеза'),k:'povrsina trapeza srednja linija visina 6 razred'},
  {id:'g6-povrsina-romba-deltoida',url:'/lekcija.html?razred=6&id=g6-povrsina-romba-deltoida',area:'razred6',kind:'lesson',t:L('6. razred: Površina romba i deltoida','6. разред: Површина ромба и делтоида'),k:'povrsina romb deltoid normalne dijagonale kvadrat 6 razred'},
  {id:'g6-povrsina-slozenih-figura',url:'/lekcija.html?razred=6&id=g6-povrsina-slozenih-figura',area:'razred6',kind:'lesson',t:L('6. razred: Površina složenih figura','6. разред: Површина сложених фигура'),k:'povrsina slozenih figura razlaganje dopunjavanje uokvirivanje staza 6 razred'},

  {id:'g6-koordinatni-sistem',url:'/lekcija.html?razred=6&id=g6-koordinatni-sistem',area:'razred6',kind:'lesson',t:L('6. razred: Pravougli koordinatni sistem (4 kvadranta)','6. разред: Правоугли координатни систем (4 квадранта)'),k:'koordinatni sistem kvadranti apscisa ordinata tacke 6 razred'},
  {id:'g6-razmera-proporcija',url:'/lekcija.html?razred=6&id=g6-razmera-proporcija',area:'razred6',kind:'lesson',t:L('6. razred: Razmera i proporcija','6. разред: Размера и пропорција'),k:'razmera proporcija spoljasnji unutrasnji karta podela u razmeri 6 razred'},
  {id:'g6-direktna-proporcionalnost',url:'/lekcija.html?razred=6&id=g6-direktna-proporcionalnost',area:'razred6',kind:'lesson',t:L('6. razred: Direktna proporcionalnost','6. разред: Директна пропорционалност'),k:'direktna proporcionalnost pravilo trojno grafik prava kolicnik 6 razred'},
  {id:'g6-obrnuta-proporcionalnost',url:'/lekcija.html?razred=6&id=g6-obrnuta-proporcionalnost',area:'razred6',kind:'lesson',t:L('6. razred: Obrnuta proporcionalnost','6. разред: Обрнута пропорционалност'),k:'obrnuta proporcionalnost hiperbola radnici dani brzina vreme 6 razred'},
  {id:'g6-procenti-primena',url:'/lekcija.html?razred=6&id=g6-procenti-primena',area:'razred6',kind:'lesson',t:L('6. razred: Procenti i primena u praksi','6. разред: Проценти и примена у пракси'),k:'procenti popust poskupljenje snizenje stara cena kamata 6 razred'},
  {id:'g6-tabele-dijagrami-podaci',url:'/lekcija.html?razred=6&id=g6-tabele-dijagrami-podaci',area:'razred6',kind:'lesson',t:L('6. razred: Tabele, dijagrami i tumačenje podataka','6. разред: Табеле, дијаграми и тумачење података'),k:'tabele dijagrami kruzni stubicasti aritmeticka sredina prosek 6 razred'},

  /* Pripreme za 1.–4. pismeni i 7 pismenih testova 6. razreda */
  {id:'g6-priprema-pismeni-1',url:'/lekcija.html?razred=6&id=g6-priprema-pismeni-1',area:'razred6',kind:'practice',t:L('6. razred: Priprema za 1. pismeni zadatak','6. разред: Припрема за 1. писмени задатак'),k:'1 pismeni zadatak priprema celi brojevi 6 razred'},
  {id:'g6-priprema-pismeni-2',url:'/lekcija.html?razred=6&id=g6-priprema-pismeni-2',area:'razred6',kind:'practice',t:L('6. razred: Priprema za 2. pismeni zadatak','6. разред: Припрема за 2. писмени задатак'),k:'2 pismeni zadatak priprema trougao racionalni 6 razred'},
  {id:'g6-priprema-pismeni-3',url:'/lekcija.html?razred=6&id=g6-priprema-pismeni-3',area:'razred6',kind:'practice',t:L('6. razred: Priprema za 3. pismeni zadatak','6. разред: Припрема за 3. писмени задатак'),k:'3 pismeni zadatak priprema cetvorougao simetrija vektori 6 razred'},
  {id:'g6-priprema-pismeni-4',url:'/lekcija.html?razred=6&id=g6-priprema-pismeni-4',area:'razred6',kind:'practice',t:L('6. razred: Priprema za 4. pismeni zadatak','6. разред: Припрема за 4. писмени задатак'),k:'4 pismeni zadatak priprema povrsina proporcionalnost procenti 6 razred'},
  {id:'g6-inicijalni-test',url:'/lekcija.html?razred=6&id=g6-inicijalni-test',area:'razred6',kind:'test',t:L('6. razred: Inicijalni test (Grupa A i B)','6. разред: Иницијални тест (Група А и Б)'),k:'inicijalni test 6 razred obnova 5 razreda 100 poena'},
  {id:'g6-test-celi',url:'/lekcija.html?razred=6&id=g6-test-celi',area:'razred6',kind:'test',t:L('6. razred: Završni test — Celi brojevi','6. разред: Завршни тест — Цели бројеви'),k:'zavrsni test pismeni celi brojevi 6 razred'},
  {id:'g6-test-trougao',url:'/lekcija.html?razred=6&id=g6-test-trougao',area:'razred6',kind:'test',t:L('6. razred: Završni test — Trougao','6. разред: Завршни тест — Троугао'),k:'zavrsni test pismeni trougao 6 razred'},
  {id:'g6-test-racionalni',url:'/lekcija.html?razred=6&id=g6-test-racionalni',area:'razred6',kind:'test',t:L('6. razred: Završni test — Racionalni brojevi','6. разред: Завршни тест — Рационални бројеви'),k:'zavrsni test pismeni racionalni brojevi 6 razred'},
  {id:'g6-test-cetvorougao',url:'/lekcija.html?razred=6&id=g6-test-cetvorougao',area:'razred6',kind:'test',t:L('6. razred: Završni test — Četvorougao','6. разред: Завршни тест — Четвороугао'),k:'zavrsni test pismeni cetvorougao 6 razred'},
  {id:'g6-test-povrsina',url:'/lekcija.html?razred=6&id=g6-test-povrsina',area:'razred6',kind:'test',t:L('6. razred: Završni test — Površina','6. разред: Завршни тест — Површина'),k:'zavrsni test pismeni povrsina 6 razred'},
  {id:'g6-test-proporcionalnost',url:'/lekcija.html?razred=6&id=g6-test-proporcionalnost',area:'razred6',kind:'test',t:L('6. razred: Završni test — Proporcionalnost i procenti','6. разред: Завршни тест — Пропорционалност и проценти'),k:'zavrsni test pismeni proporcionalnost procenti 6 razred'}
]);

/* Kompletan indeks za 7. razred (aktivne oblasti, lekcije, priprema, testovi, vežbanje i alati) */
(function registerGrade7(){
  const cat=window.MatematikONG7Catalog;
  if(!cat)return;
  const P7=(lat,cyr)=>L('7. razred: '+lat,'7. разред: '+cyr);
  const AREA_KEYS7={
    'realni-brojevi':'realni brojevi kvadratni koren skup R iracionalni racionalisanje jednacine',
    'pitagora':'pitagorina teorema hipotenuza kateta pitagorine trojke koordinate rastojanje',
    'stepeni':'stepeni stepen izlozilac standardni naucni zapis negativan izlozilac potencija',
    'mnogougao':'mnogougao dijagonale uglovi pravilni karakteristicni trougao opisana upisana kruznica sestougao povrsina konstrukcija',
    'polinomi':'polinomi monomi algebarski izrazi kvadrat binoma razlika kvadrata rastavljanje na cinioce izvlacenje grupisanje',
    'krug-podaci':'krug kruznica tangenta centralni periferijski ugao obim povrsina luk isecak prsten rotacija prosek medijana mod frekvencija dijagram'
  };
  const LESSON_IDS7={
    'realni-brojevi':['g7-kvadrat-broja','g7-kvadratni-koren','g7-iracionalni-realni','g7-priblizne-vrednosti','g7-mnozenje-deljenje-korena','g7-delimicno-korenovanje','g7-racionalisanje-izrazi','g7-jednacine-koren'],
    'pitagora':['g7-pitagora-dokaz','g7-pitagora-racunanje','g7-obrnuta-konstrukcija','g7-pitagora-pravougaonik-kvadrat','g7-pitagora-trougao','g7-pitagora-romb','g7-pitagora-trapez','g7-pitagora-koordinate'],
    'stepeni':['g7-stepen-prirodni','g7-mnozenje-deljenje-stepena','g7-stepenovanje-stepena','g7-stepen-celi','g7-standardni-zapis','g7-izrazi-stepeni'],
    'mnogougao':['g7-mnogougao-dijagonale','g7-mnogougao-uglovi','g7-pravilni-mnogougao','g7-kruznice-mnogougla','g7-konstrukcija-mnogougla','g7-povrsina-mnogougla'],
    'polinomi':['g7-algebarski-izrazi','g7-monomi','g7-polinomi-sabiranje','g7-polinomi-mnozenje','g7-kvadrat-binoma','g7-razlika-kvadrata','g7-rastavljanje-izvlacenje','g7-rastavljanje-formule'],
    'krug-podaci':['g7-krug-tangenta','g7-centralni-periferijski','g7-obim-kruga-luk','g7-povrsina-kruga','g7-isecak-prsten','g7-rotacija','g7-prosek-medijana-mod','g7-tabele-frekvencija']
  };
  const items=[
    {id:'g7-home',url:'/index.html?razred=7',area:'razred7',kind:'area',t:L('7. razred — Pregled svih 6 oblasti','7. разред — Преглед свих 6 области'),k:'sedmi razred 7 razred realni brojevi pitagora stepeni mnogougao polinomi krug rotacija statistika'},
    {id:'g7-podsetnik',url:'/podsetnik.html?razred=7',area:'razred7',kind:'tool',t:L('Podsetnik svih formula 7. razreda (44 lekcije)','Подсетник свих формула 7. разреда (44 лекције)'),k:'formule podsetnik puskice pravila stampa pdf 7 razred sedmi koren pitagora stepeni polinomi krug'},
    {id:'g7-takmicenje',url:'/takmicenje.html?razred=7',area:'razred7',kind:'tool',t:L('Takmičarski kutak — 7. razred (15 zadataka)','Такмичарски кутак — 7. разред (15 задатака)'),k:'takmicenje opstinsko okruzno olimpijada mozgalice daroviti tezi zadaci 7 razred sedmi'},
    {id:'g7-izvestaj',url:'/izvestaj.html?razred=7',area:'razred7',kind:'tool',t:L('Moj izveštaj napretka — 7. razred (A4 + JSON)','Мој извештај напретка — 7. разред (А4 + JSON)'),k:'izvestaj napredak ocene rezultati stampa pdf roditelji export import 7 razred sedmi'},
    {id:'g7-testovi',url:'/oblast.html?razred=7&oblast=testovi',area:'razred7',kind:'area',t:L('7. razred: Vežbanje i testovi','7. разред: Вежбање и тестови'),k:'testovi pismeni zadatak priprema inicijalni zavrsni grupa a b 7 razred'}
  ];
  Object.entries(LESSON_IDS7).forEach(([areaKey,ids])=>{
    const a=cat.areas?.[areaKey];
    if(!a)return;
    items.push({id:'g7-area-'+areaKey,url:`/oblast.html?razred=7&oblast=${areaKey}`,area:'razred7',kind:'area',t:P7(a.title[0],a.title[1]),k:AREA_KEYS7[areaKey]+' 7 razred'});
    items.push({id:'g7-sp-'+areaKey,url:`/pametno-vezbanje.html?razred=7&oblast=${areaKey}`,area:'razred7',kind:'smart',t:P7('Pametno vežbanje — '+a.title[0],'Паметно вежбање — '+a.title[1]),k:'pametno vezbanje '+AREA_KEYS7[areaKey]+' 7 razred'});
    ids.forEach((id,i)=>{
      const pl=a.plannedLessons?.[i];
      if(!pl)return;
      items.push({id,url:`/lekcija.html?razred=7&id=${id}`,area:'razred7',kind:'lesson',t:P7(pl[0],pl[1]),k:AREA_KEYS7[areaKey]+' 7 razred'});
    });
  });
  items.push(
    {id:'g7-priprema-pismeni-1',url:'/lekcija.html?razred=7&id=g7-priprema-pismeni-1',area:'razred7',kind:'practice',t:P7('Priprema za 1. pismeni zadatak','Припрема за 1. писмени задатак'),k:'1 pismeni zadatak priprema realni brojevi pitagora 7 razred'},
    {id:'g7-inicijalni-test',url:'/lekcija.html?razred=7&id=g7-inicijalni-test',area:'razred7',kind:'test',t:P7('Inicijalni test (Grupa A i B)','Иницијални тест (Група А и Б)'),k:'inicijalni test 7 razred obnova 6 razreda 100 poena'},
    {id:'g7-test-realni',url:'/lekcija.html?razred=7&id=g7-test-realni',area:'razred7',kind:'test',t:P7('Završni test — Realni brojevi i kvadratni koren','Завршни тест — Реални бројеви и квадратни корен'),k:'zavrsni test pismeni realni brojevi koren 7 razred'},
    {id:'g7-test-pitagora',url:'/lekcija.html?razred=7&id=g7-test-pitagora',area:'razred7',kind:'test',t:P7('Završni test — Pitagorina teorema','Завршни тест — Питагорина теорема'),k:'zavrsni test pismeni pitagora 7 razred'},
    {id:'g7-test-stepeni',url:'/lekcija.html?razred=7&id=g7-test-stepeni',area:'razred7',kind:'test',t:P7('Završni test — Stepeni i standardni zapis','Завршни тест — Степени и стандардни запис'),k:'zavrsni test pismeni stepeni standardni zapis 7 razred'},
    {id:'g7-priprema-pismeni-2',url:'/lekcija.html?razred=7&id=g7-priprema-pismeni-2',area:'razred7',kind:'practice',t:P7('Priprema za 2. pismeni zadatak','Припрема за 2. писмени задатак'),k:'2 pismeni zadatak priprema stepeni mnogougao 7 razred'},
    {id:'g7-test-mnogougao',url:'/lekcija.html?razred=7&id=g7-test-mnogougao',area:'razred7',kind:'test',t:P7('Završni test — Mnogougao','Завршни тест — Многоугао'),k:'zavrsni test pismeni mnogougao dijagonale uglovi sestougao 7 razred'},
    {id:'g7-priprema-pismeni-3',url:'/lekcija.html?razred=7&id=g7-priprema-pismeni-3',area:'razred7',kind:'practice',t:P7('Priprema za 3. pismeni zadatak','Припрема за 3. писмени задатак'),k:'3 pismeni zadatak priprema polinomi binom razlika kvadrata rastavljanje 7 razred'},
    {id:'g7-test-polinomi',url:'/lekcija.html?razred=7&id=g7-test-polinomi',area:'razred7',kind:'test',t:P7('Završni test — Polinomi','Завршни тест — Полиноми'),k:'zavrsni test pismeni polinomi monomi kvadrat binoma razlika kvadrata rastavljanje 7 razred'},
    {id:'g7-priprema-pismeni-4',url:'/lekcija.html?razred=7&id=g7-priprema-pismeni-4',area:'razred7',kind:'practice',t:P7('Priprema za 4. pismeni zadatak','Припрема за 4. писмени задатак'),k:'4 pismeni zadatak priprema krug tangenta luk isecak prsten rotacija medijana 7 razred'},
    {id:'g7-test-krug-podaci',url:'/lekcija.html?razred=7&id=g7-test-krug-podaci',area:'razred7',kind:'test',t:P7('Završni test — Krug, rotacija i obrada podataka','Завршни тест — Круг, ротација и обрада података'),k:'zavrsni test pismeni krug rotacija prosek medijana mod dijagram 7 razred'}
  );
  registerItems(items);
})();

/* Kompletan indeks za 8. razred (aktivne oblasti, lekcije, testovi, vežbanje i alati) */
(function registerGrade8(){
  const cat=window.MatematikONG8Catalog;
  if(!cat)return;
  const P8=(lat,cyr)=>L('8. razred: '+lat,'8. разред: '+cyr);
  const AREA_KEYS8={
    'slicnost':'slicnost talesova teorema proporcionalnost duzi razmera geometrijska sredina UU SUS SSS euklidove teoreme visina projekcija odnos obima povrsina k2 senka ogledalo reka karta',
    'linearne-funkcije':'linearne jednacine nejednacine diskusija intervali tekstualni zadaci funkcija y kx n koeficijent pravca odsecak grafik nula znak tok rastuca opadajuca paralelne prave tarifa',
    'sistemi':'sistemi linearnih jednacina dve nepoznate graficko resavanje presek pravih metoda zamene metoda suprotnih koeficijenata slozeni razlomci diskusija parametar dvocifreni camac reka',
    'prizma-piramida':'prostor tacka prava ravan mimoilazne projekcija kocka kvadar prostorna dijagonala prizma pravilna trostrana cetvorostrana sestostrana piramida apotema tetraedar zapremina povrsina',
    'obrtna-tela':'obrtna tela valjak kupa lopta sfera osni presek ravnostrani valjak ravnostrana kupa izvodnica kruzni isecak omotac presek ravni veliki krug polulopta silos kapsula pretapanje pi',
    'mala-matura':'mala matura zavrsni ispit probni test sistematizacija brojevi procenti stepeni koreni algebra polinomi funkcija sistemi planimetrija stereometrija merenje jedinice litri podaci medijana mod strategija'
  };
  const LESSON_IDS8={
    'slicnost':['g8-proporcionalnost-duzi','g8-talesova-teorema','g8-slicnost-trouglova','g8-euklidove-teoreme','g8-obim-povrsina-slicnih','g8-primena-slicnosti'],
    'linearne-funkcije':['g8-linearne-jednacine','g8-linearne-nejednacine','g8-tekstualni-zadaci-jednacine','g8-pojam-funkcije','g8-linearna-funkcija','g8-grafik-nula-znak','g8-tok-paralelne-prave','g8-primena-linearne-funkcije'],
    'sistemi':['g8-jednacina-dve-nepoznate','g8-metoda-zamene','g8-metoda-suprotnih','g8-slozeni-sistemi','g8-diskusija-sistema','g8-primena-sistema'],
    'prizma-piramida':['g8-tacka-prava-ravan','g8-kocka-kvadar','g8-prava-prizma','g8-pravilna-prizma','g8-piramida-elementi','g8-cetvorostrana-piramida','g8-trostrana-sestostrana-piramida','g8-slozeni-prizma-piramida'],
    'obrtna-tela':['g8-valjak','g8-valjak-presek','g8-kupa','g8-kupa-presek','g8-lopta','g8-slozena-obrtna'],
    'mala-matura':['g8-mm-brojevi','g8-mm-algebra','g8-mm-planimetrija','g8-mm-stereometrija','g8-mm-podaci','g8-mm-strategija']
  };
  const items=[
    {id:'g8-home',url:'/index.html?razred=8',area:'razred8',kind:'area',t:L('8. razred — Pregled svih 6 oblasti','8. разред — Преглед свих 6 области'),k:'osmi razred 8 razred slicnost tales euklid linearna funkcija sistemi prizma piramida valjak kupa lopta mala matura'},
    {id:'g8-podsetnik',url:'/podsetnik.html?razred=8',area:'razred8',kind:'tool',t:L('Podsetnik svih formula 8. razreda (40 lekcija)','Подсетник свих формула 8. разреда (40 лекција)'),k:'formule podsetnik puskice pravila stampa pdf 8 razred osmi slicnost tales euklid prizma piramida valjak kupa lopta mala matura'},
    {id:'g8-takmicenje',url:'/takmicenje.html?razred=8',area:'razred8',kind:'tool',t:L('Takmičarski kutak — 8. razred (15 zadataka)','Такмичарски кутак — 8. разред (15 задатака)'),k:'takmicenje opstinsko okruzno olimpijada mozgalice daroviti tezi zadaci 8 razred osmi'},
    {id:'g8-izvestaj',url:'/izvestaj.html?razred=8',area:'razred8',kind:'tool',t:L('Moj izveštaj napretka — 8. razred (A4 + JSON)','Мој извештај напретка — 8. разред (А4 + JSON)'),k:'izvestaj napredak ocene rezultati stampa pdf roditelji export import 8 razred osmi'},
    {id:'g8-testovi',url:'/oblast.html?razred=8&oblast=testovi',area:'razred8',kind:'area',t:L('8. razred: Vežbanje i testovi','8. разред: Вежбање и тестови'),k:'testovi pismeni zadatak priprema inicijalni zavrsni grupa a b 8 razred mala matura'}
  ];
  Object.entries(LESSON_IDS8).forEach(([areaKey,ids])=>{
    const a=cat.areas?.[areaKey];
    if(!a)return;
    items.push({id:'g8-area-'+areaKey,url:`/oblast.html?razred=8&oblast=${areaKey}`,area:'razred8',kind:'area',t:P8(a.title[0],a.title[1]),k:AREA_KEYS8[areaKey]+' 8 razred'});
    items.push({id:'g8-sp-'+areaKey,url:`/pametno-vezbanje.html?razred=8&oblast=${areaKey}`,area:'razred8',kind:'smart',t:P8('Pametno vežbanje — '+a.title[0],'Паметно вежбање — '+a.title[1]),k:'pametno vezbanje '+AREA_KEYS8[areaKey]+' 8 razred'});
    ids.forEach((id,i)=>{
      const pl=a.plannedLessons?.[i];
      if(!pl)return;
      items.push({id,url:`/lekcija.html?razred=8&id=${id}`,area:'razred8',kind:'lesson',t:P8(pl[0],pl[1]),k:AREA_KEYS8[areaKey]+' 8 razred'});
    });
  });
  items.push(
    {id:'g8-priprema-pismeni-1',url:'/lekcija.html?razred=8&id=g8-priprema-pismeni-1',area:'razred8',kind:'practice',t:P8('Priprema za 1. pismeni zadatak','Припрема за 1. писмени задатак'),k:'1 pismeni zadatak priprema slicnost tales euklid linearna funkcija jednacine 8 razred'},
    {id:'g8-priprema-pismeni-2',url:'/lekcija.html?razred=8&id=g8-priprema-pismeni-2',area:'razred8',kind:'practice',t:P8('Priprema za 2. pismeni zadatak','Припрема за 2. писмени задатак'),k:'2 pismeni zadatak priprema linearna funkcija sistemi zamena suprotni diskusija 8 razred'},
    {id:'g8-priprema-pismeni-3',url:'/lekcija.html?razred=8&id=g8-priprema-pismeni-3',area:'razred8',kind:'practice',t:P8('Priprema za 3. pismeni zadatak','Припрема за 3. писмени задатак'),k:'3 pismeni zadatak priprema kocka kvadar prizma piramida apotema zapremina 8 razred'},
    {id:'g8-priprema-pismeni-4',url:'/lekcija.html?razred=8&id=g8-priprema-pismeni-4',area:'razred8',kind:'practice',t:P8('Priprema za 4. pismeni zadatak','Припрема за 4. писмени задатак'),k:'4 pismeni zadatak priprema obrtna tela valjak kupa lopta sfera isecak silos 8 razred'},
    {id:'g8-inicijalni-test',url:'/lekcija.html?razred=8&id=g8-inicijalni-test',area:'razred8',kind:'test',t:P8('Inicijalni test (Grupa A i B)','Иницијални тест (Група А и Б)'),k:'inicijalni test 8 razred obnova 7 razreda 100 poena'},
    {id:'g8-test-slicnost',url:'/lekcija.html?razred=8&id=g8-test-slicnost',area:'razred8',kind:'test',t:P8('Završni test — Sličnost i Talesova teorema','Завршни тест — Сличност и Талесова теорема'),k:'zavrsni test pismeni slicnost tales euklid 8 razred'},
    {id:'g8-test-linearne',url:'/lekcija.html?razred=8&id=g8-test-linearne',area:'razred8',kind:'test',t:P8('Završni test — Linearne jednačine i funkcija','Завршни тест — Линеарне једначине и функција'),k:'zavrsni test pismeni linearne jednacine nejednacine funkcija grafik nula paralelne 8 razred'},
    {id:'g8-test-sistemi',url:'/lekcija.html?razred=8&id=g8-test-sistemi',area:'razred8',kind:'test',t:P8('Završni test — Sistemi linearnih jednačina','Завршни тест — Системи линеарних једначина'),k:'zavrsni test pismeni sistemi zamena suprotni koeficijenti diskusija 8 razred'},
    {id:'g8-test-prizma-piramida',url:'/lekcija.html?razred=8&id=g8-test-prizma-piramida',area:'razred8',kind:'test',t:P8('Završni test — Prizma i piramida','Завршни тест — Призма и пирамида'),k:'zavrsni test pismeni kocka kvadar prizma piramida apotema tetraedar 8 razred'},
    {id:'g8-test-obrtna-tela',url:'/lekcija.html?razred=8&id=g8-test-obrtna-tela',area:'razred8',kind:'test',t:P8('Završni test — Obrtna tela','Завршни тест — Обртна тела'),k:'zavrsni test pismeni obrtna tela valjak kupa lopta sfera isecak silos kapsula 8 razred'},
    {id:'g8-probni-mala-matura',url:'/lekcija.html?razred=8&id=g8-probni-mala-matura',area:'razred8',kind:'test',t:P8('Probni završni ispit — Mala matura (Komplet A i B)','Пробни завршни испит — Мала матура (Комплет А и Б)'),k:'probni zavrsni ispit mala matura komplet a b 20 bodova 100 poena 8 razred'}
  );
  registerItems(items);
})();

window.renderSiteSearch=renderLabels;
window.MatematikONSearch={open:openSearch,close:closeSearch,search:searchItems,registerItems,norm,ITEMS};
mountUi();
})();
