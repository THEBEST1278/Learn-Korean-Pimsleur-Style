// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Korean, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["영업 중", null, "Open"],
    ["오늘 휴무", null, "Closed today"],
    ["출구", null, "Exit"],
    ["화장실", null, "Toilet"],
    ["약국", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Seoyeon introduces herself", kind: "An introduction", lines: [
    ["안녕하세요! 저는 서연이에요.", null, "Hello! My name is Seoyeon."],
    ["서울에 살아요.", null, "I live in Seoul."],
    ["서른 살이에요. 선생님이에요.", null, "I'm thirty, and I'm a teacher."],
    ["결혼했어요. 아이가 두 명 있어요.", null, "I'm married and I have two children."],
    ["음악을 좋아해요.", null, "I like music."],
  ], questions: [
    ["How old is Seoyeon?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["안녕하세요! 미안해요, 늦었어요.", null, "Hi! Sorry, I'm late."],
    ["비가 많이 와요.", null, "It's raining a lot."],
    ["지금 버스에 있어요.", null, "I'm on the bus."],
    ["십 분 후에 카페에 가요.", null, "I'll be at the café in ten minutes."],
    ["너무 배고파요! 나중에 봐요!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["시장에 가 주세요.", null, "Please go to the market."],
    ["빵하고 우유하고 계란이 필요해요.", null, "We need bread, milk and eggs."],
    ["그리고 토마토 일 킬로요.", null, "And a kilo of tomatoes."],
    ["생선은 사지 마세요. 너무 비싸요.", null, "Don't buy fish: it's too expensive."],
    ["고마워요! 저녁에 봐요.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Busan", kind: "A message", lines: [
    ["안녕하세요! 지금 부산에 있어요.", null, "Hi! I'm in Busan now."],
    ["여기는 처음이에요. 정말 예뻐요.", null, "This is my first time here, and it's very beautiful."],
    ["어제 박물관에 갔어요.", null, "Yesterday I went to the museum."],
    ["음식이 정말 맛있어요. 그리고 싸요.", null, "The food is very good, and it's cheap."],
    ["내일 비가 와요. 그래서 호텔에 있을 거예요.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["보고 싶어요!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["안녕! 오늘은 어때요?", null, "Hello, my dear! How are you today?"],
    ["엄마가 열이 난다고 했어요.", null, "Your mum says you have a fever."],
    ["차 마시고 많이 자요.", null, "Drink tea and sleep a lot."],
    ["내일은 출근하지 마세요.", null, "Don't go to work tomorrow."],
    ["기도할게요.", null, "I'm praying for you."],
    ["빨리 나으세요! 축복합니다!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["어느 날, 지연 씨가 시장에 갔어요.", null, "One day Jiyeon went to the market."],
    ["갑자기 말했어요. \"지갑이 어디 있어요?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["정말 걱정했어요.", null, "She was very worried."],
    ["한 남자가 말했어요. \"이거 지갑이에요?\"", null, "A man said: “Is this your wallet?”"],
    ["\"네! 고마워요!\" 지연 씨가 말했어요.", null, "“Yes! Thank you!” said Jiyeon."],
    ["결국 정말 기뻤어요. \"하나님, 감사합니다!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Jiyeon go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
