export const meta = {
  id: 'a1_details',
  a1Code: 'A1.9',
  label: 'A1.9 Questions, Calendar & Details',
  active: true,
  subtitle: 'Unit 9/10 · Question words, spelling aloud, all 12 months, prepositions, demonstratives, and possessives.',
  description: 'Interrogatives, spelling aloud, full calendar & dates, place/time prepositions, demonstratives, possessives, and everyday items.',
  grammarTitle: 'Unit 9 Grammar Notes',
  grammarRules: [
    'Every question word carries an accent mark: ¿quién?, ¿por qué?, ¿cuántos/as?, ¿cuál?, ¿qué?, ¿cómo?, ¿dónde?, ¿cuándo?',
    'Dates use "el + number + de + month" (lowercase months), with "el primero" for the 1st of any month.',
    'Demonstratives match gender & number: este/esta/estos/estas (this/these) and ese/esa/esos/esas (that/those).'
  ],
  stages: [
    {
      stageKey: 'a1_details_s1',
      shortTitle: 'Questions & Spelling',
      label: 'Stage 1/3: Questions & Spelling',
      desc: 'Core question words (who, why, how many, which, whose) and spelling names/emails aloud.',
      hint: 'Pass Stage 1 to unlock Stage 2.',
      focusRule: 'All question words take an accent mark; "¿cómo se escribe?" = How do you spell...?'
    },
    {
      stageKey: 'a1_details_s2',
      shortTitle: 'Months, Dates & Position',
      label: 'Stage 2/3: Months, Dates & Position',
      desc: 'April–December, full dates, seasons, and prepositions of place & time.',
      hint: 'Pass Stage 2 to unlock Stage 3.',
      focusRule: '"el primero de + month" for the 1st; "encima/debajo/detrás/delante de" for location.'
    },
    {
      stageKey: 'a1_details_s3',
      shortTitle: 'This/That, Possessives & Items',
      label: 'Stage 3/3: This/That, Possessives & Items',
      desc: 'Demonstratives, tu/su/nuestro, también/tampoco, algo/nada, and everyday items.',
      hint: 'Pass Stage 3 to unlock the Final Exam.',
      focusRule: 'Match este/esta & ese/esa to noun gender; use "tampoco" for "me neither" and "lentes" for glasses in Panama.'
    }
  ]
};

export const guide = {
  heading: 'A1.9 Questions, Calendar, Demonstratives & Details',
  vocab: [
    ['¿quién? / ¿por qué?', 'who? / why?'],
    ['¿cuántos? / ¿cuántas?', 'how many? (m. / f.)'],
    ['¿cómo se escribe?', 'how do you spell it?'],
    ['el primero de mayo', 'the first of May'],
    ['encima / debajo de', 'on top of / under'],
    ['este / esta / ese / esa', 'this / that (m. / f.)'],
    ['tu / su / nuestro', 'your / his-her / our'],
    ['también / tampoco', 'also-too / neither-either']
  ],
  tips: [
    'Question words always carry an accent: ¿quién? (who), ¿por qué? (why), ¿cuál? (which), ¿cuántos/as? (how many).',
    'Email spelling in Panama: "@" = arroba, "." = punto, "-" = guión.',
    'Months are never capitalized: abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre.',
    'Say "e" instead of "y" before words starting with "i-" or "hi-": "otoño e invierno".',
    'Demonstratives: este/esta (close: this), ese/esa (further: that). Never add an accent when before a noun.',
    'In Panama, eyeglasses are called "lentes" (rather than Spain\'s "gafas").'
  ]
};

