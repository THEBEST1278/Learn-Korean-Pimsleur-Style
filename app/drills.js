// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Korean, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['안녕하세요! 저는 지민이에요.', "Hello! I'm Jimin."], ['고마워요. 안녕히 가세요!', 'Thanks. Goodbye!'], ['잘 지냈어요? 나중에 봐요.', 'How have you been? See you later.'], ['안녕히 주무세요, 엄마.', 'Good night, mum.']),
  S('getting-by', ['한국어 몰라요.', "I don't know Korean."], ['죄송합니다, 다시 말해 주세요.', "I'm sorry, please say it again."], ['네, 알겠어요.', 'Yes, I understand.'], ['영어 조금 해요.', 'I speak a little English.']),
  S('numbers', ['스무 살이에요.', "I'm twenty."], ['하나, 둘, 셋, 넷!', 'One, two, three, four!'], ['몇 살이에요? 열 살?', 'How old are you? Ten?'], ['다섯 개요.', 'Five of them.']),
  S('money', ['이거 너무 싸요!', 'This is so cheap!'], ['카드 돼요? 현금 없어요.', "Can I pay by card? I don't have cash."], ['오천 원이에요.', "It's five thousand won."], ['영수증 필요 없어요.', "I don't need a receipt."]),
  S('want-have-can', ['시간 없어요.', "I don't have time."], ['이거 필요 없어요.', "I don't need this."], ['가고 싶어요? 저도 가고 싶어요.', 'Do you want to go? I want to go too.'], ['물 있어요?', 'Is there water?']),
  S('question-words', ['이 사람 누구예요?', 'Who is this person?'], ['언제 가요?', 'When are you going?'], ['화장실 어디예요? 몰라요.', "Where's the toilet? I don't know."], ['왜 안 와요?', "Why aren't you coming?"]),
  S('cafe', ['커피 두 잔 주세요.', 'Two coffees, please.'], ['차 한 잔이랑 물 주세요.', 'A cup of tea and water, please.'], ['전부 만 원이에요.', "It's ten thousand won altogether."], ['따뜻한 커피 주세요.', 'A hot coffee, please.']),
  S('food', ['김치 진짜 맛있어요.', 'The kimchi is really delicious.'], ['저는 고기 안 먹어요.', "I don't eat meat."], ['밥 먹었어요? 배고파요?', 'Have you eaten? Are you hungry?'], ['물 좀 더 주세요.', 'A little more water, please.']),
  S('market', ['더 큰 거 있어요?', 'Is there a bigger one?'], ['이거 안 예뻐요.', "This isn't pretty."], ['사과 두 개 주세요.', 'Two apples, please.'], ['다른 거 입어 봐도 돼요?', 'Can I try on another one?']),
  S('directions', ['은행이 어디예요?', 'Where is the bank?'], ['호텔은 멀어요.', 'The hotel is far.'], ['왼쪽으로 가세요. 그리고 쭉 가세요.', 'Go left. Then go straight on.'], ['편의점은 은행 옆에 있어요.', 'The convenience store is next to the bank.']),
  S('transport', ['이 버스 어디 가요?', 'Where does this bus go?'], ['표 두 장 주세요.', 'Two tickets, please.'], ['택시로 가요.', "Let's go by taxi."], ['다음 정류장에서 내려요.', 'I get off at the next stop.']),
  S('airport', ['제 가방이 없어요.', "My suitcase isn't here."], ['이 주일 있을 거예요.', "I'll stay two weeks."], ['일하러 왔어요?', 'Have you come for work?'], ['여권이 없어요.', "I don't have a passport."]),
  S('hotel', ['사흘이요.', 'For three days.'], ['방이 너무 더워요.', 'The room is too hot.'], ['수건이 없어요.', "There's no towel."], ['열쇠가 안 돼요.', "The key doesn't work."]),
  S('about-you', ['저는 선생님이에요. 그쪽은요?', "I'm a teacher. And you?"], ['아들이 결혼했어요.', 'My son got married.'], ['부산에 살아요.', 'I live in Busan.'], ['어디 살아요? 서울?', 'Where do you live? Seoul?']),
  S('family', ['우리 아빠는 선생님이에요.', 'My dad is a teacher.'], ['딸이 일곱 살이에요.', 'My daughter is seven.'], ['아들 있어요?', 'Do you have a son?'], ['엄마랑 아빠는 집에 있어요.', 'Mum and dad are at home.']),
  S('free-time', ['노래방 좋아해요?', 'Do you like karaoke?'], ['영화 보는 거 좋아해요.', 'I like watching films.'], ['주말에 등산 가요.', "I'm going hiking at the weekend."], ['게임 같이 해요!', "Let's play a game together!"]),
  S('days', ['오늘은 월요일이에요.', "Today's Monday."], ['어제는 일요일이었어요.', 'Yesterday was Sunday.'], ['매일 운동해요.', 'I exercise every day.'], ['내일 화요일이에요?', 'Is tomorrow Tuesday?']),
  S('telling-time', ['다섯 시 반이에요.', "It's half past five."], ['몇 시에 와요?', 'What time are you coming?'], ['아침 일찍 가요.', "I'm going early in the morning."], ['오 분 늦었어요.', "I'm five minutes late."]),
  S('weather', ['오늘 날씨가 더워요.', "It's hot today."], ['내일 눈이 와요?', 'Is it snowing tomorrow?'], ['바람이 불어요. 추워요.', "It's windy. It's cold."], ['겨울이 너무 추워요.', 'The winter is too cold.']),
  S('feelings', ['너무 기뻐요!', "I'm so happy!"], ['피곤해요? 졸려요?', 'Are you tired? Sleepy?'], ['엄마가 보고 싶어요.', 'I miss my mum.'], ['걱정하지 마세요. 괜찮아요.', "Don't worry. I'm fine."]),
  S('health', ['배가 너무 아파요.', 'My stomach really hurts.'], ['병원 어디예요?', 'Where is the hospital?'], ['아이가 열이 나요.', 'The child has a fever.'], ['이 약 좋아요?', 'Is this medicine good?']),
  S('phone', ['전화번호 있어요?', 'Do you have the phone number?'], ['카톡 보내 주세요.', 'Send me a KakaoTalk.'], ['지금 잘 들려요.', 'I can hear you well now.'], ['내일 전화할게요.', "I'll call you tomorrow."]),
  S('city', ['우체국은 은행 옆에 있어요.', 'The post office is next to the bank.'], ['공원에서 만나요.', "Let's meet in the park."], ['식당이 어디 있어요?', 'Where is there a restaurant?'], ['삼 번 출구에서 기다려요.', "I'm waiting at exit three."]),
  S('faith', ['우리 엄마는 기독교인이에요.', 'My mum is a Christian.'], ['매일 기도해요.', 'I pray every day.'], ['성경 있어요?', 'Do you have a Bible?'], ['교회는 은행 옆에 있어요.', 'The church is next to the bank.']),
  S('manners', ['오늘 수고하셨습니다!', 'Thank you for your hard work today!'], ['내일 또 오세요!', 'Come again tomorrow!'], ['네, 먹었어요. 맛있었어요.', 'Yes, I ate. It was delicious.'], ['선생님, 감사합니다!', 'Teacher, thank you!']),
  S('reactions', ['진짜요? 대박!', 'Really? Amazing!'], ['아, 아쉽네요.', "Oh, that's a shame."], ['맞아요, 맞아요.', "That's right, that's right."], ['어떡해요! 비가 와요!', "Oh no! It's raining!"]),
  S('home', ['창문 좀 열어 주세요.', 'Please open the window.'], ['문 좀 닫아 주세요.', 'Please close the door.'], ['열 시에 자요.', 'I go to bed at ten.'], ['집에 아무도 없어요.', "There's nobody at home."]),
  S('problems', ['핸드폰이 고장 났어요.', 'My phone is broken.'], ['가방을 잃어버렸어요.', "I've lost my bag."], ['이거 너무 매워요.', 'This is too spicy.'], ['조심하세요! 위험해요!', "Be careful! It's dangerous!"]),
  S('opinions', ['이거 별로예요.', "This isn't great."], ['저는 그렇게 생각 안 해요.', "I don't think so."], ['좋은 생각 아니에요.', "It's not a good idea."], ['정말 중요해요.', "It's really important."]),
  S('work', ['오늘 야근해요.', "I'm working late today."], ['회의가 몇 시예요?', 'What time is the meeting?'], ['내일 출근 안 해요.', "I'm not going to work tomorrow."], ['일이 다 끝났어요.', 'The work is all finished.']),
  S('describing', ['이 방은 작아요.', 'This room is small.'], ['한국어는 어려워요.', 'Korean is difficult.'], ['그 사람 정말 친절해요.', 'That person is really kind.'], ['빨간 거 귀여워요.', 'The red one is cute.']),
  S('past', ['어제 친구를 만났어요.', 'I met a friend yesterday.'], ['영화 재미있었어요.', 'The film was fun.'], ['아침 안 먹었어요.', "I didn't eat breakfast."], ['지난주에 서울에 갔어요.', 'I went to Seoul last week.']),
  S('future', ['내일 갈 거예요.', "I'm going to go tomorrow."], ['내년에 한국에 갈 거예요.', "I'm going to Korea next year."], ['같이 먹을까요?', 'Shall we eat together?'], ['제가 전화할게요.', "I'll call."]),
  S('doing-now', ['지금 공부하고 있어요.', "I'm studying now."], ['밥 먹고 있어요.', "I'm eating."], ['친구를 기다리고 있어요.', "I'm waiting for a friend."], ['지금 가고 있어요?', 'Are you on your way now?']),
  S('comparing', ['이게 더 커요.', 'This one is bigger.'], ['부산이 서울보다 따뜻해요.', 'Busan is warmer than Seoul.'], ['커피가 제일 좋아요.', 'I like coffee best.'], ['이거랑 이거 똑같아요.', 'This and this are the same.']),
  S('connectors', ['피곤해서 집에 가요.', "I'm tired, so I'm going home."], ['비싸지만 좋아요.', "It's expensive, but it's good."], ['시간 있으면 같이 가요.', "If you have time, let's go together."], ['커피나 차 마실래요?', 'Would you like coffee or tea?']),
  S('story', ['어느 날, 호랑이가 왔어요.', 'One day, a tiger came.'], ['갑자기 비가 왔어요.', 'Suddenly it rained.'], ['결국 집에 갔어요.', 'In the end, I went home.'], ['먼저 밥을 먹었어요.', 'First, I had a meal.']),
];

// The pronunciation guide comes from app/lang.js.
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
