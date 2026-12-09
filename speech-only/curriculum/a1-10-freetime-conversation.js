export const meta = {
  id: 'a1_conv',
  a1Code: 'A1.10',
  label: 'A1.10 Free Time & Conversation',
  active: true,
  subtitle: 'Unit 10/10 · Hobbies, invitations, ongoing actions, group verbs, and comparisons.',
  description: 'Free time & hobbies, inviting & declining plans, estar + -ando/-iendo, tú/nosotros/ellos verbs, saber vs. conocer, and comparisons.',
  grammarTitle: 'Unit 10 Grammar Notes',
  grammarRules: [
    'Use "saber + infinitive" for learned skills ("¿Sabes tocar la guitarra?") and "saber" for facts vs. "conocer" for places/people.',
    'Present progressive (happening right now): ESTAR + -ando (-AR) / -iendo (-ER/-IR), e.g., "estoy comiendo", "estamos aprendiendo".',
    'Comparisons: "más/menos + adjective + que" ("más grande que"), "mejor/peor que", and "tan + adjective + como" (as... as).'
  ],
  stages: [
    {
      stageKey: 'a1_conv_s1',
      shortTitle: 'Free Time & Hobbies',
      label: 'Stage 1/3: Free Time & Hobbies',
      desc: 'Talking about hobbies, sports, leisure activities, and skills in your free time.',
      hint: 'Pass Stage 1 to unlock Stage 2.',
      focusRule: 'Use infinitives after gustar/encantar/querer/saber ("me gusta nadar", "¿sabes tocar...?").'
    },
    {
      stageKey: 'a1_conv_s2',
      shortTitle: 'Invitations & Plans',
      label: 'Stage 2/3: Invitations & Plans',
      desc: 'Inviting friends, accepting enthusiastically, declining politely, and setting meeting times.',
      hint: 'Pass Stage 2 to unlock Stage 3.',
      focusRule: '"conmigo" = with me; "¿a qué hora nos vemos?" = what time shall we meet?; "no puedo" = I can\'t.'
    },
    {
      stageKey: 'a1_conv_s3',
      shortTitle: 'Group Verbs & Comparisons',
      label: 'Stage 3/3: Group Verbs & Comparisons',
      desc: 'Present progressive (-ando/-iendo), tú/nosotros/ustedes/ellos verbs, saber, and comparisons.',
      hint: 'Pass Stage 3 to unlock the Final Exam and complete CEFR A1.',
      focusRule: 'Panama uses "ustedes" (never vosotros); compare with "más/menos... que", "mejor que", and "tan... como".'
    }
  ]
};

export const guide = {
  heading: 'A1.10 Free Time, Invitations, Group Verbs & Comparisons',
  vocab: [
    ['en tu tiempo libre', 'in your free time'],
    ['¿quieres ir conmigo?', 'do you want to go with me?'],
    ['¿a qué hora nos vemos?', 'what time shall we meet?'],
    ['lo siento, no puedo', 'I\'m sorry, I can\'t'],
    ['estoy comiendo', 'I am eating (right now)'],
    ['estamos aprendiendo', 'we are learning'],
    ['más grande que', 'bigger than'],
    ['mejor / peor que', 'better / worse than']
  ],
  tips: [
    'Never say "con yo" or "con tú" — use the fused forms "conmigo" (with me) and "contigo" (with you).',
    'In Panama, plural "you" is ALWAYS "ustedes" (never "vosotros"), which shares the same verb endings as "ellos/ellas".',
    'Present progressive (ESTAR + -ando/-iendo) is only for actions happening RIGHT NOW ("estoy comiendo"), not future plans.',
    'Saber = knowing facts or how to do a skill ("¿sabes dónde está?", "¿sabes tocar?"). Conocer = being familiar with people/places.',
    'Comparisons: "más + adj + que" (more... than), "menos + adj + que" (less... than), "tan + adj + como" (as... as).',
    'Irregular comparisons: bueno → mejor (better), malo → peor (worse) — never say "más bueno" or "más malo" for quality!'
  ]
};

