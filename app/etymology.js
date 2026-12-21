// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// About six Korean words in ten came from Chinese, long ago, and each of their syllables still carries
// a meaning of its own, written with a Chinese character (hanja) that Koreans learn at school: 학 is
// learning (學), 교 a school (校), so 학교 is a school and 학생, learning-life, a student. Once you know a
// syllable, you can guess the next word that has it. The everyday words of the home and the body are
// mostly native Korean, and many new words come from English.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Korean, guide, meaning of the piece, with its character]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, with any ending after them.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  '안녕하세요': { en: 'hello', parts: [['안', null, '安, peace'], ['녕', null, '寧, peace, calm'], ['하세요', null, 'do you do (polite)']], note: 'Are you in peace? The same 안녕 says goodbye: 안녕히 가세요, go in peace.' },
  '감사합니다': { en: 'thank you', parts: [['감', null, '感, feeling'], ['사', null, '謝, thanks'], ['합니다', null, 'I do (formal)']], note: 'I do the feeling of thanks. 고마워요, the native Korean thank you, is warmer.' },
  '한국어': { en: 'Korean (the language)', parts: [['한', null, '韓, Korea'], ['국', null, '國, a country'], ['어', null, '語, a language']], note: 'Any country and 어 is its language: 영어, English; 중국어, Chinese; 일본어, Japanese.' },
  '학교': { en: 'a school', parts: [['학', null, '學, learning'], ['교', null, '校, a school']] },
  '학생이에요': { en: "I'm a student", parts: [['학', null, '學, learning'], ['생', null, '生, life, a person'], ['이에요', null, 'I am']], note: 'A student: a learning life. 대학생, a big-learning student, is a university student.' },
  '선생님이에요': { en: "I'm a teacher", parts: [['선', null, '先, before'], ['생', null, '生, born'], ['님', null, 'honoured'], ['이에요', null, 'I am']], note: 'A teacher: one born before you, honoured. Doctors and other experts are called 선생님 too.' },
  '화장실이': { en: 'the toilet', parts: [['화', null, '化, change'], ['장', null, '粧, make-up'], ['실', null, '室, a room'], ['이', null, '(the subject)']], note: 'The room where you change your make-up. 실, a room, is in 욕실, the bath room, and 교실, a classroom.' },
  '지하철': { en: 'the subway', parts: [['지', null, '地, the earth'], ['하', null, '下, below'], ['철', null, '鐵, iron']], note: 'The iron road under the earth. A train is 기차, a steam car.' },
  '지하철역이': { en: 'the subway station', parts: [['지하철', null, 'the subway'], ['역', null, '驛, a station'], ['이', null, '(the subject)']] },
  '약국': { en: 'a pharmacy', parts: [['약', null, '藥, medicine'], ['국', null, '局, an office']], note: 'The medicine office. 우체국, the post office, is the office of post.' },
  '우체국': { en: 'the post office', parts: [['우', null, '郵, the post'], ['체', null, '遞, to pass on'], ['국', null, '局, an office']] },
  '박물관': { en: 'a museum', parts: [['박', null, '博, wide'], ['물', null, '物, things'], ['관', null, '館, a hall']], note: 'A hall of a wide range of things. 도서관, a library, is a hall of pictures and books.' },
  '병원이': { en: 'the hospital', parts: [['병', null, '病, illness'], ['원', null, '院, an institution'], ['이', null, '(the subject)']] },
  '의사가': { en: 'a doctor', parts: [['의', null, '醫, healing'], ['사', null, '師, a master'], ['가', null, '(the subject)']] },
  '회사에': { en: 'to the company, to the office', parts: [['회', null, '會, meeting'], ['사', null, '社, a society'], ['에', null, 'to, at']], note: 'A company: a society that meets. 회의, a meeting, is a meeting to discuss.' },
  '회의가': { en: 'a meeting', parts: [['회', null, '會, meeting'], ['의', null, '議, discussing'], ['가', null, '(the subject)']] },
  '가족': { en: 'a family', parts: [['가', null, '家, a house'], ['족', null, '族, a clan']] },
  '주말에': { en: 'at the weekend', parts: [['주', null, '週, a week'], ['말', null, '末, the end'], ['에', null, 'at']] },
  '매일': { en: 'every day', parts: [['매', null, '每, every'], ['일', null, '日, a day']] },
  '내일': { en: 'tomorrow', parts: [['내', null, '來, coming'], ['일', null, '日, a day']], note: 'The coming day. 오늘, today, and 어제, yesterday, are native Korean.' },
  '생일이': { en: 'a birthday', parts: [['생', null, '生, birth'], ['일', null, '日, a day'], ['이', null, '(the subject)']] },
  '월요일': { en: 'Monday', parts: [['월', null, '月, the moon'], ['요일', null, '曜日, a day of the week']], note: 'The days are named for the moon, fire, water, wood, metal, earth and the sun.' },
  '화요일': { en: 'Tuesday', parts: [['화', null, '火, fire'], ['요일', null, 'a day of the week']] },
  '수요일': { en: 'Wednesday', parts: [['수', null, '水, water'], ['요일', null, 'a day of the week']] },
  '목요일': { en: 'Thursday', parts: [['목', null, '木, wood, a tree'], ['요일', null, 'a day of the week']] },
  '금요일': { en: 'Friday', parts: [['금', null, '金, metal, gold'], ['요일', null, 'a day of the week']] },
  '토요일': { en: 'Saturday', parts: [['토', null, '土, earth'], ['요일', null, 'a day of the week']] },
  '일요일': { en: 'Sunday', parts: [['일', null, '日, the sun'], ['요일', null, 'a day of the week']] },
  '일주일': { en: 'a week', parts: [['일', null, '一, one'], ['주', null, '週, a week'], ['일', null, '日, a day']], note: 'One week of days. 이 주일, two weeks.' },
  '편의점': { en: 'a convenience store', parts: [['편', null, '便, convenient'], ['의', null, '宜, suitable'], ['점', null, '店, a shop']], note: '점, a shop, is in 서점, a bookshop, and 백화점, a department store: a shop of a hundred goods.' },
  '식당': { en: 'a restaurant', parts: [['식', null, '食, eating'], ['당', null, '堂, a hall']] },
  '노래방': { en: 'a karaoke room', parts: [['노래', null, 'a song (native Korean)'], ['방', null, '房, a room']], note: 'Also 찜질방, a steam room and sauna, and PC방, a room of computers to play games.' },
  '미국에서': { en: 'from America', parts: [['미', null, '美, beautiful'], ['국', null, '國, a country'], ['에서', null, 'from']], note: 'The beautiful country. 영국, England, is the brilliant country; 중국, China, the middle country.' },
  '영국에서': { en: 'from England', parts: [['영', null, '英, brilliant, a flower'], ['국', null, '國, a country'], ['에서', null, 'from']] },
  '공항버스': { en: 'the airport bus', parts: [['공', null, '空, the sky'], ['항', null, '港, a port'], ['버스', null, 'a bus (from English)']] },
  '여권': { en: 'a passport', parts: [['여', null, '旅, travel'], ['권', null, '券, a ticket']], note: 'A travel ticket. 여행, travel, has the same 여.' },
  '여행': { en: 'travel, a trip', parts: [['여', null, '旅, travel'], ['행', null, '行, going']] },
  '운동해요': { en: 'I exercise', parts: [['운', null, '運, moving'], ['동', null, '動, motion'], ['해요', null, 'I do']] },
  '등산해요': { en: 'I go hiking', parts: [['등', null, '登, climbing'], ['산', null, '山, a mountain'], ['해요', null, 'I do']] },
  '출근해요': { en: "I'm going to work", parts: [['출', null, '出, going out'], ['근', null, '勤, work'], ['해요', null, 'I do']], note: 'Going out to work. 퇴근, leaving work, is withdrawing from work; 야근, night work.' },
  '퇴근해요': { en: "I'm leaving work", parts: [['퇴', null, '退, withdrawing'], ['근', null, '勤, work'], ['해요', null, 'I do']] },
  '야근해요': { en: "I'm working late", parts: [['야', null, '夜, night'], ['근', null, '勤, work'], ['해요', null, 'I do']] },
  '감기에': { en: 'a cold', parts: [['감', null, '感, feeling, catching'], ['기', null, '氣, the air'], ['에', null, 'to, in']], note: 'Catching something from the air. 감기에 걸렸어요: I got caught in a cold.' },
  '구급차': { en: 'an ambulance', parts: [['구', null, '救, rescue'], ['급', null, '急, urgent'], ['차', null, '車, a car']], note: '차, a car, is in 기차, a train, and 자동차, a self-moving car.' },
  '전화': { en: 'a telephone, a call', parts: [['전', null, '電, electric'], ['화', null, '話, talk']], note: 'Electric talk. 전화번호, a phone number; 전기, electricity.' },
  '전화번호가': { en: 'the phone number', parts: [['전화', null, 'a phone'], ['번호', null, '番號, a number'], ['가', null, '(the subject)']] },
  '시장': { en: 'a market', parts: [['시', null, '市, a market, a city'], ['장', null, '場, a place']] },
  '축하해요': { en: 'congratulations', parts: [['축', null, '祝, blessing'], ['하', null, '賀, congratulating'], ['해요', null, 'I do']] },
  '최고예요': { en: "it's the best", parts: [['최', null, '最, the most'], ['고', null, '高, high'], ['예요', null, 'it is']] },
  '중요해요': { en: "it's important", parts: [['중', null, '重, heavy'], ['요', null, '要, needed'], ['해요', null, 'it is']] },
  '위험해요': { en: "it's dangerous", parts: [['위', null, '危, danger'], ['험', null, '險, steep'], ['해요', null, 'it is']] },
  '도착했어요': { en: "I've arrived", parts: [['도', null, '到, reaching'], ['착', null, '着, arriving'], ['했어요', null, 'I did']] },
  '예약했어요': { en: 'I made a reservation', parts: [['예', null, '豫, beforehand'], ['약', null, '約, a promise'], ['했어요', null, 'I did']], note: 'A promise made beforehand. 약속, a promise, has the same 약.' },
  '약속해요': { en: 'I promise', parts: [['약', null, '約, binding'], ['속', null, '束, tying'], ['해요', null, 'I do']] },
  '김치': { en: 'kimchi', parts: [['침채', null, '沈菜, soaked vegetables']], note: 'An old word for vegetables soaked in brine, which over the centuries wore down to 김치.' },
  '비빔밥': { en: 'bibimbap', parts: [['비빔', null, 'mixing (native Korean, from 비비다, to mix)'], ['밥', null, 'cooked rice, a meal']] },
  '수고하셨습니다': { en: 'thank you for your hard work', parts: [['수', null, '受, receiving'], ['고', null, '苦, hardship'], ['하셨습니다', null, 'you did (honoured, formal)']], note: 'You took on hardship. Said at the end of the day, and to anyone who did a job for you.' },
  '화이팅': { en: 'good luck! you can do it!', parts: [['fighting', 'fighting', 'English']], note: 'From English fighting: a cheer for a team, an exam, a hard day.' },
  '핸드폰을': { en: 'a mobile phone', parts: [['핸드', null, 'hand (English)'], ['폰', null, 'phone (English)'], ['을', null, '(the object)']], note: 'An English word made in Korea: a hand phone.' },
};

