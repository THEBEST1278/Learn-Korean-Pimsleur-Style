# Learn Korean by Ear

*듣고 배우는 한국어*

A free, audio-first course in **Korean** (everyday spoken Korean, in the friendly polite style that ends
in *-요*, the one you use with people you don't know well) for English speakers. It works like Pimsleur
and Anki combined: **you learn by listening and speaking, with no reading required at the start**. Every
phrase comes with a **pronunciation guide in English letters, written the way it is said**: *감사합니다*
is *gam-sa-ham-ni-da*, not *gam-sa-hap-ni-da*. The guide uses Revised Romanization, the system on Korean
road signs, with hyphens between syllables; doubled letters (*kk*, *tt*, *pp*, *ss*, *jj*) are the tense
sounds, and *eo* is the open *o* of *hot*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Hindi by Ear and Learn Turkish by Ear: the same method and engine, adapted
for Korean.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** Hangul, a group of letters at a time, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the Hangul by `app/lang.js`, so there is nothing to keep in
  step by hand. Korean is not said the way it is spelled, and the guide knows the rules: a final
  consonant slides into the next syllable (*한국어* *han-gu-geo*), finals are cut to seven sounds
  (*옷* *ot*), *k*, *t*, *p* turn into *ng*, *n*, *m* before *n* or *m* (*합니다* *ham-ni-da*), *n* and
  *l* meet as *ll* (*신라* *shil-la*), *h* drops or adds a puff of air (*좋아요* *jo-a-yo*, *축하해요*
  *chu-ka-hae-yo*), consonants after *k*, *t*, *p* go tense (*학교* *hak-kkyo*), and *의* is *ui*,
  *i* or *e* depending on where it falls. A short table (`SAID`) holds the words said otherwise.
- **Letters** ([app/letters.js](app/letters.js)): 48 cards in 9 groups: the simple vowels, the
  consonants, the *y* vowels, the puffed consonants, the tense consonants, the other vowels and the
  vowel pairs, and the letters at the bottom of a block. **Read** shows phrases you know by ear in Hangul.
- **Letters › Sound changes**: eight cards that show the rules above with words from the course.
- **Listen › Tricky sounds:** 18 sets a sound apart: plain, puffed or tense (*달* / *탈* / *딸*,
  *자다* / *차다* / *짜다*), *eo* or *o* (*거기* / *고기*), *eu* or *u* (*글* / *굴*), and *n*, *ng* or
  *m* at the end (*반* / *방*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Korean → English) and *How do you say…?* (English → Korean).
- **One style of politeness.** The course teaches the *-요* style (*가요*, *먹어요*), which is right with
  almost anyone. The formal *-ㅂ니다* forms come in set phrases (*감사합니다*, *잘 먹겠습니다*), and the
  casual style is shown in a few notes. Korean doesn't change for a man or a woman, so both voices say
  the same words, apart from the learner's own name: Minjun's or Seoyeon's.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): most of Korean's vocabulary comes from Chinese
  characters, so a piece like *국*, a country, turns up in *한국*, *미국* and *외국인*; *학*, study,
  in *학교* and *학생*.
- **Songs:** a chant for the three kinds of *t* (*달, 탈, 딸*), the first verse of *아리랑*, and the
  children's song *곰 세 마리*.

### The voices

Microsoft's Korean neural voices, InJoon (called Minjun here) and SunHi (Seoyeon), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 31** and **A2, Units 32 to 37**: 547 phrases, 37 conversations, 148 new sentences for
  listening, 3 songs, 48 letter cards, 8 sound-change cards, 18 sound sets, 59 word stories and 9 word
  families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Korean the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          Hangul, for the Letters tab
app/tones.js            the sound-change cards and the sound sets for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/ko.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('want-tea', 'tea, please', '차 주세요.'),
I('my-name', "I'm Minjun", '저는 {민준이에요|서연이에요}.'),   // the male voice's form | the female voice's form
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