export const items = [
  // Stage 1: Free Time, Hobbies & Skills (CEFR A1 Leisure)
  { id: 'c_tiempo_libre', stage: 'a1_conv_s1', es: '¿qué haces en tu tiempo libre?', altEs: ['qué haces en tu tiempo libre'], en: 'what do you do in your free time?', altEn: ['what do you do in your free time', 'what do you do for fun'], note: 'Classic A1 conversation opener: "tiempo libre" = free time; "hacer" (tú) = "haces".' },
  {
    id: 'c_leer_libros',
    stage: 'a1_conv_s1',
    es: 'me gusta leer libros en la playa',
    altEs: ['me gusta leer libros', 'me gusta leer'],
    en: 'I like to read books at the beach',
    altEn: ['i like reading books at the beach', 'i like to read books at the beach'],
    note: 'After "me gusta" or "me encanta", always keep the hobby verb in the infinitive (-ar/-er/-ir)!',
    structure: {
      bank: 'hobbies_infinitive',
      patternEs: 'en mi tiempo libre me gusta [hobby]',
      patternEn: 'in my free time I like to [hobby]',
      build: (h) => ({
        es: `en mi tiempo libre me gusta ${h.es}`,
        altEs: [`me gusta ${h.es} en mi tiempo libre`, `me gusta ${h.es}`],
        en: `in my free time I like to ${h.en}`
      })
    }
  },
  { id: 'c_ver_peliculas', stage: 'a1_conv_s1', es: 'veo películas los viernes por la noche', altEs: ['veo películas los viernes', 'me gusta ver películas'], en: 'I watch movies on Friday nights', altEn: ['i watch movies on friday nights'], note: '"Los viernes" (plural article!) means "on Fridays" (every Friday); "ver" (yo) = "veo".' },
  { id: 'c_escuchar_musica', stage: 'a1_conv_s1', es: 'escucho música mientras camino', altEs: ['escucho música', 'me gusta escuchar música'], en: 'I listen to music while I walk', altEn: ['i listen to music while i walk', 'i listen to music while walking'], note: '"Escuchar" already means "to listen to" — do NOT add "a" before "música"!' },
  { id: 'c_cocinar_casa', stage: 'a1_conv_s1', es: 'me encanta cocinar en casa', altEs: ['me encanta cocinar'], en: 'I love cooking at home', altEn: ['i love to cook at home', 'i love cooking at home'], note: '"Me encanta" = I love (for things & hobbies — stronger than "me gusta").' },
  {
    id: 'c_jugar_futbol',
    stage: 'a1_conv_s1',
    es: 'juego fútbol con mis amigos',
    altEs: ['juego al fútbol con mis amigos', 'juego fútbol'],
    en: 'I play soccer with my friends',
    altEn: ['i play football with my friends', 'i play soccer with my friends'],
    note: '"Jugar" is a u → ue stem-changer (juego, juegas, juega, jugamos, juegan). In Panama, "juego fútbol" (without "al") is super natural!',
    structure: {
      bank: 'sports_games',
      patternEs: 'juego [sport / game] los fines de semana',
      patternEn: 'I play [sport / game] on weekends',
      build: (sp) => ({
        es: `juego ${sp.es} los fines de semana`,
        altEs: [`juego al ${sp.es} los fines de semana`, `yo juego ${sp.es} los fines de semana`],
        en: `I play ${sp.en} on weekends`
      })
    }
  },
  { id: 'c_caminar_parque', stage: 'a1_conv_s1', es: 'camino por la Cinta Costera', altEs: ['camino por el parque', 'me gusta caminar'], en: 'I walk along the Cinta Costera', altEn: ['i walk along the cinta costera', 'i walk by the cinta costera'], note: 'Panama City\'s scenic bayfront promenade ("la Cinta Costera") is the go-to spot for walking, running, and biking.' },
  { id: 'c_nadar_mar', stage: 'a1_conv_s1', es: 'me gusta nadar en el mar', altEs: ['me gusta nadar'], en: 'I like to swim in the sea', altEn: ['i like swimming in the sea', 'i like to swim in the ocean', 'i like to swim in the sea'], note: 'Panama is the only country where you can swim in both the Pacific Ocean and Caribbean Sea in one day!' },
  { id: 'c_tomar_fotos', stage: 'a1_conv_s1', es: 'tomo fotos en Casco Viejo', altEs: ['me gusta tomar fotos'], en: 'I take photos in Casco Viejo', altEn: ['i take pictures in casco viejo', 'i take photos in casco viejo'], note: '"Tomar fotos" (to take photos) is standard in Panama & Latin America ("sacar fotos" is also understood).' },
  { id: 'c_viajar_mucho', stage: 'a1_conv_s1', es: 'quiero viajar por todo Panamá', altEs: ['quiero viajar por panamá', 'me gusta viajar'], en: 'I want to travel all over Panama', altEn: ['i want to travel around panama', 'i want to travel all over panama'], note: 'Use "por" for moving around/through a place ("viajar por todo Panamá").' },
  { id: 'c_salir_amigos', stage: 'a1_conv_s1', es: 'salgo a cenar los sábados', altEs: ['salgo con mis amigos los sábados'], en: 'I go out to dinner on Saturdays', altEn: ['i go out for dinner on saturdays', 'i go out to dinner on saturdays'], note: '"Salir" has an irregular "-go" yo-form: "yo salgo" (I go out / I leave).' },
  { id: 'c_tocar_guitarra', stage: 'a1_conv_s1', es: '¿sabes tocar la guitarra?', altEs: ['sabes tocar la guitarra', 'toco la guitarra'], en: 'do you know how to play the guitar?', altEn: ['do you know how to play guitar', 'can you play the guitar'], note: 'Use "jugar" for sports/games, "tocar" for musical instruments, and "saber + infinitive" for "know how to"!' },

  // Stage 2: Invitations, Making Plans & Scheduling (CEFR A1 Social Interaction)
  {
    id: 'c_quieres_ir',
    stage: 'a1_conv_s2',
    es: '¿quieres ir al cine conmigo?',
    altEs: ['quieres ir al cine conmigo', '¿quieres ir conmigo?'],
    en: 'do you want to go to the movies with me?',
    altEn: ['do you want to go to the cinema with me', 'wanna go to the movies with me'],
    note: 'Never say "con yo" — always fuse it into "conmigo" (with me) and "contigo" (with you)!',
    structure: {
      bank: 'invitation_places',
      patternEs: '¿quieres ir [place] conmigo?',
      patternEn: 'do you want to go [place] with me?',
      build: (pl) => ({
        es: `¿quieres ir ${pl.es} conmigo?`,
        altEs: [`quieres ir ${pl.es} conmigo`],
        en: `do you want to go ${pl.en} with me?`
      })
    }
  },
  { id: 'c_vamos_cafe', stage: 'a1_conv_s2', es: '¿vamos a tomar un café mañana?', altEs: ['vamos a tomar un café mañana', '¿vamos por un café?'], en: 'shall we go get a coffee tomorrow?', altEn: ['shall we get coffee tomorrow', 'should we go get a coffee tomorrow', 'lets get coffee tomorrow'], note: '"¿Vamos a + verb?" is the friendliest way to suggest a plan ("Shall we...?").' },
  {
    id: 'c_estas_libre',
    stage: 'a1_conv_s2',
    es: '¿estás libre este sábado?',
    altEs: ['estás libre este sábado', '¿tienes tiempo este sábado?'],
    en: 'are you free this Saturday?',
    altEn: ['are you free this saturday'],
    note: '"Estar libre" = to be free/available (temporary availability uses ESTAR!).',
    structure: {
      bank: 'days_of_week',
      patternEs: '¿estás libre [day]?',
      patternEn: 'are you free [day]?',
      build: (day) => ({
        es: `¿estás libre ${day.es}?`,
        altEs: [`estás libre ${day.es}`],
        en: `are you free ${day.en}?`
      })
    }
  },
  { id: 'c_que_hora_vemos', stage: 'a1_conv_s2', es: '¿a qué hora nos vemos?', altEs: ['a qué hora nos vemos'], en: 'what time shall we meet?', altEn: ['what time should we meet', 'what time are we meeting', 'what time shall we meet'], note: 'Literally "At what time do we see each other?" — the #1 everyday way to coordinate meetups across Panama!' },
  {
    id: 'c_nos_vemos',
    stage: 'a1_conv_s2',
    es: 'nos vemos a las siete en punto',
    altEs: ['nos vemos a las siete'],
    en: 'see you at seven o\'clock',
    altEn: ['see you at 7 oclock', 'see you at seven', 'see you at 7:00'],
    note: '"Nos vemos" = See you! Pair it with a time or spot ("nos vemos en el parque", "nos vemos en la entrada").',
    structure: {
      bank: 'meeting_spots',
      patternEs: 'nos vemos [spot]',
      patternEn: 'see you [spot]',
      build: (ms) => ({
        es: `nos vemos ${ms.es}`,
        altEs: [`nos vemos allá ${ms.es}`],
        en: `see you ${ms.en}`
      })
    }
  },
  { id: 'c_buena_idea', stage: 'a1_conv_s2', es: '¡qué buena idea, vamos!', altEs: ['qué buena idea vamos', '¡qué buena idea!'], en: 'what a great idea, let\'s go!', altEn: ['what a good idea lets go', 'great idea lets go'], note: '"¡Qué + adjective + noun!" expresses enthusiasm — drop "un/una" ("¡Qué buena idea!", "¡Qué bonito lugar!").' },
  { id: 'c_con_mucho_gusto_voy', stage: 'a1_conv_s2', es: 'sí, claro, cuenta conmigo', altEs: ['cuenta conmigo', 'claro, cuenta conmigo'], en: 'yes, of course, count me in', altEn: ['yes of course count on me', 'count me in'], note: '"Cuenta conmigo" = Count on me / Count me in — warm, enthusiastic acceptance of an invitation!' },
  { id: 'c_no_puedo', stage: 'a1_conv_s2', es: 'lo siento, hoy no puedo', altEs: ['hoy no puedo', 'lo siento, no puedo'], en: 'I am sorry, I cannot today', altEn: ['im sorry i cant today', 'sorry i cant today'], note: '"Poder" (o → ue) = to be able / can: puedo, puedes, puede, podemos, pueden.' },
  { id: 'c_tengo_compromiso', stage: 'a1_conv_s2', es: 'tengo otro compromiso esta tarde', altEs: ['tengo otro compromiso'], en: 'I have another commitment this afternoon', altEn: ['i have another engagement this afternoon', 'i have other plans this afternoon'], note: 'Polite Panamanian way to decline without sounding blunt: "Tengo otro compromiso" (I have another commitment).' },
  { id: 'c_otro_dia', stage: 'a1_conv_s2', es: '¿podemos quedar otro día?', altEs: ['podemos quedar otro día', '¿nos vemos otro día?'], en: 'can we meet up another day?', altEn: ['can we meet another day', 'could we meet up another day'], note: '"Quedar" (or "vernos") = to get together / meet up.' },
  { id: 'c_te_llamo', stage: 'a1_conv_s2', es: 'te llamo más tarde', altEs: ['te llamo luego', 'te llamo después'], en: 'I will call you later', altEn: ['ill call you later', 'i call you later'], note: 'Spanish often uses the present tense ("te llamo", "te escribo") for immediate future promises!' },
  { id: 'c_mandame_mensaje', stage: 'a1_conv_s2', es: 'mándame un mensaje por WhatsApp', altEs: ['envíame un mensaje por whatsapp', 'escríbeme por whatsapp'], en: 'send me a message on WhatsApp', altEn: ['text me on whatsapp', 'send me a whatsapp message'], note: 'In Panama, almost ALL social, restaurant, taxi, and clinic communication runs over WhatsApp!' },

  // Stage 3: Present Progressive, Group Verbs (tú/nosotros/ustedes/ellos) & Comparisons
  {
    id: 'c_estoy_comiendo',
    stage: 'a1_conv_s3',
    es: 'estoy comiendo ahora mismo',
    altEs: ['estoy comiendo'],
    en: 'I am eating right now',
    altEn: ['im eating right now', 'i am eating'],
    note: 'Present progressive = ESTAR + -ando (-AR) / -iendo (-ER/-IR). Use it ONLY for actions happening right now!',
    structure: {
      banks: ['estar_subjects', 'gerund_actions'],
      patternEs: '[subject] está(n) [action -ando/-iendo] ahora',
      patternEn: '[subject] [action -ing] right now',
      build: (subj, act) => ({
        es: `${subj.es} ${subj.verb} ${act.es} ahora`,
        altEs: [`${subj.verb} ${act.es} ahora`],
        en: `${subj.en} ${act.en} right now`
      })
    }
  },
  { id: 'c_esta_trabajando', stage: 'a1_conv_s3', es: 'ella está trabajando hoy', altEs: ['está trabajando hoy', 'ella está trabajando'], en: 'she is working today', altEn: ['shes working today', 'she is working today'], note: '-AR verbs form the "-ing" gerund by replacing -ar with "-ando" (trabajar → trabajando, hablar → hablando).' },
  { id: 'c_estamos_aprendiendo', stage: 'a1_conv_s3', es: 'estamos aprendiendo español juntos', altEs: ['nosotros estamos aprendiendo español'], en: 'we are learning Spanish together', altEn: ['were learning spanish together', 'we are learning spanish together'], note: '-ER and -IR verbs form the "-ing" gerund by replacing the ending with "-iendo" (aprender → aprendiendo).' },
  { id: 'c_tu_tienes', stage: 'a1_conv_s3', es: '¿tú tienes tiempo esta semana?', altEs: ['tú tienes tiempo esta semana', '¿tienes tiempo esta semana?'], en: 'do you have time this week?', altEn: ['do you have time this week'], note: 'TENER present tense: tengo, tienes, tiene, tenemos, tienen (e → ie stem change in tienes/tiene/tienen).' },
  { id: 'c_nosotros_vamos', stage: 'a1_conv_s3', es: 'nosotros vamos al mercado temprano', altEs: ['vamos al mercado temprano'], en: 'we go to the market early', altEn: ['we go to the market early'], note: 'IR present tense: voy, vas, va, vamos, van — remember "a + el mercado" contracts to "al mercado"!' },
  { id: 'c_ellos_quieren', stage: 'a1_conv_s3', es: 'ellos quieren comer mariscos', altEs: ['quieren comer mariscos'], en: 'they want to eat seafood', altEn: ['they want to eat seafood'], note: 'QUERER present tense: quiero, quieres, quiere, queremos, quieren. Panama\'s Mercado de Mariscos is famous for fresh seafood!' },
  { id: 'c_ustedes_pueden', stage: 'a1_conv_s3', es: '¿ustedes pueden venir mañana?', altEs: ['ustedes pueden venir mañana', '¿pueden venir mañana?'], en: 'can you all come tomorrow?', altEn: ['can you guys come tomorrow', 'can you all come tomorrow'], note: 'Panama & all of Latin America use "ustedes" (never Spain\'s "vosotros") for plural "you" — same verb ending as "ellos"!' },
  { id: 'c_sabes_donde', stage: 'a1_conv_s3', es: '¿sabes dónde está la salida?', altEs: ['sabes dónde está la salida', '¿sabe dónde está la salida?'], en: 'do you know where the exit is?', altEn: ['do you know where the exit is'], note: 'SABER (sé, sabes, sabe, sabemos, saben) = knowing facts & information; CONOCER = knowing people & places.' },
  {
    id: 'c_mas_grande',
    stage: 'a1_conv_s3',
    es: 'esta casa es más grande que la otra',
    altEs: ['es más grande que la otra'],
    en: 'this house is bigger than the other one',
    altEn: ['this house is larger than the other one', 'this house is bigger than the other'],
    note: 'Never add "-er" in Spanish — always say "más + adjective + que" (more [adj] than)!',
    structure: {
      bank: 'comparison_pairs',
      patternEs: '[item A] es más [adj] que [item B]',
      patternEn: '[item A] is more [adj] than [item B]',
      build: (cp) => ({
        es: `${cp.es}`,
        altEs: [],
        en: `${cp.en}`
      })
    }
  },
  { id: 'c_menos_caro', stage: 'a1_conv_s3', es: 'el bus es menos caro que el taxi', altEs: ['el bus es más barato que el taxi'], en: 'the bus is less expensive than the taxi', altEn: ['the bus is cheaper than the taxi', 'the bus is less expensive than the taxi'], note: '"Menos + adjective + que" = "less [adj] than" — in Panama, Metrobus rides cost only $0.25!' },
  { id: 'c_mejor_peor', stage: 'a1_conv_s3', es: 'este café es mejor que el otro', altEs: ['es mejor que el otro', 'mejor o peor'], en: 'this coffee is better than the other one', altEn: ['this coffee is better than the other', 'this coffee is better than the other one'], note: 'Irregular comparatives: "mejor" (better) and "peor" (worse) — never say "más mejor" or "más bueno"!' },
  { id: 'c_tan_bueno', stage: 'a1_conv_s3', es: 'Panamá es tan bonito como dicen', altEs: ['es tan bonito como dicen'], en: 'Panama is as beautiful as they say', altEn: ['panama is as nice as they say', 'panama is as pretty as they say', 'panama is as beautiful as they say'], note: 'Equal comparisons use "tan + adjective + como" (as [adj] as) — congratulations on completing full CEFR A1!' }
];

export default {
  id: 'a1_conv',
  meta,
  guide,
  items
};
