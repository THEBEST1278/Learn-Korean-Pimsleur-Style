# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Korean:** Korean as people in Seoul say it today, in the friendly polite *-요* style
  (*가요*, *먹어요*). Set phrases keep their formal *-ㅂ니다* form (*감사합니다*). Casual speech
  (*반말*) only in notes, and say so.
- **Spelling:** standard Hangul spelling, with spaces as Koreans write them. Write numbers as words.
- **The learner's name:** the only part that changes with the voice. Write the whole word with its ending,
  `{민준이에요|서연이에요}`, so the guide links the sounds right; a line said to the learner by the other
  voice is `{>민준|서연}`.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. A word said
  otherwise than the rules give goes in its `SAID` table (`'경찰서': '경찰써'`).
- **Notes:** a note can have Korean in it, in [square brackets]; the Korean voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
