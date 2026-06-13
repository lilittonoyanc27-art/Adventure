import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    armenian: "Ես Հայաստանից եմ:",
    spanish: "Yo ______ de Armenia.",
    options: ["soy", "estoy"],
    correct: "soy",
    verbType: "ser",
    explanation: "Օգտագործվում է SER-ը (soy), քանի որ այն ցույց է տալիս անձի ծագումը կամ ծննդավայրը (origen/procedencia):",
    difficulty: "easy"
  },
  {
    id: 2,
    armenian: "Ես Երևանում եմ հիմա:",
    spanish: "Yo ______ en Ereván ahora.",
    options: ["estoy", "soy"],
    correct: "estoy",
    verbType: "estar",
    explanation: "Օգտագործվում է ESTAR-ը (estoy), քանի որ այն մատնանշում է ֆիզիկական գտնվելու վայրը (ubicación)՝ անկախ նրանից, թե դա ժամանակավոր է, թե մշտական։",
    difficulty: "easy"
  },
  {
    id: 3,
    armenian: "Նա բժիշկ է:",
    spanish: "Él ______ médico.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "Օգտագործվում է SER-ը (es), քանի որ այն նշում է մասնագիտությունը կամ զբաղմունքը (profesión/ocupación)։",
    difficulty: "easy"
  },
  {
    id: 4,
    armenian: "Ապուրը տաք է [տվյալ պահին]։",
    spanish: "La sopa ______ caliente.",
    options: ["está", "es"],
    correct: "está",
    verbType: "estar",
    explanation: "Օգտագործվում է ESTAR-ը (está), քանի որ այն նկարագրում է ժամանակավոր ֆիզիկական վիճակ (estado físico o de temperatura)։ Ապուրը միշտ տաք չէ, այն կարող է սառչել։",
    difficulty: "medium"
  },
  {
    id: 5,
    armenian: "Մենք ընկերներ ենք:",
    spanish: "Nosotros ______ amigos.",
    options: ["somos", "estamos"],
    correct: "somos",
    verbType: "ser",
    explanation: "Օգտագործվում է SER-ը (somos) մարդկանց միջև հարաբերությունները (relaciones/vínculos) արտահայտելու համար:",
    difficulty: "easy"
  },
  {
    id: 6,
    armenian: "Նրանք տխուր են այսօր:",
    spanish: "Ellos ______ tristes hoy.",
    options: ["están", "son"],
    correct: "están",
    verbType: "estar",
    explanation: "Օգտագործվում է ESTAR-ը (están), քանի որ արտահայտում է հոգեկան կամ զգացմունքային ժամանակավոր վիճակ (emoción o estado anímico):",
    difficulty: "easy"
  },
  {
    id: 7,
    armenian: "Դուք հոգնած եք աշխատանքից հետո:",
    spanish: "Vosotros ______ cansados después de trabajar.",
    options: ["estáis", "sois"],
    correct: "estáis",
    verbType: "estar",
    explanation: "Օգտագործվում է ESTAR-ը (estáis)՝ նշելու ֆիզիկական ժամանակավոր վիճակը (estado físico):",
    difficulty: "medium"
  },
  {
    id: 8,
    armenian: "Այսօր երկուշաբթի է:",
    spanish: "Hoy ______ lunes.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "Օգտագործվում է SER-ը (es)՝ արտահայտելու ամսաթվերը, շաբաթվա օրերը և ժամանակը (tiempo/fecha/día):",
    difficulty: "easy"
  },
  {
    id: 9,
    armenian: "Որտե՞ղ ես դու:",
    spanish: "¿Dónde ______ tú?",
    options: ["estás", "eres"],
    correct: "estás",
    verbType: "estar",
    explanation: "Օգտագործվում է ESTAR-ի համապատասխան ձևը (estás), քանի որ հարցը վերաբերում է գտնվելու վայրին (ubicación):",
    difficulty: "easy"
  },
  {
    id: 10,
    armenian: "Կատուն սպիտակ է [նրա հիմնական գույնն է]։",
    spanish: "El gato ______ blanco.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "Օգտագործվում է SER-ը (es), քանի որ այն նկարագրում է օբյեկտի կամ կենդանու մշտական հատկանիշը և արտաքին նկարագիրը (característica física inherente):",
    difficulty: "easy"
  },
  {
    id: 11,
    armenian: "Խնձորը կանաչ է [դեռ չի հասել, խակ է]։",
    spanish: "La manzana ______ verde.",
    options: ["está", "es"],
    correct: "está",
    verbType: "estar",
    explanation: "Հետաքրքիր տարբերակ է։ ESTAR-ը (está) «verde» ածականի հետ նշանակում է ժամանակավոր վիճակ՝ «դեռ չհասած / խակ» (no madura):",
    difficulty: "hard"
  },
  {
    id: 12,
    armenian: "Խնձորը կանաչ է [տեսակով/սորտով կանաչ խնձոր է] ։",
    spanish: "La manzana ______ verde.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) «verde» ածականի հետ նշանակում է մշտական հատկություն՝ ի սկզբանե կանաչ գույնի տեսակ է (color por naturaleza):",
    difficulty: "hard"
  },
  {
    id: 13,
    armenian: "Ժամը մեկն է:",
    spanish: "______ la una.",
    options: ["Es", "Está"],
    correct: "Es",
    verbType: "ser",
    explanation: "Իսպաներենում ժամանակը (la hora) հայտնելու համար միշտ օգտագործվում է SER-ը (Es la una / Son las dos):",
    difficulty: "medium"
  },
  {
    id: 14,
    armenian: "Այս գիրքը իմն է:",
    spanish: "Este libro ______ mío.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "Սեփականության կամ պատկանելության զգացումը (posesión) արտահայտվում է SER բայով (es mío):",
    difficulty: "medium"
  },
  {
    id: 15,
    armenian: "Մադրիդը Իսպանիայի մայրաքաղաքն է:",
    spanish: "Madrid ______ la capital de España.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "Սահմանումները, ինքնությունը և աշխարհագրական դիրքի կարգավիճակը (definición/identidad) տրվում են SER բայով:",
    difficulty: "medium"
  },
  {
    id: 16,
    armenian: "Նրանք ուրախ մարդիկ են [իրենց բնույթով]։",
    spanish: "Ellos ______ personas alegres.",
    options: ["son", "están"],
    correct: "son",
    verbType: "ser",
    explanation: "Բնավորության կայուն գծերը, անձի տեսակը (cualidad de personalidad) նկարագրելիս օգտագործվում է SER բայը (son):",
    difficulty: "medium"
  },
  {
    id: 17,
    armenian: "Պատուհանը բաց է:",
    spanish: "La ventana ______ abierta.",
    options: ["está", "es"],
    correct: "está",
    verbType: "estar",
    explanation: "Օգտագործվում է ESTAR-ը (está), քանի որ այն արտահայտում է առարկայի ստացած կայուն կամ ժամանակավոր արդյունքային վիճակը (resultado de una acción/estado):",
    difficulty: "medium"
  },
  {
    id: 18,
    armenian: "Դու երիտասարդ ես:",
    spanish: "Tú ______ joven.",
    options: ["eres", "estás"],
    correct: "eres",
    verbType: "ser",
    explanation: "Տարիքային բնութագրերը, ֆիզիկական զարգացման փուլերը սովորաբար արտահայտվում են SER բայով (eres joven)։",
    difficulty: "medium"
  },
  {
    id: 19,
    armenian: "Հայրիկը զայրացած է հիմա:",
    spanish: "Papá ______ enfadado ahora.",
    options: ["está", "es"],
    correct: "está",
    verbType: "estar",
    explanation: "Զայրույթը, ուրախությունը կամ հոգնածությունը ժամանակավոր տրամադրության վիճակներ են, ուստի պահանջում են ESTAR բայը (está):",
    difficulty: "medium"
  },
  {
    id: 20,
    armenian: "Մենք դասարանում ենք:",
    spanish: "Nosotros ______ en la clase.",
    options: ["estamos", "somos"],
    correct: "estamos",
    verbType: "estar",
    explanation: "Ինչպես բոլոր տեղակայումները, դասարանում լինելը նույնպես պահանջում է ESTAR բայի համապատասխան խոնարհումը (estamos):",
    difficulty: "easy"
  },
  {
    id: 21,
    armenian: "Պայուսակը կաշվից է:",
    spanish: "El bolso ______ de cuero.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) օգտագործվում է առարկայի պատրաստման նյութը (material) նշելու համար:",
    difficulty: "medium"
  },
  {
    id: 22,
    armenian: "Իսպաներենի դասը ժամը 10-ին է:",
    spanish: "La clase de español ______ a las diez.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) օգտագործվում է իրադարձությունների, միջոցառումների կամ հանդիպումների կայացման ժամը կամ վայրը (evento) նշելու համար:",
    difficulty: "medium"
  },
  {
    id: 23,
    armenian: "Գիրքը սեղանի վրա է:",
    spanish: "El libro ______ sobre la mesa.",
    options: ["está", "es"],
    correct: "está",
    verbType: "estar",
    explanation: "ESTAR-ը (está) օգտագործվում է առարկաների գտնվելու ֆիզիկական վայրը (localización de objetos) նշելու համար:",
    difficulty: "easy"
  },
  {
    id: 24,
    armenian: "Դուք շատ բարի եք:",
    spanish: "Usted ______ muy amable.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) օգտագործվում է մարդկանց բնավորության մշտական գծերը կամ հատկությունները (personalidad/carácter) նկարագրելու համար:",
    difficulty: "easy"
  },
  {
    id: 25,
    armenian: "Հարսանիքը եկեղեցում է անցկացվում:",
    spanish: "La boda ______ en la iglesia.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) օգտագործվում է միջոցառումների կայացման վայրը (lugar del evento) նշելու համար:",
    difficulty: "hard"
  },
  {
    id: 26,
    armenian: "Մենք կենդանի ենք ու առողջ:",
    spanish: "Nosotros ______ vivos y saludables.",
    options: ["estamos", "somos"],
    correct: "estamos",
    verbType: "estar",
    explanation: "ESTAR-ը (estamos) օգտագործվում է առողջական և կյանքի վիճակի համար, ներառյալ `estar vivo` (կենդանի լինել) արտահայտությունը:",
    difficulty: "hard"
  },
  {
    id: 27,
    armenian: "Հայրիկս ճարտարագետ է:",
    spanish: "Mi padre ______ ingeniero.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) օգտագործվում է մասնագիտական երկարաժամկետ զբաղմունքի (profesión) համար:",
    difficulty: "easy"
  },
  {
    id: 28,
    armenian: "Պարոն Գոմեսը հիվանդ է այսօր:",
    spanish: "El señor Gómez ______ enfermo hoy.",
    options: ["está", "es"],
    correct: "está",
    verbType: "estar",
    explanation: "ESTAR-ը (está) օգտագործվում է առողջական ժամանակավոր վիճակը (salud temporal) նկարագրելու համար:",
    difficulty: "easy"
  },
  {
    id: 29,
    armenian: "Մեքենան կապույտ է:",
    spanish: "El coche ______ azul.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) օգտագործվում է առարկաների մշտական հատկությունների և գույնի (color físico inherente) համար:",
    difficulty: "easy"
  },
  {
    id: 30,
    armenian: "Ապուրը պատրաստ է:",
    spanish: "La sopa ______ lista.",
    options: ["está", "es"],
    correct: "está",
    verbType: "estar",
    explanation: "ESTAR-ը (está) «listo»-ի հետ նշանակում է «պատրաստ լինել» (estar listo), մինչդեռ SER-ի հետ այն կնշանակեր «խելացի լինել» (ser listo):",
    difficulty: "hard"
  },
  {
    id: 31,
    armenian: "Նա շատ խելացի աղջիկ է:",
    spanish: "Ella ______ muy lista.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) «listo»-ի հետ նշանակում է «խելացի լինել» (inteligente), որը անձի մշտական բնութագիրն է:",
    difficulty: "hard"
  },
  {
    id: 32,
    armenian: "Հեռախոսս կոտրված է:",
    spanish: "Mi teléfono ______ roto.",
    options: ["está", "es"],
    correct: "está",
    verbType: "estar",
    explanation: "ESTAR-ը (está) օգտագործվում է առարկայական վիճակի փոփոխության կամ կոտրված լինելու (estado físico de rotura) համար:",
    difficulty: "medium"
  },
  {
    id: 33,
    armenian: "Այս նախադասությունը սխալ է:",
    spanish: "Esta frase ______ incorrecta.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) օգտագործվում է ճիշտ/սխալ լինելը (correcto/incorrecto) որպես բնութագիր ներկայացնելու համար:",
    difficulty: "medium"
  },
  {
    id: 34,
    armenian: "Նրանք արդեն ամուսնացած են:",
    spanish: "Ellos ya ______ casados.",
    options: ["están", "son"],
    correct: "están",
    verbType: "estar",
    explanation: "Իսպաներենում ամուսնական կարգավիճակը (marital status)՝ casado/soltero/divorciado, արտահայտվում է ESTAR բայով:",
    difficulty: "medium"
  },
  {
    id: 35,
    armenian: "Գարեջուրը սառն է [տվյալ պահին]:",
    spanish: "La cerveza ______ fría.",
    options: ["está", "es"],
    correct: "está",
    verbType: "estar",
    explanation: "ESTAR-ը (está) օգտագործվում է ջերմաստիճանային ժամանակավոր վիճակը (temperatura percibida) նշելու համար:",
    difficulty: "medium"
  },
  {
    id: 36,
    armenian: "Արևը պայծառ է ու տաք [միշտ]:",
    spanish: "El sol ______ brillante y caliente.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "SER-ը (es) օգտագործվում է բնական երևույթների կամ տիեզերական մարմինների մշտական բնութագրերի համար:",
    difficulty: "easy"
  },
  {
    id: 37,
    armenian: "Պարտեզի ծաղիկները գեղեցիկ են [իրենց տեսքով]:",
    spanish: "Las flores del jardín ______ hermosas.",
    options: ["son", "están"],
    correct: "son",
    verbType: "ser",
    explanation: "SER-ը (son) օգտագործվում է առարկաների կամ բնության տարրերի բնորոշ ու մշտական գեղեցկությունը նկարագրելու համար:",
    difficulty: "medium"
  },
  {
    id: 38,
    armenian: "Դուք շատ գեղեցիկ եք տեսնվում այսօր [երեկոյան զգեստով]:",
    spanish: "Tú ______ hermosa hoy.",
    options: ["estás", "eres"],
    correct: "estás",
    verbType: "estar",
    explanation: "ESTAR-ը (estás) «hoy»-ի կամ հատուկ հագուստի հետ ընդգծում է ժամանակավոր կերպարն ու տվյալ պահի գեղեցկությունը (apariencia física momentánea):",
    difficulty: "hard"
  },
  {
    id: 39,
    armenian: "Դուք իսպանացի՞ եք:",
    spanish: "¿Vosotros ______ españoles?",
    options: ["sois", "estáis"],
    correct: "sois",
    verbType: "ser",
    explanation: "Ազգությունը (nacionalidad) միշտ արտահայտվում է SER բայով (sois):",
    difficulty: "easy"
  },
  {
    id: 40,
    armenian: "Սեղանը փայտից է:",
    spanish: "La mesa ______ de madera.",
    options: ["es", "está"],
    correct: "es",
    verbType: "ser",
    explanation: "Նյութի պատկանելությունը (material de fabricación) արտահայտվում է SER բայով (es):",
    difficulty: "medium"
  }
];
