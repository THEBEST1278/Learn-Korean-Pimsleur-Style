// Songs for the Song tab. Only words that are free to use: a sound chant written for this app, and two
// traditional songs everyone in Korea knows: Arirang, the folk song of the whole country, and Gom se
// mari, Three Bears, the first song Korean children learn. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary while the lyrics
// are read at the source.)
//   sections: lines of th (Korean), en (meaning), gloss: [English, Korean] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'sounds',
    title: '달, 탈, 딸',
    titleEn: 'The three sounds chant',
    artist: 'A sound chant · written for this app',
    source: '',
    video: '',
    about: 'Korean has three kinds of k, t, p, ch: plain, with a puff of air, and tense. English hears them as one, and they make different words: 달, the moon; 탈, a mask; 딸, a daughter. Say each line slowly, with a hand in front of your mouth: you feel the puff only on the middle word.',
    sections: [
      { name: 'Chant', lines: [
        { th: '달, 탈, 딸', en: 'the moon, a mask, a daughter', gloss: [['the moon', '달'], ['a mask', '탈'], ['a daughter', '딸']] },
        { th: '불, 풀, 뿔', en: 'fire, grass, a horn', gloss: [['fire', '불'], ['grass', '풀'], ['a horn', '뿔']] },
        { th: '자요, 차요, 짜요', en: 'I sleep, it is cold, it is salty', gloss: [['I sleep', '자요'], ['it is cold', '차요'], ['it is salty', '짜요']] },
        { th: '방에서 빵 먹어요', en: 'I eat bread in my room', gloss: [['I eat', '먹어요'], ['bread', '빵'], ['in my room', '방에서']] },
      ] },
    ],
    words: [
      { id: 'song-moon', en: 'the moon', th: '달' },
      { id: 'song-mask', en: 'a mask', th: '탈' },
      { id: 'song-fire', en: 'fire; a light', th: '불' },
    ],
    more: [
      { id: 'song-bread', en: 'bread', th: '빵' },
    ],
  },
  {
    id: 'arirang',
    title: '아리랑',
    titleEn: 'Arirang',
    artist: 'A Korean folk song · traditional',
    source: '',
    video: '',
    about: 'The best-known song of Korea, North and South: sung at weddings and football matches, and by both Korean teams when they marched together at the Olympics. There are hundreds of Arirangs; this is the one from around Seoul. Someone is leaving over the Arirang pass, and the one left behind sings: you will not get ten li, a few miles, before your feet hurt. Arirang itself has no meaning anyone agrees on.',
    sections: [
      { name: 'Verse', lines: [
        { th: '아리랑 아리랑 아라리요', en: 'Arirang, Arirang, arariyo', gloss: [['Arirang, Arirang', '아리랑 아리랑'], ['arariyo', '아라리요']] },
        { th: '아리랑 고개로 넘어간다', en: 'over the Arirang pass you go', gloss: [['you go over', '넘어간다'], ['the Arirang pass', '아리랑 고개로']] },
        { th: '나를 버리고 가시는 님은', en: 'my love, who leaves me behind', gloss: [['my love', '님은'], ['who goes', '가시는'], ['leaving me', '나를 버리고']] },
        { th: '십 리도 못 가서 발병 난다', en: "won't get ten li before your feet hurt", gloss: [["won't get", '못 가서'], ['ten li', '십 리도'], ['before your feet hurt', '발병 난다']] },
      ] },
    ],
    words: [
      { id: 'song-pass', en: 'a mountain pass', th: '고개' },
      { id: 'song-leave', en: 'leaving me behind', th: '나를 버리고' },
      { id: 'song-foot-sore', en: 'my feet hurt', th: '발병 난다' },
    ],
  },
  {
    id: 'bears',
    title: '곰 세 마리',
    titleEn: 'Three Bears',
    artist: 'A Korean children’s song · traditional',
    source: '',
    video: '',
    about: 'The first song most Korean children learn, with a little dance for each bear. Three bears live in one house: the papa bear is fat, the mama bear is slim, and the baby bear is very cute. 마리 is the counting word for animals.',
    sections: [
      { name: 'Song', lines: [
        { th: '곰 세 마리가 한 집에 있어', en: 'three bears are in one house', gloss: [['three', '세 마리가'], ['bears', '곰'], ['are', '있어'], ['in one house', '한 집에']] },
        { th: '아빠 곰, 엄마 곰, 애기 곰', en: 'papa bear, mama bear, baby bear', gloss: [['papa bear', '아빠 곰'], ['mama bear', '엄마 곰'], ['baby bear', '애기 곰']] },
        { th: '아빠 곰은 뚱뚱해', en: 'the papa bear is fat', gloss: [['the papa bear', '아빠 곰은'], ['is fat', '뚱뚱해']] },
        { th: '엄마 곰은 날씬해', en: 'the mama bear is slim', gloss: [['the mama bear', '엄마 곰은'], ['is slim', '날씬해']] },
        { th: '애기 곰은 너무 귀여워', en: 'the baby bear is so cute', gloss: [['the baby bear', '애기 곰은'], ['is so cute', '너무 귀여워']] },
        { th: '으쓱 으쓱 잘한다', en: 'shrug, shrug, well done!', gloss: [['shrug, shrug', '으쓱 으쓱'], ['well done', '잘한다']] },
      ] },
    ],
    words: [
      { id: 'song-bear', en: 'a bear', th: '곰' },
      { id: 'song-three-animals', en: 'three (animals)', th: '세 마리' },
      { id: 'song-fat', en: 'fat (to a friend)', th: '뚱뚱해' },
      { id: 'song-slim', en: 'slim (to a friend)', th: '날씬해' },
    ],
    more: [
      { id: 'song-cute', en: 'so cute (to a friend)', th: '너무 귀여워' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
