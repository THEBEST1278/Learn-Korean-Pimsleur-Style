# Checking the Korean: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Korea actually say it this way?** The course teaches everyday spoken Korean in the
   *-요* style, with the formal *-ㅂ니다* only in set phrases. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*감사합니다* → *gam-sa-ham-ni-da*). It is made by rules
   in [app/lang.js](../app/lang.js) (linking, nasalization, tensing, *ㅎ*, *의*): if a word comes out
   wrong, usually a tensed consonant the rules miss, add it to the `SAID` table there, spelled the way
   it is said (`'경찰서': '경찰써'`).
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The letters** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **The sound changes and sound sets** in [app/tones.js](../app/tones.js).
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js): the Chinese characters behind
  Sino-Korean words. Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `sir`, `auntie` | 사장님! and 이모! to call a shopkeeper or a woman serving: still what people say, and polite enough for a foreigner? |
| `honorific` | 말 편하게 하세요: natural for "please speak casually"? Or 말 놓으세요? |
| `first-meet` | 잘 부탁드립니다: right for a first meeting at work, as the note says? |
| `hang-up` | 네, 들어가세요 to end a phone call: natural? |
| `pour` | 제가 따라 드릴게요: what a younger person says when pouring for an older one? |
| `good-luck` | 화이팅! (spelled 파이팅 in the dictionary): which spelling should the course teach? |
| `depends` | 경우에 따라 달라요: or just 그때그때 달라요 in speech? |
| `discount` | 좀 깎아 주세요: fine at a market, and rude in a shop? |
| `arirang` (song) | The first verse as most people sing it? |
| `bears` (song) | 곰 세 마리: the words as children sing them? |
| `sounds` (song) | 달, 탈, 딸: a chant written for this course. Natural? |
| the guide | ㅅ before *i* or *y* written *sh* (*shi-gan*), tense consonants doubled (*hak-kkyo*), and the particle 의 as *e*: is that how you would teach it? |
| the guide | Tensing that isn't written: any word where the guide says a plain consonant that people say tense (like *문법* *mun-ppeop*)? |
