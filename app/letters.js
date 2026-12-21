// Hangul, the Korean alphabet, for the Letters tab. Hangul was made in 1443 by King Sejong so that
// everyone could learn to read in days. It has 14 basic consonants and 10 basic vowels, written in
// blocks, one block per syllable: the first consonant on the left or on top, the vowel beside it or
// under it, and an ending consonant at the bottom: ㅎ + ㅏ + ㄴ = 한, ㄱ + ㅡ + ㄹ = 글, 한글, Hangul.
// A syllable that starts with a vowel is written with ㅇ, which has no sound at the start: 아 is a.
//
// Each item is one letter.
//   th      – the letter, shown big on screen (a final letter is shown in a block: 악)
//   name    – what the Korean voice says for it: a consonant's name (기역), a vowel's sound (아)
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'puff', 'tense' or 'final' (base: the final letter itself)
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels1', title: 'Letters 1 · The first vowels',
        items: [
          S('vowel', 'ㅏ', '아', 'a', 'ㅏ is a, as in father. A long stroke with a short one pointing right. A vowel never stands alone: at the start of a syllable it takes the silent ㅇ, so it is written 아', ex('아이', 'a child')),
          S('vowel', 'ㅓ', '어', 'eo', 'ㅓ is the o of hot or the u of up, with the mouth open and the lips loose: the guide writes it eo. It is ㅏ turned to point left', ex('어디', 'where')),
          S('vowel', 'ㅗ', '오', 'o', 'ㅗ is o, as in go, with rounded lips and no glide to w. The short stroke points up', ex('오이', 'a cucumber')),
          S('vowel', 'ㅜ', '우', 'u', 'ㅜ is u, as in moon. The short stroke points down', ex('우리', 'we, our')),
          S('vowel', 'ㅡ', '으', 'eu', 'ㅡ is a sound English does not have: say oo, then spread your lips flat as if smiling. The guide writes it eu. It is a flat line, like flat lips', ex('이름', 'a name')),
          S('vowel', 'ㅣ', '이', 'i', 'ㅣ is ee, as in see. A standing line', ex('이', 'two; a tooth')),
          S('cons', 'ㅇ', '이응', '–', 'ㅇ, the circle, has no sound at the start of a syllable: it only holds the place of a consonant, so 아 is just a. At the end of a syllable it is ng: 앙 is ang', ex('아이', 'a child')),
        ],
      },
      {
        key: 'cons1', title: 'Letters 2 · First consonants',
        items: [
          S('cons', 'ㄱ', '기역', 'g', 'ㄱ is between k and g: a soft k at the start of a word, a g between vowels. Its name is giyeok', ex('가방', 'a bag')),
          S('cons', 'ㄴ', '니은', 'n', 'ㄴ is n. It draws the tongue touching the top of the mouth. Its name is nieun', ex('나무', 'a tree')),
          S('cons', 'ㄷ', '디귿', 'd', 'ㄷ is between t and d: a soft t at the start of a word, a d between vowels. It is ㄴ with a lid. Its name is digeut', ex('다리', 'a leg; a bridge')),
          S('cons', 'ㄹ', '리을', 'r / l', 'ㄹ is a quick flap, like the tt of an American butter, between vowels: the guide writes r. At the end of a syllable it is l. Its name is rieul', ex('우리', 'we, our')),
          S('cons', 'ㅁ', '미음', 'm', 'ㅁ is m: a square, like closed lips. Its name is mieum', ex('머리', 'the head; hair')),
        ],
      },
      {
        key: 'cons2', title: 'Letters 3 · More consonants',
        items: [
          S('cons', 'ㅂ', '비읍', 'b', 'ㅂ is between p and b: a soft p at the start of a word, a b between vowels. Its name is bieup', ex('바다', 'the sea')),
          S('cons', 'ㅅ', '시옷', 's', 'ㅅ is s; before ㅣ, and the y vowels, it is sh: 시 is shi. Its name is shiot', ex('사람', 'a person')),
          S('cons', 'ㅈ', '지읒', 'j', 'ㅈ is between ch and j: a soft ch at the start of a word, a j between vowels. Its name is jieut', ex('지도', 'a map')),
          S('cons', 'ㅎ', '히읗', 'h', 'ㅎ is h. Between vowels it is very light, and often hardly said. Its name is hieut', ex('하나', 'one')),
        ],
      },
      {
        key: 'yvowels', title: 'Letters 4 · Vowels with y',
        items: [
          S('vowel', 'ㅑ', '야', 'ya', 'ㅑ is ya: ㅏ with a second short stroke. A second stroke adds a y in front', ex('야구', 'baseball')),
          S('vowel', 'ㅕ', '여', 'yeo', 'ㅕ is yeo: a y and then ㅓ, like the yo of young', ex('여자', 'a woman')),
          S('vowel', 'ㅛ', '요', 'yo', 'ㅛ is yo, as in yoga', ex('요리', 'cooking')),
          S('vowel', 'ㅠ', '유', 'yu', 'ㅠ is yu, as in you', ex('우유', 'milk')),
        ],
      },
      {
        key: 'puff', title: 'Letters 5 · With a puff of air',
        items: [
          S('puff', 'ㅋ', '키읔', 'k', 'ㅋ is k with a strong puff of air, stronger than English k: hold a hand in front of your mouth and feel it. It is ㄱ with an extra stroke', ex('커피', 'coffee')),
          S('puff', 'ㅌ', '티읕', 't', 'ㅌ is t with a strong puff of air. It is ㄷ with an extra stroke', ex('토마토', 'a tomato')),
          S('puff', 'ㅍ', '피읖', 'p', 'ㅍ is p with a strong puff of air', ex('포도', 'grapes')),
          S('puff', 'ㅊ', '치읓', 'ch', 'ㅊ is ch with a strong puff of air. It is ㅈ with a stroke on top', ex('차', 'tea; a car')),
        ],
      },
      {
        key: 'tense', title: 'Letters 6 · Doubled: tense',
        items: [
          S('tense', 'ㄲ', '쌍기역', 'kk', 'ㄲ, a doubled ㄱ, is a tense k with no puff of air at all: tighten your throat, as in the k of sky. The guide writes kk', ex('까치', 'a magpie')),
          S('tense', 'ㄸ', '쌍디귿', 'tt', 'ㄸ is a tense t with no air: the t of stop', ex('딸', 'a daughter')),
          S('tense', 'ㅃ', '쌍비읍', 'pp', 'ㅃ is a tense p with no air: the p of spin', ex('빵', 'bread')),
          S('tense', 'ㅆ', '쌍시옷', 'ss', 'ㅆ is a tense, sharp s, said with a tight throat', ex('싸다', 'to be cheap')),
          S('tense', 'ㅉ', '쌍지읒', 'jj', 'ㅉ is a tense j or ch, with no air', ex('짜다', 'to be salty')),
        ],
      },
      {
        key: 'vowels2', title: 'Letters 7 · ae and e',
        items: [
          S('vowel', 'ㅐ', '애', 'ae', 'ㅐ is the e of bed, a little more open. The guide writes it ae', ex('개', 'a dog')),
          S('vowel', 'ㅔ', '에', 'e', 'ㅔ is the e of bed. Today most Koreans say ㅐ and ㅔ the same: you tell them apart from the word', ex('네', 'yes')),
          S('vowel', 'ㅒ', '얘', 'yae', 'ㅒ is yae, the ye of yes', ex('얘기', 'a talk, a story')),
          S('vowel', 'ㅖ', '예', 'ye', 'ㅖ is ye, as in yes. After a consonant it is often said just e: 시계 is 시게, a clock', ex('예', 'yes (polite)')),
        ],
      },
      {
        key: 'vowels3', title: 'Letters 8 · Vowels with w',
        items: [
          S('vowel', 'ㅘ', '와', 'wa', 'ㅘ is ㅗ and ㅏ together: wa, as in wander', ex('사과', 'an apple; an apology')),
          S('vowel', 'ㅝ', '워', 'wo', 'ㅝ is ㅜ and ㅓ together: wo, as in won', ex('뭐', 'what')),
          S('vowel', 'ㅙ', '왜', 'wae', 'ㅙ is ㅗ and ㅐ together: wae, the we of wet', ex('왜', 'why')),
          S('vowel', 'ㅞ', '웨', 'we', 'ㅞ is ㅜ and ㅔ together: we, as in wet. It sounds just like ㅙ', ex('스웨터', 'a sweater')),
          S('vowel', 'ㅚ', '외', 'oe', 'ㅚ, ㅗ and ㅣ, is said we today, like ㅙ: 회사 is hwe-sa. The guide writes oe', ex('회사', 'a company, the office')),
          S('vowel', 'ㅟ', '위', 'wi', 'ㅟ is ㅜ and ㅣ together: wi, as in we', ex('귀', 'an ear')),
          S('vowel', 'ㅢ', '의', 'ui', 'ㅢ is ㅡ and ㅣ together, eu-i said quickly. After a consonant it is just i, and as the word of, e', ex('의사', 'a doctor')),
        ],
      },
      {
        key: 'finals', title: 'Letters 9 · Letters at the end',
        items: [
          S('final', '악', '악', 'k', 'A consonant at the bottom of a block ends the syllable. ㄱ, ㄲ and ㅋ at the end are all a k that stops without letting the air out', ex('책', 'a book'), { base: 'ㄱ' }),
          S('final', '안', '안', 'n', 'ㄴ at the end is n', ex('산', 'a mountain'), { base: 'ㄴ' }),
          S('final', '앋', '앋', 't', 'ㄷ at the end is a t that stops without letting the air out. ㅌ, ㅅ, ㅆ, ㅈ, ㅊ and ㅎ at the end are said the same', ex('듣다', 'to listen, to hear'), { base: 'ㄷ' }),
          S('final', '앗', '앗', 't', 'ㅅ at the end is not s but the same stopped t as ㄷ: 맛 is mat', ex('맛', 'a taste'), { base: 'ㅅ' }),
          S('final', '알', '알', 'l', 'ㄹ at the end is l, with the tongue held up', ex('물', 'water'), { base: 'ㄹ' }),
          S('final', '암', '암', 'm', 'ㅁ at the end is m', ex('밤', 'night; a chestnut'), { base: 'ㅁ' }),
          S('final', '압', '압', 'p', 'ㅂ and ㅍ at the end are a p that stops with the lips closed, without letting the air out', ex('밥', 'cooked rice, a meal'), { base: 'ㅂ' }),
          S('final', '앙', '앙', 'ng', 'ㅇ at the end is ng, as in sing. At the start it was silent', ex('강', 'a river'), { base: 'ㅇ' }),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