// Families of words that share a syllable from Chinese: once you know it, you can guess the word.
window.ROOTS = [
  { root: '국 (國)', en: 'a country', words: [['한국', null, 'Korea'], ['미국', null, 'America: the beautiful country'], ['중국', null, 'China: the middle country'], ['영국', null, 'England'], ['외국', null, 'abroad: an outside country']] },
  { root: '어 (語)', en: 'a language', words: [['한국어', null, 'Korean'], ['영어', null, 'English'], ['중국어', null, 'Chinese'], ['일본어', null, 'Japanese'], ['외국어', null, 'a foreign language']] },
  { root: '학 (學)', en: 'learning', words: [['학교', null, 'a school'], ['학생', null, 'a student'], ['대학교', null, 'a university: the big school'], ['방학', null, 'the school holidays: learning let go']] },
  { root: '일 (日)', en: 'a day; the sun', words: [['매일', null, 'every day'], ['내일', null, 'tomorrow: the coming day'], ['생일', null, 'a birthday'], ['일요일', null, 'Sunday: the sun day']] },
  { root: '실 (室)', en: 'a room', words: [['화장실', null, 'the toilet: the make-up room'], ['욕실', null, 'the bathroom'], ['교실', null, 'a classroom'], ['사무실', null, 'an office: the room of business']] },
  { root: '차 (車)', en: 'a car, a vehicle', words: [['자동차', null, 'a car: self-moving'], ['기차', null, 'a train: a steam car'], ['구급차', null, 'an ambulance'], ['주차장', null, 'a car park']] },
  { root: '근 (勤)', en: 'work', words: [['출근', null, 'going to work'], ['퇴근', null, 'leaving work'], ['야근', null, 'working late: night work']] },
  { root: '점 (店)', en: 'a shop', words: [['편의점', null, 'a convenience store'], ['서점', null, 'a bookshop'], ['백화점', null, 'a department store'], ['본점', null, 'the main branch']] },
  { root: '인 (人)', en: 'a person', words: [['한국인', null, 'a Korean'], ['외국인', null, 'a foreigner'], ['미국인', null, 'an American'], ['인기', null, 'popularity: people’s spirit']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
