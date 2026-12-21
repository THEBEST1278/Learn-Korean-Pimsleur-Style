// The language this app teaches: Korean. Everything the engine (app.js) needs to know about Korean is here.
//
// Korean is written in Hangul: letters grouped into a square block for each syllable (ㅎ+ㅏ+ㄴ = 한).
// The pronunciation guide is made here from the spelling, in the letters of the Revised Romanization that
// Korea uses on its signs, one syllable per hyphen: 감사합니다 gam-sa-ham-ni-da. It spells what is SAID,
// not what is written, because a consonant at the end of a syllable changes when the next one starts:
//   - it moves over to a syllable that starts with a vowel: 한국어 is said 한구거, han-gu-geo;
//   - k, t, p turn into ng, n, m before n or m: 합니다 is said 함니다, ham-ni-da;
//   - h makes a k, t, p or ch next to it puff: 좋다 is said 조타, jo-ta; 축하 추카, chu-ka;
//   - after k, t, p, the next g, d, b, s, j is said tense: 학교 is said 학꾜, hak-kkyo;
//   - n and l together are said ll: 연락 is said 열락, yeol-lak.
// The words the rules miss, mostly two-character Sino-Korean words with a tense second half (인기
// in-kki), are listed in SAID with how they are said, in Hangul.
// Two changes to the Revised Romanization, for English speakers: ㅅ before an i or a y sound is written
// sh (시 shi, 셔 sheo), which is how it sounds; and a tense consonant is doubled (kk, tt, pp, ss, jj).
(function () {
  const BASE = 0xac00;
  const INI = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const MED = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
  const FIN = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const isSyl = c => { const n = c.codePointAt(0); return n >= BASE && n <= 0xd7a3; };
  const split = c => { const n = c.codePointAt(0) - BASE; return { i: INI[Math.floor(n / 588)], v: MED[Math.floor((n % 588) / 28)], f: FIN[n % 28] }; };
  const join = s => String.fromCodePoint(BASE + INI.indexOf(s.i) * 588 + MED.indexOf(s.v) * 28 + FIN.indexOf(s.f));

  // Words the rules below do not get right: how they are said, in Hangul.
  const SAID = {
    // a tense consonant the spelling does not show (Sino-Korean words, and words joined from two)
    '인기': '인끼', '문법': '문뻡', '사건': '사껀', '성격': '성껵', '가능성': '가능썽', '안과': '안꽈', '문자': '문짜',
    '한자': '한짜', '물가': '물까', '길가': '길까', '비빔밥': '비빔빱', '볶음밥': '보끔빱', '김밥': '김빱',
    '일주일': '일쭈일', '일주일에': '일쭈이레', '발전': '발쩐', '결정': '결쩡', '출신': '출씬', '열심히': '열씸히',
    '절대': '절때', '절대로': '절때로', '물고기': '물꼬기', '술집': '술찝', '눈병': '눈뼝', '산길': '산낄',
    '손가락': '손까락', '발가락': '발까락', '잠자리': '잠짜리', '보름달': '보름딸', '등불': '등뿔', '창문': '창문',
    '용돈': '용똔', '강가': '강까', '초점': '초쩜', '평가': '평까', '조건': '조껀', '사진': '사진', '여권': '여꿘',
    '안경': '안경', '점수': '점쑤', '불고기': '불고기', '갈비': '갈비', '할 일': '할 릴', '할인': '하린',
    '신다': '신따', '신고': '신꼬', '감다': '감따', '안다': '안따', '참다': '참따',
    '물론이죠': '물로니죠', '맞아요': '마자요',
    // a vowel that does not link over a word joined from two
    '맛없어요': '마덥써요', '맛없다': '마덥따', '못 와요': '모 돠요', '몇 월': '며 둴', '몇월': '며둴',
    '첫인상': '처딘상', '헛웃음': '허두슴',
    // n added before i, ya, yeo, yo, yu where two words join
    '한여름': '한녀름', '솜이불': '솜니불', '색연필': '생년필', '식용유': '시굥뉴', '나뭇잎': '나문닙',
    '앞일': '암닐', '맨입': '맨닙', '무슨 일': '무슨 닐', '무슨 요일이에요': '무슨 뇨이리에요', '무슨 요일': '무슨 뇨일', '책 읽어요': '챙 닐거요', '못 읽어요': '몬 닐거요', '무슨 일이에요': '무슨 니리에요', '한 일': '한 닐',
    '십육': '심뉵', '육육': '융뉵', '서른여섯': '서른녀섣', '스물여섯': '스물려섣', '열여섯': '열려섣',
    '열여덟': '열려덜', '스물여덟': '스물려덜', '서른여덟': '서른녀덜',
    // ㄹ before ㄴ in Sino-Korean words that are said nn, and other one-offs
    '의견란': '의견난', '발병': '발뼝', '경찰서': '경찰써', '경찰서에': '경찰써에', '생산량': '생산냥',
    '닭': '닥', '닭고기': '닥꼬기', '여덟': '여덜', '넓어요': '널버요', '밟아요': '발바요', '밟다': '밥따',
    '읽고': '일꼬', '맑고': '말꼬', '맛있어요': '마시써요', '맛있다': '마싣따', '맛있는': '마신는',
    '멋있어요': '머시써요', '멋있다': '머싣따', '멋있는': '머신는',
    // the particle 의 (of), said e
    '저의': '저에', '나의': '나에', '우리의': '우리에', '친구의': '친구에', '한국의': '한구게',
  };
  // Words ending in 의 that are nouns, not the particle: their 의 is said i.
  const UI_NOUN = ['거의', '회의', '주의', '동의', '강의', '예의', '정의', '의의', '편의', '토의', '합의', '민주주의', '자본주의'];

  // The h, k, t, p, ch: which letters each final becomes before a consonant (the seven final sounds).
  const NEUT = { 'ㄱ': 'ㄱ', 'ㄲ': 'ㄱ', 'ㅋ': 'ㄱ', 'ㄳ': 'ㄱ', 'ㄺ': 'ㄱ', 'ㄴ': 'ㄴ', 'ㄵ': 'ㄴ', 'ㄶ': 'ㄴ',
    'ㄷ': 'ㄷ', 'ㅅ': 'ㄷ', 'ㅆ': 'ㄷ', 'ㅈ': 'ㄷ', 'ㅊ': 'ㄷ', 'ㅌ': 'ㄷ', 'ㅎ': 'ㄷ', 'ㄹ': 'ㄹ', 'ㄼ': 'ㄹ',
    'ㄽ': 'ㄹ', 'ㄾ': 'ㄹ', 'ㅀ': 'ㄹ', 'ㄻ': 'ㅁ', 'ㅁ': 'ㅁ', 'ㅂ': 'ㅂ', 'ㅍ': 'ㅂ', 'ㅄ': 'ㅂ', 'ㄿ': 'ㅂ', 'ㅇ': 'ㅇ', '': '' };
  // A double final: the first letter stays, the second moves over to a vowel.
  const DOUBLE = { 'ㄳ': ['ㄱ', 'ㅆ'], 'ㄵ': ['ㄴ', 'ㅈ'], 'ㄶ': ['ㄴ', 'ㅎ'], 'ㄺ': ['ㄹ', 'ㄱ'], 'ㄻ': ['ㄹ', 'ㅁ'],
    'ㄼ': ['ㄹ', 'ㅂ'], 'ㄽ': ['ㄹ', 'ㅆ'], 'ㄾ': ['ㄹ', 'ㅌ'], 'ㄿ': ['ㄹ', 'ㅍ'], 'ㅀ': ['ㄹ', 'ㅎ'], 'ㅄ': ['ㅂ', 'ㅆ'] };
  const TENSE = { 'ㄱ': 'ㄲ', 'ㄷ': 'ㄸ', 'ㅂ': 'ㅃ', 'ㅅ': 'ㅆ', 'ㅈ': 'ㅉ' };
  const ASPIRATE = { 'ㄱ': 'ㅋ', 'ㄷ': 'ㅌ', 'ㅂ': 'ㅍ', 'ㅈ': 'ㅊ' };
  const NASAL = { 'ㄱ': 'ㅇ', 'ㄷ': 'ㄴ', 'ㅂ': 'ㅁ' };

  // How a word (one block of Hangul) is said: its syllables, each { i, v, f } with f one of the seven
  // final sounds. prev: the word before it, for the few changes that cross a space.
  function said(word, prev) {
    const s = [...word].map(split);
    const n = s.length;
    // the polite 요 after a word ending in n or m takes an n: 그쪽은요 그쪼근뇨, 잠깐만요 잠깐만뇨
    if (n > 1 && s[n - 1].i === 'ㅇ' && s[n - 1].v === 'ㅛ' && !s[n - 1].f && (s[n - 2].f === 'ㄴ' || s[n - 2].f === 'ㅁ')) s[n - 1].i = 'ㄴ';
    for (let k = 0; k < n; k++) {
      const a = s[k], b = s[k + 1];
      if (!b) { a.f = NEUT[a.f] ?? a.f; break; }
      let F = a.f;
      if (!F) continue;
      if (b.i === 'ㅇ') {
        // a final moves over to a vowel: ㅎ is lost, a double final moves its second letter
        if (F === 'ㅇ') continue;
        if (F === 'ㅎ') { a.f = ''; continue; }
        if (DOUBLE[F]) {
          let [stay, go] = DOUBLE[F];
          if (go === 'ㅎ') { a.f = ''; b.i = stay; continue; }
          a.f = stay; b.i = go; continue;
        }
        // ㄷ, ㅌ before 이 are said ㅈ, ㅊ (같이 가치)
        if (b.v === 'ㅣ' && (F === 'ㄷ' || F === 'ㅌ')) { a.f = ''; b.i = F === 'ㄷ' ? 'ㅈ' : 'ㅊ'; continue; }
        a.f = ''; b.i = F; continue;
      }
      // h with a k, t, p, ch next to it: one puffed sound
      if (b.i === 'ㅎ') {
        const base = DOUBLE[F] ? DOUBLE[F] : [null, F];
        const last = base[1];
        const kind = NEUT[last];
        if (kind === 'ㄱ' || kind === 'ㄷ' || kind === 'ㅂ') {
          b.i = (last === 'ㅈ' || last === 'ㅊ') ? 'ㅊ' : ASPIRATE[kind];
          a.f = base[0] ? NEUT[base[0]] : '';
          continue;
        }
      }
      if (F === 'ㅎ' || F === 'ㄶ' || F === 'ㅀ') {
        const keep = F === 'ㅎ' ? '' : F === 'ㄶ' ? 'ㄴ' : 'ㄹ';
        if (ASPIRATE[b.i]) { b.i = ASPIRATE[b.i]; a.f = keep; continue; }
        if (b.i === 'ㅅ') { b.i = 'ㅆ'; a.f = keep; continue; }
        if (b.i === 'ㄴ') { a.f = keep || 'ㄴ'; if (keep === 'ㄹ') b.i = 'ㄹ'; continue; }
        a.f = keep || 'ㄷ';
      }
      // ㄺ before ㄱ keeps its ㄹ (읽고 일꼬); ㄵ, ㄻ are verb stems: what follows is tense
      const stemTense = F === 'ㄵ' || F === 'ㄻ';
      if (F === 'ㄺ' && b.i === 'ㄱ') { a.f = 'ㄹ'; b.i = 'ㄲ'; continue; }
      F = a.f = NEUT[a.f] ?? a.f;
      // k, t, p before n, m: ng, n, m
      if (NASAL[F] && (b.i === 'ㄴ' || b.i === 'ㅁ')) { a.f = NASAL[F]; continue; }
      // l after anything but l is said n (and k, t, p before it turn nasal); n and l together are ll
      if (b.i === 'ㄹ') {
        if (F === 'ㄴ') { a.f = 'ㄹ'; continue; }
        if (F === 'ㅁ' || F === 'ㅇ') { b.i = 'ㄴ'; continue; }
        if (NASAL[F]) { a.f = NASAL[F]; b.i = 'ㄴ'; continue; }
      }
      if (F === 'ㄹ' && b.i === 'ㄴ') { b.i = 'ㄹ'; continue; }
      // after k, t, p: tense
      if ((F === 'ㄱ' || F === 'ㄷ' || F === 'ㅂ') && TENSE[b.i]) { b.i = TENSE[b.i]; continue; }
      if (stemTense && TENSE[b.i]) { b.i = TENSE[b.i]; continue; }
      // -ㄹ게(요), I will: 할게요 is said 할께요
      if (F === 'ㄹ' && b.i === 'ㄱ' && b.v === 'ㅔ' && !b.f && (k + 2 === n || (s[k + 2] && s[k + 2].i === 'ㅇ' && s[k + 2].v === 'ㅛ' && k + 3 === n))) { b.i = 'ㄲ'; continue; }
    }
    // across the space: after the -ㄹ of a verb (갈 거예요, 할 수 있어요) the next g, s, d, j is tense
    if (prev && n) {
      const p = split([...prev].pop());
      if (p.f === 'ㄹ' && TENSE[s[0].i] && /^(거|게|걸|건|겁|수|줄)/.test(word)) s[0].i = TENSE[s[0].i];
    }
    // vowels: ㅈ ㅉ ㅊ before ㅕ say ㅓ (져 저); ㅢ after a consonant says ㅣ, and inside a word too
    s.forEach((x, k) => {
      if (x.i === 'ㅈ' || x.i === 'ㅉ' || x.i === 'ㅊ') x.v = { 'ㅕ': 'ㅓ', 'ㅛ': 'ㅗ', 'ㅑ': 'ㅏ', 'ㅠ': 'ㅜ', 'ㅒ': 'ㅐ', 'ㅖ': 'ㅔ' }[x.v] || x.v;
      if (x.v === 'ㅢ' && (x.i !== 'ㅇ' || k > 0)) x.v = 'ㅣ';
    });
    return s;
  }
  // Which of the course's words ending in 의 are the particle (said e).
  function particleUi(word) {
    return word.length > 1 && word.endsWith('의') && !UI_NOUN.some(w => word.endsWith(w));
  }

  // Each sound in the guide's letters.
  const R_INI = { 'ㄱ': 'g', 'ㄲ': 'kk', 'ㄴ': 'n', 'ㄷ': 'd', 'ㄸ': 'tt', 'ㄹ': 'r', 'ㅁ': 'm', 'ㅂ': 'b', 'ㅃ': 'pp', 'ㅅ': 's',
    'ㅆ': 'ss', 'ㅇ': '', 'ㅈ': 'j', 'ㅉ': 'jj', 'ㅊ': 'ch', 'ㅋ': 'k', 'ㅌ': 't', 'ㅍ': 'p', 'ㅎ': 'h' };
  const R_MED = { 'ㅏ': 'a', 'ㅐ': 'ae', 'ㅑ': 'ya', 'ㅒ': 'yae', 'ㅓ': 'eo', 'ㅔ': 'e', 'ㅕ': 'yeo', 'ㅖ': 'ye', 'ㅗ': 'o',
    'ㅘ': 'wa', 'ㅙ': 'wae', 'ㅚ': 'oe', 'ㅛ': 'yo', 'ㅜ': 'u', 'ㅝ': 'wo', 'ㅞ': 'we', 'ㅟ': 'wi', 'ㅠ': 'yu', 'ㅡ': 'eu',
    'ㅢ': 'ui', 'ㅣ': 'i' };
  const R_FIN = { '': '', 'ㄱ': 'k', 'ㄴ': 'n', 'ㄷ': 't', 'ㄹ': 'l', 'ㅁ': 'm', 'ㅂ': 'p', 'ㅇ': 'ng' };
  function romSyl(x, prevFinal) {
    let i = R_INI[x.i], v = R_MED[x.v];
    if (x.i === 'ㄹ' && prevFinal === 'ㄹ') i = 'l';
    // ㅅ, ㅆ before i or y: sh, ssh (시 shi, 셔 sheo)
    if ((x.i === 'ㅅ' || x.i === 'ㅆ') && /^(i|y)/.test(v) && v !== 'ui') { i += 'h'; if (v !== 'i') v = v.slice(1); }
    return i + v + (R_FIN[x.f] ?? '');
  }
  // One word in the guide: its syllables, said, joined with hyphens.
  function wordRom(w, prev) {
    const parts = w.split(/([가-힣]+)/);
    return parts.map(p => {
      if (!/^[가-힣]+$/.test(p)) return p;
      const s = syllables(p, prev);
      return s.map(x => x.text).join('-');
    }).join('');
  }
  // Syllables of a word: [{ ch, text, stressed: false }] (ch as written, text in the guide).
  function syllables(word, prev) {
    let src = word;
    const fixed = SAID[(prev ? prev + ' ' : '') + word] || SAID[word];
    let s;
    if (fixed && fixed.includes(' ')) s = said(fixed.split(' ').pop()).map(x => x);
    else if (fixed) s = said(fixed);
    else {
      if (particleUi(src)) src = src.slice(0, -1) + '에';
      s = said(src, prev);
    }
    const chars = [...word];
    // a fixed pronunciation keeps its own final letters (said() already made them the seven sounds)
    return s.map((x, k) => ({ ...x, ch: chars[k] || '', text: romSyl(x, k ? s[k - 1].f : ''), stressed: false }));
  }

  const LET = '가-힣ㄱ-ㅎㅏ-ㅣ';
  const WORD = new RegExp(`[${LET}]+`, 'g');
  // Single letters (ㄱ, ㅏ) in the guide: their sound.
  const JAMO_ROM = { ...Object.fromEntries(INI.map(c => [c, R_INI[c] || '-'])), ...R_MED };

  const api = {
    code: 'ko',
    bcp47: 'ko-KR',
    name: 'Korean',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices InJoon and SunHi, until native
    // recordings replace them).
    speakers: { male: 'Minjun', female: 'Seoyeon' },
    testPhrase: '안녕하세요! 만나서 반가워요.',
    // Anything that is not part of a word: Hangul syllables and letters are.
    notLetters: new RegExp(`[^${LET}]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower: s => String(s),
    upper: s => String(s),
    // Speech recognition: compare without punctuation or spaces.
    speechNorm: s => String(s).normalize('NFC').replace(/[\s.,!?…'’"“”:;()~—–-]/g, ''),
    syncUrl: 'https://learn-korean-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` hold the letter of the card `it`. A Hangul syllable
    // is one character, so the whole block lights up: for ㄱ, every block that starts with ㄱ (가, 국);
    // for a final (it.kind 'final', it.base 'ㄱ'), every block that ends with it (국, 학); for a vowel,
    // every block with that vowel.
    part(it, text) {
      const letter = it.base || it.th.split(' ')[0];
      return [...text].map(c => {
        if (!isSyl(c)) return c === letter;
        const x = split(c);
        if (it.kind === 'final') return x.f === letter;
        if (MED.includes(letter)) return x.v === letter;
        return x.i === letter;
      });
    },

    // The Letters tab: Hangul.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'vowel', cons: 'letter', puff: 'letter', tense: 'letter', final: 'final letter', block: 'syllable' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Korean letters.',
    },

    // The pronunciation guide: one unit per word, its syllables as they are said. Two changes cross a
    // space, as words run together in speech: a k, t, p at the end of a word makes the next word's
    // g, d, b, s, j tense (몇 시 myeot sshi), and turns nasal before its n or m (못 먹어요 mon meo-geo-yo).
    romanize(text) {
      const parts = String(text || '').normalize('NFC').split(/([가-힣]+)/);
      const syls = parts.map((p, k) => (k % 2 ? syllables(p, k > 1 && parts[k - 1] === ' ' ? parts[k - 2] : null) : null));
      for (let k = 3; k < parts.length; k += 2) {
        if (parts[k - 1] !== ' ') continue;
        const a = syls[k - 2][syls[k - 2].length - 1], b = syls[k][0];
        if (b.i == null) continue;
        if (['ㄱ', 'ㄷ', 'ㅂ'].includes(a.f) && TENSE[b.i]) b.i = TENSE[b.i];
        else if (NASAL[a.f] && (b.i === 'ㄴ' || b.i === 'ㅁ')) a.f = NASAL[a.f];
        else if (NASAL[a.f] && b.i === 'ㄹ') { a.f = NASAL[a.f]; b.i = 'ㄴ'; }
      }
      return parts.map((p, k) => (k % 2 ? syls[k].map((x, j) => romSyl(x, j ? syls[k][j - 1].f : '')).join('-') : p.replace(/[ㄱ-ㅎㅏ-ㅣ]/g, c => JAMO_ROM[c] ?? c)))
        .join('').replace(/[“”]/g, '"');
    },
    // How a word is said, in Hangul (for the notes and for checking the guide).
    said(word, prev) { return syllables(word, prev).map(join).join(''); },
    // The key of a word's own recording and meaning: the word itself (Hangul has no capitals).
    wordKey(text, from, to) {
      return text.slice(from, to).normalize('NFC').replace(api.notLetters, '');
    },
    syllables: w => syllables(w),
    word: w => wordRom(w),

    // Korean does not change for a man or a woman, speaking or spoken to. The forms below are kept for
    // the learner's own name in the lessons ({민준|서연}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
