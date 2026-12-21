// The sounds of Korean, for Letters › Sound changes and Listen › Tricky sounds.
//
// Korean has no tones and no strong stress, so the engine's tone tools (from the Thai course) stay
// switched off: check() never finds one. What is used here:
//   CHANGES      the ways a letter is said differently from how it is written, when the next syllable
//                starts (한국어 is said 한구거): one card each on the Sound changes page
//   SOUNDS       pairs and triples of words one sound apart, for Listen › Tricky sounds: above all the
//                three kinds of k, t, p, ch and s (plain 달, puffed 탈, tense 딸), which English does not
//                tell apart, and ㅓ or ㅗ, ㅡ or ㅜ, final n or ng
//   KINDS        their labels on the Listen page
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];

  // Ways the spelling is not said letter by letter. Each card: the rule, and words to hear it in.
  const CHANGES = [
    { key: 'link', title: 'A final letter moves to a vowel', note: 'When the next syllable starts with ㅇ (no sound), the last letter of the one before moves over and starts it: 한국어 is said 한구거, han-gu-geo; 음악 is 으막, eu-mak. Korean runs the syllables together like this all the time.',
      words: [W('한국어', 'Korean (the language)'), W('음악', 'music'), W('이름이', 'the name (as the subject)'), W('읽어요', 'I read')] },
    { key: 'seven', title: 'Only seven sounds at the end', note: 'At the end of a word or before another consonant, a final letter is cut short and said as one of seven sounds: k, n, t, l, m, p or ng. So ㅅ, ㅈ, ㅊ, ㅌ and ㅎ all end in a t you hardly hear: 옷 ot, 꽃 kkot, 낮 nat. The lips or tongue close and stop, without letting the sound go.',
      words: [W('옷', 'clothes'), W('꽃', 'a flower'), W('밖', 'outside'), W('앞', 'the front'), W('낮', 'the daytime')] },
    { key: 'nasal', title: 'k, t, p before n or m become ng, n, m', note: 'A k, t or p sound at the end of a syllable turns into ng, n or m when the next one starts with n or m: 합니다 is said 함니다, ham-ni-da; 작년 장년, jang-nyeon; 끝나요 끈나요, kkeun-na-yo.',
      words: [W('감사합니다', 'thank you'), W('작년', 'last year'), W('끝나요', 'it ends'), W('십만', 'a hundred thousand')] },
    { key: 'tense', title: 'After k, t, p: a tense sound', note: 'After a k, t or p sound, the next ㄱ ㄷ ㅂ ㅅ ㅈ is said tense, as if written ㄲ ㄸ ㅃ ㅆ ㅉ: 학교 is said 학꾜, hak-kkyo; 식당 식땅, shik-ttang. The guide doubles the letter.',
      words: [W('학교', 'a school'), W('식당', 'a restaurant'), W('있습니다', 'there is (formal)'), W('먹고', 'eats and…')] },
    { key: 'h', title: 'ㅎ: a puff, or nothing', note: 'Next to a ㄱ, ㄷ, ㅂ or ㅈ, the ㅎ joins it into one puffed sound: 좋다 is said 조타, jo-ta; 축하해요 추카해요, chu-ka-hae-yo. Before a vowel a final ㅎ is not said at all: 좋아요 is 조아요, jo-a-yo; 괜찮아요 괜차나요.',
      words: [W('좋아요', "it's good; I like it"), W('괜찮아요', "it's all right"), W('축하해요', 'congratulations'), W('따뜻해요', "it's warm")] },
    { key: 'l', title: 'n and l', note: 'ㄴ and ㄹ side by side are both said l: 연락 is said 열락, yeol-lak, a call; 설날 설랄, seol-lal, the New Year. After m or ng, an ㄹ is said n: 음료 음뇨, eum-nyo, a drink.',
      words: [W('연락', 'contact, a call'), W('설날', 'the Lunar New Year'), W('음료', 'a drink'), W('몰라요', "I don't know")] },
    { key: 'chi', title: 'ㄷ, ㅌ before 이: j, ch', note: 'A final ㄷ or ㅌ before 이 is said ㅈ or ㅊ: 같이, together, is said 가치, ga-chi; 끝이 끄치.',
      words: [W('같이', 'together'), W('굳이', 'going out of your way'), W('해돋이', 'the sunrise')] },
    { key: 'ui', title: 'The three sounds of 의', note: '의 at the start of a word is ui, a quick eu-i: 의사, a doctor. After a consonant, or inside a word, it is a plain i: 희망 히망, hope; 회의 회이, a meeting. As the word of, after a noun, it is said 에, e: 저의 저에, my.',
      words: [W('의사', 'a doctor'), W('희망', 'hope'), W('회의', 'a meeting'), W('저의', 'my (formal)')] },
  ];

  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'dal', kind: 'three', title: '달, 탈 or 딸', words: [W('달', 'the moon'), W('탈', 'a mask'), W('딸', 'a daughter')] },
    { key: 'bul', kind: 'three', title: '불, 풀 or 뿔', words: [W('불', 'fire'), W('풀', 'grass; glue'), W('뿔', 'a horn')] },
    { key: 'jada', kind: 'three', title: '자다, 차다 or 짜다', words: [W('자다', 'to sleep'), W('차다', 'to kick; to be cold'), W('짜다', 'to be salty')] },
    { key: 'gong', kind: 'puff', title: '공 or 콩', words: [W('공', 'a ball'), W('콩', 'a bean')] },
    { key: 'bi', kind: 'puff', title: '비 or 피', words: [W('비', 'rain'), W('피', 'blood')] },
    { key: 'gae', kind: 'tense', title: '개 or 깨', words: [W('개', 'a dog'), W('깨', 'sesame')] },
    { key: 'gul', kind: 'tense', title: '굴 or 꿀', words: [W('굴', 'an oyster; a cave'), W('꿀', 'honey')] },
    { key: 'bang', kind: 'tense', title: '방 or 빵', words: [W('방', 'a room'), W('빵', 'bread')] },
    { key: 'sal', kind: 'tense', title: '살 or 쌀', words: [W('살', 'flesh; years old'), W('쌀', 'rice (uncooked)')] },
    { key: 'sada', kind: 'tense', title: '사다 or 싸다', words: [W('사다', 'to buy'), W('싸다', 'to be cheap')] },
    { key: 'geogi', kind: 'vowel', title: '거기 or 고기', words: [W('거기', 'there'), W('고기', 'meat')] },
    { key: 'seom', kind: 'vowel', title: '섬 or 솜', words: [W('섬', 'an island'), W('솜', 'cotton wool')] },
    { key: 'geul', kind: 'vowel', title: '글 or 굴', words: [W('글', 'writing'), W('굴', 'an oyster')] },
    { key: 'deul', kind: 'vowel', title: '들 or 둘', words: [W('들', 'a field'), W('둘', 'two')] },
    { key: 'ban', kind: 'final', title: '반 or 방', words: [W('반', 'half; a class'), W('방', 'a room')] },
    { key: 'san', kind: 'final', title: '산 or 상', words: [W('산', 'a mountain'), W('상', 'a table; a prize')] },
    { key: 'gang', kind: 'final', title: '강 or 간', words: [W('강', 'a river'), W('간', 'the liver; saltiness')] },
    { key: 'bap', kind: 'final', title: '밥 or 박', words: [W('밥', 'rice, a meal'), W('박', 'a gourd')] },
  ];
  const KINDS = { three: 'plain, puffed or tense', puff: 'plain or puffed', tense: 'plain or tense', vowel: 'eo or o, eu or u', final: 'the last sound' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