export const items = [
  // Stage 1: Question Words & Spelling Aloud (CEFR A1 Interrogatives & Alphabet)
  { id: 'q_quien_es', stage: 'a1_details_s1', es: '¿quién es esa persona?', altEs: ['quién es esa persona', '¿quién es?'], en: 'who is that person?', altEn: ['who is that person', 'whos that person'], note: '"¿Quién?" (singular) asks "Who?" — always written with a tilde on the "e".' },
  { id: 'q_quienes_son', stage: 'a1_details_s1', es: '¿quiénes son ellos?', altEs: ['quiénes son ellos', '¿quiénes son?'], en: 'who are they?', altEn: ['who are they'], note: 'Unlike English "who", Spanish has a plural form: "¿Quiénes?" when asking about multiple people.' },
  { id: 'q_por_que', stage: 'a1_details_s1', es: '¿por qué estudias español?', altEs: ['por qué estudias español', '¿por qué?'], en: 'why do you study Spanish?', altEn: ['why do you study spanish', 'why are you studying spanish'], note: 'Two words + accent = "¿por qué?" (Why?). One word + no accent = "porque" (Because).' },
  {
    id: 'q_cuantos',
    stage: 'a1_details_s1',
    es: '¿cuántos días te quedas?',
    altEs: ['cuántos días te quedas', '¿cuántos días?'],
    en: 'how many days are you staying?',
    altEn: ['how many days are you staying'],
    note: '"¿Cuántos?" (masc.) and "¿Cuántas?" (fem.) always agree in gender with the plural noun!',
    structure: {
      bank: 'cuantos_nouns',
      patternEs: '¿cuántos / cuántas [plural noun] necesitas?',
      patternEn: 'how many [plural noun] do you need?',
      build: (cn) => ({
        es: `¿${cn.g === 'f' ? 'cuántas' : 'cuántos'} ${cn.es} necesitas?`,
        altEs: [`${cn.g === 'f' ? 'cuántas' : 'cuántos'} ${cn.es} necesitas`],
        en: `how many ${cn.en} do you need?`
      })
    }
  },
  { id: 'q_cuantas_personas', stage: 'a1_details_s1', es: '¿cuántas personas vienen hoy?', altEs: ['cuántas personas vienen hoy', '¿cuántas personas son?'], en: 'how many people are coming today?', altEn: ['how many people are coming today', 'how many people are coming'], note: '"Persona" is always feminine, so always say "¿cuántas personas?" even for a mixed group.' },
  { id: 'q_que_vs_cual', stage: 'a1_details_s1', es: '¿cuál prefieres tú?', altEs: ['cuál prefieres tú', '¿cuál prefieres?'], en: 'which one do you prefer?', altEn: ['which one do you prefer', 'which do you prefer'], note: 'Use "¿cuál?" (sing.) / "¿cuáles?" (pl.) when choosing from a set of options ("Which one?").' },
  { id: 'q_que_pasa', stage: 'a1_details_s1', es: '¿qué pasa aquí?', altEs: ['qué pasa aquí', '¿qué está pasando?'], en: 'what is happening here?', altEn: ['whats happening here', 'what is going on here'], note: '"¿Qué pasa?" = What\'s happening / What\'s going on? (And in Panama slang, "¡¿Qué xopá?!" came from reversing "¿Qué pasó?").' },
  { id: 'q_a_que_hora', stage: 'a1_details_s1', es: '¿a qué hora empieza?', altEs: ['a qué hora empieza', '¿a qué hora comienza?'], en: 'what time does it start?', altEn: ['what time does it start', 'when does it start'], note: 'Always include "a" when asking "at what time?": "¿A qué hora empieza / termina?"' },
  { id: 'q_de_quien', stage: 'a1_details_s1', es: '¿de quién es esto?', altEs: ['de quién es esto', '¿de quién es?'], en: 'whose is this?', altEn: ['whose is this', 'who does this belong to'], note: 'Spanish expresses "whose?" literally as "of whom?": "¿De quién es...?" (sing.) / "¿De quién son...?" (pl.).' },
  {
    id: 'q_como_se_escribe',
    stage: 'a1_details_s1',
    es: '¿cómo se escribe tu nombre?',
    altEs: ['cómo se escribe tu nombre', '¿cómo se escribe?'],
    en: 'how do you spell your name?',
    altEn: ['how do you spell your name', 'how is your name spelled'],
    note: 'Literally "How does one write...?" — essential at Panama hotels, clinics, and shops!',
    structure: {
      bank: 'spelling_targets',
      patternEs: '¿cómo se escribe [target]?',
      patternEn: 'how do you spell [target]?',
      build: (st) => ({
        es: `¿cómo se escribe ${st.es}?`,
        altEs: [`cómo se escribe ${st.es}`],
        en: `how do you spell ${st.en}?`
      })
    }
  },
  { id: 'q_deletrear', stage: 'a1_details_s1', es: '¿puede deletrear eso por favor?', altEs: ['puede deletrear eso por favor', '¿me lo puede deletrear?'], en: 'can you spell that please?', altEn: ['can you spell that please', 'could you spell that'], note: '"Deletrear" = to spell letter by letter (from "letra" = letter).' },
  { id: 'q_arroba_punto', stage: 'a1_details_s1', es: 'con arroba y punto com', altEs: ['arroba y punto com', 'arroba punto com'], en: 'with at-sign and dot com', altEn: ['with at sign and dot com', 'at and dot com'], note: 'When reading emails aloud in Spanish: "@" = "arroba", "." = "punto", "-" = "guión", "_" = "guión bajo".' },

  // Stage 2: Full Months, Dates, Seasons & Prepositions of Place/Time
  { id: 'q_abril_mayo_junio', stage: 'a1_details_s2', es: 'abril, mayo y junio', altEs: ['abril mayo y junio'], en: 'April, May and June', altEn: ['april may and june'], note: 'Months are lowercase in Spanish. Pronounce "junio" as "HOO-nyo" (soft J, never English J).' },
  { id: 'q_julio_agosto_sept', stage: 'a1_details_s2', es: 'julio, agosto y septiembre', altEs: ['julio agosto y septiembre'], en: 'July, August and September', altEn: ['july august and september'], note: 'In Panama, July–September are peak rainy-season ("invierno") months with afternoon downpours.' },
  { id: 'q_oct_nov_dic', stage: 'a1_details_s2', es: 'octubre, noviembre y diciembre', altEs: ['octubre noviembre y diciembre'], en: 'October, November and December', altEn: ['october november and december'], note: 'November is "Mes de la Patria" in Panama, packed with national independence holidays!' },
  {
    id: 'q_primero_mayo',
    stage: 'a1_details_s2',
    es: 'hoy es el primero de mayo',
    altEs: ['el primero de mayo'],
    en: 'today is the first of May',
    altEn: ['today is may first', 'today is the 1st of may'],
    note: 'Use "el primero" for the 1st of any month in Panama & Latin America; days 2–31 use normal numbers!',
    structure: {
      bank: 'months_es',
      patternEs: 'hoy es el primero de [month]',
      patternEn: 'today is the first of [month]',
      build: (m) => ({
        es: `hoy es el primero de ${m.es}`,
        altEs: [`es el primero de ${m.es}`],
        en: `today is the first of ${m.en}`
      })
    }
  },
  {
    id: 'q_fecha_quince',
    stage: 'a1_details_s2',
    es: 'el quince de agosto',
    altEs: ['quince de agosto'],
    en: 'August fifteenth',
    altEn: ['august 15th', 'the fifteenth of august', 'the 15th of august'],
    note: 'Spanish dates always put day BEFORE month: "el [number] de [month]" (Panama City\'s founding date: el quince de agosto!).',
    structure: {
      bank: 'calendar_dates',
      patternEs: 'el [date]',
      patternEn: '[date]',
      build: (cd) => ({
        es: `el ${cd.es}`,
        altEs: [cd.es],
        en: cd.en
      })
    }
  },
  { id: 'q_estaciones', stage: 'a1_details_s2', es: 'primavera, verano, otoño e invierno', altEs: ['primavera verano otoño e invierno'], en: 'spring, summer, autumn and winter', altEn: ['spring summer fall and winter', 'spring summer autumn and winter'], note: 'Grammar rule: "y" becomes "e" before a word starting with "i-" ("otoño e invierno"). Panama calls dry season "verano" and rainy season "invierno".' },
  {
    id: 'q_encima_mesa',
    stage: 'a1_details_s2',
    es: 'está encima de la mesa',
    altEs: ['encima de la mesa', 'sobre la mesa'],
    en: 'it is on top of the table',
    altEn: ['its on top of the table', 'it is on the table'],
    note: 'Place prepositions always pair with ESTAR ("está encima de", "está debajo de", "está dentro de")!',
    structure: {
      banks: ['everyday_objects', 'place_prepositions'],
      patternEs: '[object] está [preposition]',
      patternEn: '[object] is [preposition]',
      build: (obj, prep) => ({
        es: `${obj.es} ${obj.num === 'p' ? 'están' : 'está'} ${prep.es}`,
        altEs: [`${obj.num === 'p' ? 'están' : 'está'} ${prep.es}`],
        en: `${obj.en} ${obj.num === 'p' ? 'are' : 'is'} ${prep.en}`
      })
    }
  },
  { id: 'q_debajo_silla', stage: 'a1_details_s2', es: 'está debajo de la silla', altEs: ['debajo de la silla'], en: 'it is under the chair', altEn: ['its under the chair', 'under the chair'], note: '"Debajo de" = underneath / under. Remember "de + el" contracts to "del" ("debajo del carro").' },
  { id: 'q_detras_delante', stage: 'a1_details_s2', es: 'detrás de la casa y delante del carro', altEs: ['detrás de la casa', 'delante del carro'], en: 'behind the house and in front of the car', altEn: ['behind the house and in front of the car'], note: '"Detrás de" (behind) and "delante de" (in front of) — notice "de + el carro" → "del carro"!' },
  { id: 'q_entre_dentro', stage: 'a1_details_s2', es: 'está entre el banco y la tienda', altEs: ['entre el banco y la tienda'], en: 'it is between the bank and the store', altEn: ['its between the bank and the store', 'between the bank and the store'], note: '"Entre" (between) does NOT use "de" after it — say "entre A y B", never "entre de".' },
  { id: 'q_antes_despues', stage: 'a1_details_s2', es: 'antes del trabajo y después de cenar', altEs: ['antes del trabajo', 'después de cenar'], en: 'before work and after dinner', altEn: ['before work and after eating dinner', 'before work and after dinner'], note: '"Antes de" / "después de" work before both nouns ("antes del trabajo") and infinitive verbs ("después de cenar").' },
  { id: 'q_desde_hasta', stage: 'a1_details_s2', es: 'abierto desde las ocho hasta las cinco', altEs: ['desde las ocho hasta las cinco'], en: 'open from eight until five', altEn: ['open from 8 to 5', 'open from eight to five'], note: '"Desde... hasta..." = "from... until..." — used constantly on Panama store hours and schedules.' },

  // Stage 3: Demonstratives, Full Possessives, Indefinites & Everyday Items
  {
    id: 'q_este_esta',
    stage: 'a1_details_s3',
    es: 'este libro y esta camisa',
    altEs: ['este libro', 'esta camisa'],
    en: 'this book and this shirt',
    altEn: ['this book and this shirt'],
    note: '"Este" (masc. — NOT "esto"!) and "esta" (fem.) point to things close to you ("this").',
    structure: {
      bank: 'demonstrative_items',
      patternEs: 'me gusta este / esta [item]',
      patternEn: 'I like this [item]',
      build: (di) => ({
        es: `me ${di.num === 'p' ? 'gustan' : 'gusta'} ${di.g === 'f' ? (di.num === 'p' ? 'estas' : 'esta') : (di.num === 'p' ? 'estos' : 'este')} ${di.es}`,
        altEs: [`${di.g === 'f' ? (di.num === 'p' ? 'estas' : 'esta') : (di.num === 'p' ? 'estos' : 'este')} ${di.es}`],
        en: `I like ${di.num === 'p' ? 'these' : 'this'} ${di.en}`
      })
    }
  },
  { id: 'q_ese_esa', stage: 'a1_details_s3', es: 'ese café y esa mochila', altEs: ['ese café', 'esa mochila'], en: 'that coffee and that backpack', altEn: ['that coffee and that backpack'], note: '"Ese" (masc.) and "esa" (fem.) point to things near the listener or slightly further away ("that").' },
  { id: 'q_estos_esos', stage: 'a1_details_s3', es: 'estos zapatos y esas llaves', altEs: ['estos zapatos', 'esas llaves'], en: 'these shoes and those keys', altEn: ['these shoes and those keys'], note: 'Watch the masculine plural vowel shift: "este → estos" (NOT "estes") and "ese → esos" (NOT "eses")!' },
  { id: 'q_tu_su_nuestro', stage: 'a1_details_s3', es: 'tu casa, su carro y nuestra familia', altEs: ['tu casa', 'su carro', 'nuestra familia'], en: 'your house, his or her car and our family', altEn: ['your house his car and our family', 'your house her car and our family'], note: '"Tu" (your — no accent!), "su" (his/her/formal your/their), and "nuestro/a" (our — matches gender!).' },
  { id: 'q_nuestros_amigos', stage: 'a1_details_s3', es: 'nuestros amigos viven en Panamá', altEs: ['nuestros amigos viven aquí'], en: 'our friends live in Panama', altEn: ['our friends live in panama'], note: '"Nuestro/a/os/as" is the only A1 possessive that changes for BOTH gender and number.' },
  { id: 'q_yo_tambien', stage: 'a1_details_s3', es: 'a mí también me gusta', altEs: ['yo también', 'también me gusta'], en: 'I like it too', altEn: ['i like it too', 'me too'], note: 'With GUSTAR, say "a mí también" (I do too); with regular verbs, say "yo también" (Me too).' },
  { id: 'q_yo_tampoco', stage: 'a1_details_s3', es: 'yo tampoco tengo tiempo', altEs: ['yo tampoco', 'a mí tampoco'], en: 'I do not have time either', altEn: ['i dont have time either', 'me neither'], note: 'Never say "yo también no" — Spanish has a dedicated negative twin: "tampoco" (neither / not either).' },
  { id: 'q_algo_nada', stage: 'a1_details_s3', es: '¿quieres algo o no quieres nada?', altEs: ['quieres algo o no quieres nada', 'no quiero nada'], en: 'do you want something or nothing?', altEn: ['do you want something or nothing', 'do you want anything or nothing'], note: 'Spanish uses double negatives normally: "no quiero nada" = literally "I don\'t want nothing" (I don\'t want anything).' },
  { id: 'q_alguien_nadie', stage: 'a1_details_s3', es: '¿hay alguien aquí o no hay nadie?', altEs: ['hay alguien aquí o no hay nadie', 'no hay nadie'], en: 'is anyone here or is nobody here?', altEn: ['is anyone here or nobody', 'is anybody here or is nobody here'], note: '"Alguien" = someone/anyone; "nadie" = nobody/no one ("no hay nadie" = nobody is here).' },
  { id: 'q_demasiado_poco', stage: 'a1_details_s3', es: 'hay demasiada gente y poco espacio', altEs: ['demasiada gente', 'poco espacio'], en: 'there are too many people and little space', altEn: ['too many people and little space', 'there is too many people and little space'], note: '"Demasiado/a" (too much/many) and "poco/a" (little/few) agree in gender with the noun they describe!' },
  { id: 'q_llaves_lentes', stage: 'a1_details_s3', es: 'mis llaves, mis lentes y mi cargador', altEs: ['mis llaves y mis lentes', 'mis lentes'], en: 'my keys, my glasses and my charger', altEn: ['my keys my glasses and my charger'], note: 'Panama tip: eyeglasses and sunglasses are "lentes" ("lentes de sol"), not Spain\'s "gafas".' },
  { id: 'q_cuerpo_espalda', stage: 'a1_details_s3', es: 'me duelen la espalda y los pies', altEs: ['me duele la espalda', 'me duelen los pies'], en: 'my back and my feet hurt', altEn: ['my back and feet hurt', 'my back and my feet hurt'], note: 'Plural body parts use "me duelen" (los pies, las manos, los brazos, las piernas, los ojos, los dientes).' }
];

export default {
  id: 'a1_details',
  meta,
  guide,
  items
};
