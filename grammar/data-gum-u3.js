/* GUM Unit 3 · Usage (Lesson 25~36) — 주제: 날씨. 형식은 data-gum.js 맨 위 주석 참고. 교재 문장·문제는 넣지 않음. */
window.GUM.lessons.push(
  /* ───────────────────────── Lesson 25 ───────────────────────── */
  {
    n: 25, unit: 3, on: true, title: "Your and You’re", ko: "소유대명사 your와 축약형 you’re(you are)", emoji: "⛄", topic: "Snow", pages: "71~72",
    big: { en: ["Your and you’re sound the same but mean different things.", "your = belongs to you · you’re = you are"],
           ko: "your는 ‘너의’, you’re는 ‘you are(너는 ~이다)’를 줄인 말이에요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "These two words are **sound twins** 👯 — same sound, different jobs.",
          { table: [["Word", "Means", "Example"], ["**your**", "belongs to you (possessive)", "*Put on **your** mittens.*"], ["**you’re**", "you are (contraction)", "***You’re** going to love the snow!*"]] },
          "The little mark **’** is an **apostrophe**. In a contraction, it takes the place of missing letters: *you **a**re → you’re*." ],
        ko: "모양만 다른 소리 쌍둥이예요. your는 소유(너의), you’re는 you are를 줄인 말이에요. 아포스트로피(’)는 빠진 글자 자리를 표시해요." },
      { h: "🔍 The “you are” test", body: [
          "Read the sentence with **you are**. If it makes sense → **you’re**. If not → **your**.",
          { ex: ["___ cold. → *You are cold.* ✅ → **You’re** cold.", "Wear ___ hat. → *Wear you are hat.* ❌ → **your** hat."] } ] },
    ],
    say: [
      "Your shows that something belongs to you.",
      "You’re is a contraction of you are.",
      "The apostrophe takes the place of the missing letter a.",
      "I checked by saying you are in the sentence.",
    ],
    dir: [
      ["completes each sentence correctly", "makes the sentence right", "문장을 바르게 완성하는"],
      ["remember to capitalize", "don’t forget the capital letter", "대문자로 쓰는 것을 잊지 말기"],
      ["give each apostrophe its own space", "the ’ gets its own box", "아포스트로피도 한 칸 차지"],
      ["takes the place of", "is used instead of", "~을 대신하다"],
    ],
    quiz: [
      { q: "___ my best friend. (Your / You’re)", a: "**You’re** (You are my best friend.)" },
      { q: "Is this ___ sled? (your / you’re)", a: "**your**" },
      { q: "What two words make **you’re**?", a: "**you + are**" },
      { q: "Fix it: *Your going to slip!*", a: "**You’re** going to slip!" },
    ],
    terms: [
      { w: "contraction", say: "컨트랙션", en: "two words made into one, with an apostrophe for missing letters", ko: "축약형", story: "Latin *con* (together) + *trahere* (pull) — words **pulled together**" },
      { w: "apostrophe", say: "어파스트러피", en: "the mark ’ used in contractions and to show owning", ko: "아포스트로피(’)", story: "Greek *apostrophos*, “turning away” — a letter has **turned away**" },
    ],
    words: [
      { w: "crystal", say: "크리스틀", pos: "noun", forms: "plural: crystals", en: "a solid with a regular shape and flat sides, like a snowflake or salt", ko: "결정, 수정",
        story: "Greek *krystallos*, “ice”", ex: ["Every snow crystal has six sides.", "Salt is made of tiny crystals."] },
      { w: "microscope", say: "마이크러스코프", pos: "noun", en: "a tool that makes tiny things look much bigger", ko: "현미경",
        story: "Greek *mikros* (small) + *skopein* (look)", ex: ["We looked at a leaf under a microscope.", "A microscope shows the shape of snowflakes."] },
      { w: "shovel", say: "셔블", pos: "noun / verb", en: "a tool for digging or moving snow and dirt", ko: "삽 / 삽으로 퍼내다",
        ex: ["Dad used a shovel to clear the driveway.", "We shoveled snow all morning."] },
      { w: "forecast", say: "포어캐스트", pos: "noun / verb", en: "a guess about what the weather will be", ko: "(날씨) 예보 / 예보하다",
        story: "*fore* (before) + *cast* (throw) — to throw your guess **ahead**", ex: ["The forecast says it will snow.", "They forecast rain for tomorrow."] },
      { w: "announcer", say: "어나운서", pos: "noun", en: "a person who tells news or information on TV or radio", ko: "아나운서",
        family: "announce → announcement → announcer", ex: ["The weather announcer smiled.", "The announcer called the winner’s name."] },
      { w: "relax", say: "릴랙스", pos: "verb", forms: "relaxes, relaxed", en: "to rest and feel calm", ko: "쉬다, 긴장을 풀다",
        ex: ["We relaxed by the fire.", "Take a deep breath and relax."] },
    ],
    read: {
      title: "No Two Snowflakes Alike?",
      paras: [
        "Snow begins high in a cold cloud. A tiny drop of water freezes onto a speck of dust. Then more water vapor freezes onto it, and it grows into an ice **crystal**.",
        "Almost every snow crystal has **six** sides or six arms. Some look like flat plates. Some look like stars with feathery arms. Others look like long, thin needles. Their shape depends on how cold and wet the air is.",
        "More than 100 years ago, a farmer named **Wilson Bentley** became the first person to photograph a single snowflake through a **microscope**. He took over 5,000 photos — and he never found two that were exactly the same!",
      ],
      ko: "눈은 차가운 구름 속에서 먼지 알갱이에 물이 얼어붙어 얼음 결정이 되며 생겨요. 거의 모든 눈 결정은 여섯 개의 면이나 가지를 갖고, 판 모양·별 모양·바늘 모양 등 기온과 습도에 따라 달라져요. 100여 년 전 농부 윌슨 벤틀리는 처음으로 현미경으로 눈송이를 찍었고, 5,000장이 넘는 사진 중 똑같은 것은 하나도 없었대요.",
      fact: "Wilson Bentley got the nickname **“Snowflake Bentley.”** Some cities in snowy places get more than **2 meters** of snow in a winter!",
      talk: [
        "What would you do on a snow day? Use your and you’re.",
        "Why do you think no two snowflakes are the same?",
        "Draw a six-sided snowflake. What does it look like?",
      ],
    },
    answers: [
      ["Try It!", "밑줄 You’re · 동그라미 your"],
      ["Practice 1~10", "1 You’re · 2 your · 3 your · 4 your · 5 You’re · 6 you’re · 7 You’re · 8 your · 9 your · 10 you’re"],
      ["Apply 11~16", "11 You’re · 12 your · 13 you’re · 14 You’re · 15 you’re · 16 your"],
      ["Reinforce 퍼즐", "가로 2 APOSTROPHE · 3 YOU’RE · 4 CONTRACTION / 세로 1 YOU’RE · 3 YOUR"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "how snowflakes form for kids" },
      { t: "유튜브 검색어", search: "Snowflake Bentley" },
    ],
  },

  /* ───────────────────────── Lesson 26 ───────────────────────── */
  {
    n: 26, unit: 3, on: true, title: "Their, There, They’re", ko: "소유대명사 their · 부사 there · 축약형 they’re", emoji: "🎈", topic: "Weather Balloons", pages: "73~74",
    big: { en: ["their = belonging to them", "there = in that place", "they’re = they are"],
           ko: "their(그들의), there(거기에), they’re(they are) — 소리는 같고 뜻은 달라요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "Three **sound triplets**! Use a memory trick for each:",
          { table: [["Word", "Means", "Memory trick"],
                    ["**their**", "belonging to them", "has **heir** inside — an heir owns things 👑"],
                    ["**there**", "in that place", "has **here** inside — here / there 📍"],
                    ["**they’re**", "they are", "the apostrophe = a missing **a**"]] } ],
        ko: "their 안에는 heir(상속자)가, there 안에는 here(여기)가 숨어 있어요. they’re는 they are를 줄인 말이에요." },
      { h: "🔍 Quick test", body: [
          { list: [
            "Can you say **they are**? → **they’re**",
            "Is it a **place**? → **there** (also: *There is… / There are…*)",
            "Does something **belong** to them? → **their**" ] } ] },
    ],
    say: [
      "Their shows that something belongs to them.",
      "There tells about a place.",
      "They’re is a contraction of they are.",
      "There are many weather balloons in the sky.",
    ],
    dir: [
      ["draw a line from … to …", "connect them with a line", "~에서 ~로 선 긋기"],
      ["the box that shows its meaning", "the box with the right meaning", "뜻이 맞는 상자"],
      ["complete each clue", "fill in each hint sentence", "힌트 문장을 완성하기"],
      ["solve the riddle", "find the answer to the puzzle question", "수수께끼 풀기"],
    ],
    quiz: [
      { q: "___ going to the park. (Their / There / They’re)", a: "**They’re**" },
      { q: "Put the book over ___.", a: "**there**" },
      { q: "The kids lost ___ ball.", a: "**their**" },
      { q: "___ are three balloons in the sky.", a: "**There**" },
    ],
    terms: [
      { w: "homophone", say: "하머폰", en: "words that sound the same but have different spellings and meanings", ko: "동음이의어(소리가 같은 말)", story: "Greek *homos* (same) + *phone* (sound) — like tele**phone**!" },
      { w: "contraction", say: "컨트랙션", en: "two words made into one with an apostrophe", ko: "축약형", story: "*con* (together) + *trahere* (pull)" },
    ],
    words: [
      { w: "meteorologist", say: "미티어랄러지스트", pos: "noun", forms: "plural: meteorologists", en: "a scientist who studies and predicts the weather", ko: "기상학자",
        story: "Greek *meteoron* (thing high in the air) + *-logy* (study)", ex: ["The meteorologist said a storm is coming.", "Meteorologists use computers and satellites."] },
      { w: "predict", say: "프리딕트", pos: "verb", forms: "predicts, predicted", en: "to say what will happen before it happens", ko: "예측하다",
        story: "*pre* (before) + *dicere* (say) — to **say before**", family: "predict → prediction", ex: ["Can you predict the end of the story?", "They predicted sunny skies."] },
      { w: "gather", say: "개더", pos: "verb", forms: "gathers, gathered", en: "to collect or bring together", ko: "모으다",
        ex: ["Squirrels gather nuts in the fall.", "Balloons gather information about the air."] },
      { w: "moisture", say: "모이스처", pos: "noun", en: "a small amount of water in the air or in something", ko: "습기, 수분",
        family: "moist (촉촉한) → moisture", ex: ["There is a lot of moisture in the air today.", "Plants need moisture to grow."] },
      { w: "instrument", say: "인스트러먼트", pos: "noun", forms: "plural: instruments", en: "a tool used to measure or do something; also a music maker", ko: "기구, 측정 장치 / 악기",
        ex: ["A thermometer is an instrument for measuring heat.", "The violin is my favorite instrument."] },
      { w: "burst", say: "버스트", pos: "verb", forms: "bursts, burst", en: "to break open suddenly", ko: "터지다",
        ex: ["The balloon burst with a loud pop.", "Weather balloons burst high in the sky."] },
    ],
    read: {
      title: "Weather Balloons: Up, Up, and Away",
      paras: [
        "Twice every day, at hundreds of places around the world, **meteorologists** let go of big **weather balloons** at the same time. They’re filled with helium or hydrogen, gases lighter than air.",
        "Under each balloon hangs a small box called a **radiosonde**. As it rises, it measures the temperature, the **moisture**, and the air pressure. It also tracks the wind. It sends this information back to the ground by radio.",
        "As the balloon goes higher, the air around it gets thinner, so the balloon swells bigger and bigger — until it **bursts**! Then a little parachute carries the radiosonde gently back down to Earth.",
      ],
      ko: "전 세계 수백 곳에서 하루 두 번 같은 시각에 기상 풍선을 띄워요. 풍선 아래 라디오존데가 온도·습도·기압·바람을 재서 무선으로 보내요. 높이 올라갈수록 공기가 옅어져 풍선이 점점 커지다가 결국 펑 터지고, 작은 낙하산이 장비를 땅으로 내려보내요.",
      fact: "A weather balloon can rise more than **30 kilometers** high and grow as big as a house before it bursts!",
      talk: [
        "Why do you think balloons are sent up at the same time all over the world?",
        "If you found a radiosonde in your yard, what would you do?",
        "Write one sentence each with their, there, and they’re.",
      ],
    },
    answers: [
      ["Try It!", "there → in that place · They’re → they are · their → belonging to them"],
      ["Practice 1~7", "1 their · 2 their · 3 there · 4 They’re · 5 their · 6 there · 7 They’re"],
      ["Apply 8~14", "8 their · 9 They’re · 10 Their · 11 there · 12 There · 13 their · 14 They’re"],
      ["Reinforce", "15 Their · 16 They’re · 17 Their · 18 their · 19 They’re · 20 there — 정답: They’re CLOUDS"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "weather balloon launch for kids" },
      { t: "유튜브 검색어", search: "weather balloon burst camera" },
    ],
  },

  /* ───────────────────────── Lesson 27 ───────────────────────── */
  {
    n: 27, unit: 3, on: true, title: "Its and It’s", ko: "소유대명사 its와 축약형 it’s(it is)", emoji: "🌀", topic: "Hurricanes", pages: "75~76",
    big: { en: ["its = belonging to it (no apostrophe!)", "it’s = it is"],
           ko: "its는 ‘그것의’, it’s는 ‘it is’를 줄인 말이에요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "This pair tricks even grown-ups! Remember: **his, her, its** — possessive pronouns **never** have an apostrophe.",
          { table: [["Word", "Means", "Example"], ["**its**", "belonging to it", "*The storm lost **its** power.*"], ["**it’s**", "it is", "***It’s** windy today.*"]] } ],
        ko: "his, her처럼 its에도 아포스트로피가 없어요. 아포스트로피가 있는 it’s는 무조건 it is예요." },
      { h: "🔍 The “it is” test", body: [
          { ex: ["___ raining. → *It is raining.* ✅ → **It’s**", "The hurricane and ___ eye → *it is eye* ❌ → **its**"] } ] },
      { h: "⚠️ Watch out!", body: [
          "A spell checker can’t catch this mistake, because both words are real words. Check it **yourself**!" ],
        ko: "맞춤법 검사기는 이 실수를 못 잡아요. 직접 확인해야 해요." },
    ],
    say: [
      "Its means belonging to it. It has no apostrophe.",
      "It’s is short for it is.",
      "I said it is in the sentence, and it made sense.",
      "The hurricane moved, and its eye was calm.",
    ],
    dir: [
      ["the boldfaced word that means …", "the dark word that has this meaning", "~라는 뜻의 굵은 글씨 단어"],
      ["write a description", "write about what something is like", "묘사하는 글을 쓰기"],
      ["spell checker", "a computer tool that finds spelling mistakes", "맞춤법 검사기"],
      ["community", "the place where you live and the people there", "지역 사회, 동네"],
    ],
    quiz: [
      { q: "___ a beautiful day! (Its / It’s)", a: "**It’s**" },
      { q: "The bird hurt ___ wing.", a: "**its**" },
      { q: "Fix it: *The dog wagged it’s tail.*", a: "The dog wagged **its** tail." },
      { q: "What two words make **it’s**?", a: "**it + is**" },
    ],
    terms: [
      { w: "possessive pronoun", say: "퍼제시브 프로나운", en: "a pronoun that shows owning (my, your, his, her, its, our, their)", ko: "소유대명사", story: "Latin *possidere*, “to own”" },
      { w: "contraction", say: "컨트랙션", en: "two words made into one with an apostrophe", ko: "축약형", story: "*con* (together) + *trahere* (pull)" },
    ],
    words: [
      { w: "hurricane", say: "허리케인", pos: "noun", forms: "plural: hurricanes", en: "a huge storm with very strong winds that forms over a warm ocean", ko: "허리케인(큰 열대 폭풍)",
        story: "from a Carib/Taíno word, *hurakán*, a storm god", ex: ["The hurricane knocked down many trees.", "Hurricanes form over warm seas."] },
      { w: "typhoon", say: "타이푼", pos: "noun", forms: "plural: typhoons", en: "the name for a hurricane in the western Pacific Ocean", ko: "태풍",
        ex: ["A typhoon hit Korea last summer.", "Typhoons bring heavy rain."] },
      { w: "damage", say: "대미지", pos: "noun / verb", en: "harm that breaks or hurts something", ko: "피해, 손상 / 손상시키다",
        ex: ["The storm caused a lot of damage.", "Don’t damage the books."] },
      { w: "shelter", say: "쉘터", pos: "noun", en: "a safe place that protects you", ko: "대피소, 피난처",
        goes: "take shelter (대피하다)", ex: ["We took shelter in the school.", "The bus stop has a shelter."] },
      { w: "surge", say: "서지", pos: "noun", en: "a sudden, strong rush of something, like water", ko: "급증, 큰 물결",
        goes: "storm surge (폭풍 해일)", ex: ["The storm surge flooded the streets.", "There was a surge of people at the door."] },
      { w: "destruction", say: "디스트럭션", pos: "noun", en: "the act of destroying; great damage", ko: "파괴",
        family: "destroy → destruction", ex: ["The flood left destruction everywhere.", "War causes destruction."] },
    ],
    read: {
      title: "Hurricanes: Giant Spinning Storms",
      paras: [
        "A **hurricane** is a giant storm that forms over warm ocean water. Warm, wet air rises, and the storm starts to spin. It’s so big that it can cover a whole country, and its winds can blow faster than 250 kilometers per hour!",
        "In the middle of a hurricane is the **eye**. Strangely, it’s calm there, and sometimes you can even see blue sky. All around the eye is a wall of clouds where the strongest winds and heaviest rain are.",
        "The same kind of storm has different names in different places. Near America, it’s a **hurricane**. In the Indian Ocean, it’s a **cyclone**. Near Korea and Japan, it’s a **typhoon** (태풍)! Forecasters watch these storms closely so people have time to find **shelter**.",
      ],
      ko: "허리케인은 따뜻한 바다 위에서 생기는 거대한 회오리 폭풍이에요. 가운데 ‘눈’은 신기하게도 고요하고, 그 둘레 구름 벽에서 바람과 비가 가장 세요. 같은 폭풍을 미국 근처에서는 허리케인, 인도양에서는 사이클론, 한국·일본 근처에서는 태풍이라고 불러요.",
      fact: "Hurricanes and typhoons get **people’s names** from lists made ahead of time. A very destructive storm’s name is retired and never used again.",
      talk: [
        "Why do you think the eye of a hurricane is calm?",
        "What should a family do to get ready for a typhoon?",
        "Describe today’s weather like a weather announcer. Use its and it’s.",
      ],
    },
    answers: [
      ["Try It!", "동그라미 it’s (it is) · 밑줄 Its (belonging to it)"],
      ["Practice 1~9", "1 It’s · 2 its · 3 It’s · 4 It’s · 5 its · 6 It’s · 7 its · 8 it’s · 9 its"],
      ["Apply 10~16", "10 It’s · 11 it’s · 12 its · 13 Its · 14 it’s · 15 it’s · 16 It’s"],
      ["Reinforce", "자유 답안 — its / it’s를 바르게 썼는지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "how do hurricanes form for kids" },
      { t: "유튜브 검색어", search: "태풍은 어떻게 생길까 어린이" },
    ],
  },

  /* ───────────────────────── Lesson 28 ───────────────────────── */
  {
    n: 28, unit: 3, on: true, title: "Forms of Be", ko: "be동사의 형태 변화", emoji: "🌍", topic: "Earth’s Atmosphere", pages: "77~78",
    big: { en: ["Be changes its form to match the subject: am, is, are, was, were.", "Use has or have with been."],
           ko: "be동사는 주어에 맞춰 am, is, are, was, were로 바뀌고, been 앞에는 has나 have를 써요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "**Be** is a linking verb, and it’s a shape-shifter! The subject and verb must **agree** (match).",
          { table: [["Subject", "Now (present)", "Before (past)"],
                    ["I", "am", "was"], ["he, she, it, one thing", "is", "was"], ["we, you, they, many things", "are", "were"]] },
          "With **been**, use a helper: *She **has been** busy. They **have been** busy.*" ],
        ko: "I는 am/was, 하나는 is/was, 여럿은 are/were. been은 꼭 has나 have와 함께 써요." },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "*Four layers **are**…* (four = plural) but *The lowest layer **is**…* (one = singular).",
            "**You** always uses *are / were*, even for one person: *You **were** right!*" ] } ],
        ko: "주어가 하나인지 여럿인지 꼭 확인! you는 한 명이어도 are/were를 써요." },
    ],
    say: [
      "The subject is singular, so I use is.",
      "The subject is plural, so I use were.",
      "The subject and the verb must agree.",
      "I use has or have with been.",
    ],
    dir: [
      ["is the subject singular or plural?", "is it one, or more than one?", "주어가 단수야, 복수야?"],
      ["which verb is used", "what verb is in the sentence", "어떤 동사가 쓰였는지"],
      ["a form of the verb be", "am, is, are, was, were, been…", "be동사의 한 형태"],
      ["find out more about", "learn more about", "~에 대해 더 알아보기"],
    ],
    quiz: [
      { q: "The clouds ___ dark. (is / are)", a: "**are**" },
      { q: "Yesterday I ___ sick. (was / were)", a: "**was**" },
      { q: "They ___ been busy. (has / have)", a: "**have**" },
      { q: "You ___ the winner! (was / were)", a: "**were**" },
    ],
    terms: [
      { w: "agree", say: "어그리", en: "(in grammar) to match in number: one with one, many with many", ko: "(수가) 일치하다", story: "French *à gré*, “to one’s liking”" },
      { w: "present / past tense", say: "프레즌트 / 패스트 텐스", en: "verb forms for now / for before", ko: "현재 시제 / 과거 시제", story: "*tense* from Latin *tempus*, “time”" },
    ],
    words: [
      { w: "atmosphere", say: "앳머스피어", pos: "noun", en: "the layer of air all around Earth", ko: "대기",
        story: "Greek *atmos* (steam, air) + *sphaira* (ball) — a **ball of air**", ex: ["Earth’s atmosphere protects us.", "The atmosphere has four main layers."] },
      { w: "layer", say: "레이어", pos: "noun", forms: "plural: layers", en: "one level of something lying on top of another", ko: "층",
        ex: ["A cake can have three layers.", "Wear layers when it’s cold."] },
      { w: "thermometer", say: "써마미터", pos: "noun", en: "a tool that measures how hot or cold something is", ko: "온도계",
        story: "Greek *thermos* (hot) + *metron* (measure)", ex: ["The thermometer shows 30 degrees.", "Galileo made an early thermometer."] },
      { w: "ancient", say: "에인션트", pos: "adjective", en: "very, very old; from long ago", ko: "고대의, 아주 오래된",
        ex: ["The ancient Egyptians built pyramids.", "This is an ancient tree."] },
      { w: "element", say: "엘러먼트", pos: "noun", forms: "plural: elements", en: "one important part of something", ko: "요소",
        ex: ["Wind is an element of weather.", "Teamwork is a key element of soccer."] },
      { w: "radar", say: "레이다", pos: "noun", en: "a machine that uses radio waves to find where things are", ko: "레이더",
        story: "first letters of **RA**dio **D**etection **A**nd **R**anging — and it reads the same backward!", ex: ["Radar shows where the rain is.", "Airports use radar to track planes."] },
    ],
    read: {
      title: "Earth’s Blanket of Air",
      paras: [
        "Earth is wrapped in a blanket of air called the **atmosphere**. It gives us oxygen to breathe and keeps us from getting too hot or too cold. It is made of four main **layers**.",
        "We live in the lowest layer, the **troposphere**. Almost all weather — clouds, rain, snow, and wind — happens here. Above it is the **stratosphere**, where the ozone layer blocks harmful sunlight. Next is the **mesosphere**, where most shooting stars burn up.",
        "The top layer is the **thermosphere**. The International Space Station circles Earth there! Long ago, people thought gods made the weather. Today, scientists know that sun, air, water, and wind work together to make it.",
      ],
      ko: "지구는 ‘대기’라는 공기 이불에 싸여 있어요. 우리가 사는 가장 아래층 대류권에서 거의 모든 날씨가 생기고, 성층권의 오존층은 해로운 햇빛을 막아 줘요. 중간권에서는 별똥별이 타서 사라지고, 맨 위 열권에서는 국제우주정거장이 지구를 돌아요.",
      fact: "If Earth were the size of an apple, the atmosphere would be **thinner than the apple’s skin**!",
      talk: [
        "Which layer would you most like to visit? Why?",
        "Write two sentences about the layers using is and are.",
        "Why is the atmosphere important for living things?",
      ],
    },
    answers: [
      ["Try It!", "첫 문장 주어 singular, 동사 was / 둘째 문장 주어 plural, 동사 were"],
      ["Practice 1~9", "1 is · 2 is · 3 are · 4 is · 5 are · 6 have · 7 was · 8 was · 9 have"],
      ["Apply 10~15", "10 were · 11 was · 12 are · 13 is · 14 been · 15 are"],
      ["Reinforce", "자유 답안 — 대기층에 대한 문장마다 be동사가 주어와 맞는지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "layers of the atmosphere for kids" },
      { t: "유튜브 검색어", search: "대기권 층 어린이" },
    ],
  },

  /* ───────────────────────── Lesson 29 ───────────────────────── */
  {
    n: 29, unit: 3, on: true, title: "Good and Well", ko: "형용사 good과 부사 well", emoji: "🌵", topic: "Death Valley", pages: "79~80",
    big: { en: ["Good is an adjective. It describes a noun.", "Well is an adverb. It describes a verb."],
           ko: "good은 명사를 꾸미는 형용사, well은 동사를 꾸미는 부사예요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          { ex: ["a **good** song → *good* describes the noun **song**", "I can swim **well** → *well* describes the verb **swim**"] },
          "Ask: **What is it describing?** A thing → *good*. An action → *well*." ],
        ko: "무엇을 꾸미는지 물어보세요. 물건(명사)이면 good, 동작(동사)이면 well." },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "After linking verbs (*is, was, seems*), use **good**: *The soup **was good**.* (soup = good)",
            "People often say “I did good,” but the correct way is ***I did well.***",
            "Special case: *I feel **well*** can mean “I’m not sick.”" ] } ],
        ko: "is, was 같은 연결동사 뒤에는 good(날씨 = 좋음). ‘I did good’이 아니라 ‘I did well’이 맞아요." },
    ],
    say: [
      "Good describes the noun plan.",
      "Well describes the verb sleep.",
      "I slept well, and I had a good dream.",
      "We say the soup was good, because was is a linking verb.",
    ],
    dir: [
      ["decide whether", "choose if it is this or that", "~인지 정하기"],
      ["safety tips", "helpful ideas that keep you safe", "안전 수칙"],
      ["rewrite each sentence to include", "write it again and add the word", "그 말을 넣어 다시 쓰기"],
      ["hot climate", "a place where the weather is usually hot", "더운 기후"],
    ],
    quiz: [
      { q: "She sings ___. (good / well)", a: "**well** (describes sings)" },
      { q: "That was a ___ book. (good / well)", a: "**good** (describes book)" },
      { q: "Fix it: *Our team played good.*", a: "Our team played **well**." },
      { q: "The soup tastes ___.", a: "**good** (tastes is a linking verb here)" },
    ],
    terms: [
      { w: "adjective", say: "애직티브", en: "a word that describes a noun", ko: "형용사", story: "Latin *ad* + *iacere* — thrown onto a noun" },
      { w: "adverb", say: "애드버브", en: "a word that describes a verb", ko: "부사", story: "*ad* (to) + verb" },
    ],
    words: [
      { w: "desert", say: "데저트", pos: "noun", forms: "plural: deserts", en: "a very dry place with little rain", ko: "사막",
        watch: "**desert** (사막) vs **dessert** (디저트) — dessert has two s’s, like “**s**trawberry **s**hortcake”!", ex: ["Cactuses grow in the desert.", "It rarely rains in the desert."] },
      { w: "temperature", say: "템퍼러처", pos: "noun", en: "how hot or cold something is", ko: "온도, 기온",
        ex: ["The temperature dropped at night.", "The nurse took my temperature."] },
      { w: "altitude", say: "앨터튜드", pos: "noun", en: "how high something is above the sea", ko: "고도, 해발",
        story: "Latin *altus*, “high”", ex: ["Planes fly at a high altitude.", "The air is thin at high altitude."] },
      { w: "canteen", say: "캔틴", pos: "noun", en: "a small bottle for carrying water on a hike", ko: "수통, 물통",
        ex: ["Fill your canteen before the hike.", "He drank from his canteen."] },
      { w: "compass", say: "컴퍼스", pos: "noun", en: "a tool with a needle that always points north", ko: "나침반",
        ex: ["We used a compass to find our way.", "The compass needle pointed north."] },
      { w: "campsite", say: "캠프사이트", pos: "noun", en: "a place where people put up tents and camp", ko: "야영지",
        family: "camp + site", ex: ["We cleaned our campsite before we left.", "The campsite was near a lake."] },
    ],
    read: {
      title: "Death Valley: The Hottest Place in America",
      paras: [
        "**Death Valley** in California is one of the hottest and driest places on Earth. In 1913, the air there reached **56.7°C** — the hottest air temperature ever recorded on our planet!",
        "Part of the valley, called **Badwater Basin**, is about 86 meters **below** sea level. It’s the lowest place in North America. Yet less than 150 kilometers away is **Mount Whitney**, one of the highest mountains in the United States.",
        "If you visit, plan well! Go in spring or winter, not summer. Wear a good hat, drink lots of water, and never hike in the afternoon heat. Even in this harsh **desert**, coyotes, lizards, and colorful wildflowers find ways to survive.",
      ],
      ko: "캘리포니아 데스밸리는 지구에서 가장 덥고 건조한 곳 중 하나로, 1913년 56.7°C라는 세계 최고 기온이 기록됐어요. 배드워터 분지는 해수면보다 약 86m 낮은 북미에서 가장 낮은 곳인데, 가까이에 미국에서 아주 높은 휘트니산이 있어요. 갈 때는 봄이나 겨울에, 모자를 쓰고 물을 많이 마셔야 해요.",
      fact: "In Death Valley, some rocks seem to **slide across the ground** by themselves, leaving long tracks! Scientists found that thin ice and wind push them.",
      talk: [
        "What would you pack for a trip to Death Valley? Use good or well.",
        "Why is it dangerous to hike in the afternoon in the desert?",
        "How do you think animals stay cool in the desert?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 good (hat 꾸밈) · 밑줄 well (see 꾸밈)"],
      ["Practice 1~9", "1 well · 2 well · 3 good · 4 good · 5 good · 6 good · 7 well · 8 good · 9 well"],
      ["Apply 10~16 (예시)", "예 — 10 good · 11 well · 12 good · 13 good · 14 well · 15 well · 16 well"],
      ["Reinforce", "자유 답안 — 세 문장에 good / well을 바르게 썼는지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "Death Valley for kids" },
      { t: "유튜브 검색어", search: "Death Valley sailing stones" },
    ],
  },

  /* ───────────────────────── Lesson 30 ───────────────────────── */
  {
    n: 30, unit: 3, on: true, title: "Doesn’t and Don’t", ko: "부정 축약형 doesn’t와 don’t", emoji: "🌈", topic: "Rainbows", pages: "81~82",
    big: { en: ["doesn’t = does not → with one thing, and with he, she, it", "don’t = do not → with more than one, and with I, you, we, they"],
           ko: "하나·he·she·it에는 doesn’t, 여럿·I·you·we·they에는 don’t를 써요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          { table: [["Use doesn’t", "Use don’t"],
                    ["he, she, it", "I, you, we, they"],
                    ["one thing: *A rainbow **doesn’t**…*", "many things: *Rainbows **don’t**…*"]] },
          "Trick: **he / she / it** take the **-s** form (*does*n’t), just like *he **runs**, she **plays***." ],
        ko: "he, she, it에는 동사에 -s가 붙죠(he runs). 그래서 does(n’t)를 써요." },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "**I** is special: *I **don’t** know.* (not ~~I doesn’t~~)",
            "A very common mistake: ~~*He don’t like it.*~~ → *He **doesn’t** like it.*" ] } ],
        ko: "I에는 don’t! He don’t는 틀린 말이에요." },
    ],
    say: [
      "A rainbow is singular, so I use doesn’t.",
      "Rainbows is plural, so I use don’t.",
      "I use don’t with I, you, we, and they.",
      "Doesn’t is a contraction of does not.",
    ],
    dir: [
      ["circle the subject", "circle who or what the sentence is about", "주어에 동그라미"],
      ["that belongs in each sentence", "that fits the sentence", "문장에 들어가야 할"],
      ["describing your rainbow", "telling what your rainbow looks like", "내 무지개를 묘사하는"],
      ["draw and color", "make a picture and color it", "그리고 색칠하기"],
    ],
    quiz: [
      { q: "My cat ___ like baths. (don’t / doesn’t)", a: "**doesn’t**" },
      { q: "We ___ have school today.", a: "**don’t**" },
      { q: "I ___ see the rainbow.", a: "**don’t**" },
      { q: "Fix it: *She don’t know the answer.*", a: "She **doesn’t** know the answer." },
    ],
    terms: [
      { w: "subject", say: "서브젝트", en: "who or what the sentence is about", ko: "주어", story: "Latin *sub* (under) + *iacere* (throw)" },
      { w: "singular / plural", say: "싱귤러 / 플루럴", en: "one / more than one", ko: "단수 / 복수", story: "*singulus* (one) / *plus* (more)" },
    ],
    words: [
      { w: "rainbow", say: "레인보우", pos: "noun", forms: "plural: rainbows", en: "an arc of colors in the sky when sun shines through rain", ko: "무지개",
        family: "rain + bow (활)", ex: ["We saw a rainbow after the storm.", "A rainbow has many colors."] },
      { w: "raindrop", say: "레인드랍", pos: "noun", forms: "plural: raindrops", en: "one drop of rain", ko: "빗방울",
        ex: ["Raindrops tapped on the window.", "Sunlight bends inside raindrops."] },
      { w: "faint", say: "페인트", pos: "adjective", en: "not bright or strong; hard to see or hear", ko: "희미한",
        ex: ["I heard a faint sound.", "The second rainbow was faint."] },
      { w: "occur", say: "어커", pos: "verb", forms: "occurs, occurred", en: "to happen", ko: "일어나다, 생기다",
        ex: ["Earthquakes occur in some places.", "Double rainbows don’t occur often."] },
      { w: "blend", say: "블렌드", pos: "verb", forms: "blends, blended", en: "to mix together so you can’t see the edges", ko: "섞이다",
        ex: ["Blend the paint colors.", "The colors of a rainbow blend together."] },
      { w: "bend", say: "벤드", pos: "verb", forms: "bends, bent", en: "to change direction; to make curved", ko: "구부러지다, 꺾이다",
        ex: ["Light bends when it goes into water.", "Can you bend this wire?"] },
    ],
    read: {
      title: "How a Rainbow Is Made",
      paras: [
        "Sunlight looks white, but it is really made of many colors mixed together. When sunlight shines into a **raindrop**, the light **bends**, bounces off the back of the drop, and comes out again. Each color bends a different amount, so the colors spread apart!",
        "That’s why you see a **rainbow** when the sun is behind you and rain is in front of you. The colors are always in the same order: red, orange, yellow, green, blue, and violet. Some people add indigo and remember them as **ROY G. BIV**.",
        "Sometimes you see a **double rainbow**. The second one is **fainter**, and its colors are in the **opposite** order! A rainbow doesn’t really end anywhere — it’s actually a full circle, but the ground hides the bottom half.",
      ],
      ko: "햇빛은 여러 색이 섞인 빛이에요. 빗방울 속에서 빛이 꺾이고 반사되며 색마다 다르게 꺾여 펼쳐지는 것이 무지개예요. 그래서 해를 등지고 비 오는 쪽을 볼 때 보여요. 쌍무지개의 바깥 무지개는 더 흐리고 색 순서가 반대예요. 무지개는 사실 동그란 원인데 땅에 가려 반만 보여요.",
      fact: "From an airplane, people can sometimes see a rainbow as a **complete circle**!",
      talk: [
        "Where should you stand to see a rainbow?",
        "Describe a rainbow using doesn’t and don’t.",
        "Can you make a rainbow with a garden hose? How?",
      ],
    },
    answers: [
      ["Try It!", "단수 주어 → doesn’t (Rain) · 복수 주어 → don’t (Thunder and lightning)"],
      ["Practice 1~9", "1 doesn’t · 2 don’t · 3 don’t · 4 don’t · 5 don’t · 6 don’t · 7 doesn’t · 8 doesn’t · 9 don’t"],
      ["Apply 10~18 (주어 / 답)", "10 I – don’t · 11 Bill – doesn’t · 12 We – don’t · 13 I – don’t · 14 it – doesn’t · 15 I – don’t · 16 Naomi – doesn’t · 17 A rainbow – doesn’t · 18 you – Don’t"],
      ["Reinforce", "자유 답안 — doesn’t / don’t가 주어와 맞는지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "how is a rainbow made for kids" },
      { t: "유튜브 검색어", search: "full circle rainbow from airplane" },
    ],
  },

  /* ───────────────────────── Lesson 31 ───────────────────────── */
  {
    n: 31, unit: 3, on: true, title: "Articles", ko: "관사(a, an, the)", emoji: "🧊", topic: "Hail", pages: "83~84",
    big: { en: ["A, an, and the are special adjectives called articles.", "Use a before a consonant sound, an before a vowel sound, and the for a specific thing."],
           ko: "a는 자음 소리 앞, an은 모음 소리 앞, the는 ‘바로 그것’을 말할 때 써요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          { table: [["Article", "When", "Example"],
                    ["**a**", "any one thing; next word starts with a **consonant sound**", "*a hailstone, a cloud*"],
                    ["**an**", "any one thing; next word starts with a **vowel sound** (a, e, i, o, u)", "*an apple, an umbrella*"],
                    ["**the**", "a **specific** thing (we know which one)", "*the largest hailstone*"]] },
          "Say it out loud — *an* makes it easier: *an egg* sounds smooth, *a egg* sounds bumpy." ],
        ko: "다음 단어의 ‘첫 소리’를 들어 보세요. 모음 소리면 an, 자음 소리면 a. 정해진 바로 그것이면 the." },
      { h: "⚠️ Watch out!", body: [
          "It’s about the **sound**, not the letter!",
          { ex: ["**an** hour (h is silent → sounds like “our”)", "**a** uniform (u sounds like “you”)"] } ],
        ko: "글자가 아니라 소리가 기준이에요. hour는 h가 소리 나지 않아 an hour!" },
    ],
    say: [
      "I use an because umbrella begins with a vowel sound.",
      "I use a because cloud begins with a consonant sound.",
      "I use the because I mean one specific thing.",
      "A, an, and the are articles.",
    ],
    dir: [
      ["the word beginning with a consonant sound", "the word whose first sound is not a, e, i, o, u", "자음 소리로 시작하는 단어"],
      ["pretend you are …", "imagine you are …", "~라고 상상해 보세요"],
      ["covering a storm", "reporting news about a storm", "폭풍 소식을 취재하는"],
      ["make sure to use … correctly", "be careful to use it the right way", "꼭 바르게 쓰기"],
    ],
    quiz: [
      { q: "___ elephant (a / an)", a: "**an**" },
      { q: "___ hour (a / an)", a: "**an** — the h is silent" },
      { q: "___ unicorn (a / an)", a: "**a** — sounds like “you”" },
      { q: "Look at ___ moon tonight! (a / the)", a: "**the** — there is only one" },
    ],
    terms: [
      { w: "article", say: "아티클", en: "a, an, or the — little words before nouns", ko: "관사", story: "Latin *articulus*, “small joint” — a tiny connecting word" },
      { w: "vowel / consonant", say: "바우얼 / 칸서넌트", en: "a, e, i, o, u / all the other letters", ko: "모음 / 자음", story: "*vocalis* (voice) / *con* + *sonare* (sound together)" },
    ],
    words: [
      { w: "hail", say: "헤일", pos: "noun", en: "balls of ice that fall from the sky", ko: "우박",
        family: "hail → hailstone → hailstorm", ex: ["Hail bounced off the car.", "The hail was as big as golf balls."] },
      { w: "updraft", say: "업드래프트", pos: "noun", en: "a strong current of air moving upward", ko: "상승 기류",
        family: "up + draft (바람)", ex: ["Updrafts carry hailstones higher.", "Birds ride on updrafts."] },
      { w: "swirl", say: "스월", pos: "verb", forms: "swirls, swirled", en: "to move around and around in circles", ko: "소용돌이치다",
        ex: ["The leaves swirled in the wind.", "Stir the paint and watch it swirl."] },
      { w: "dent", say: "덴트", pos: "noun / verb", en: "a small hollow made by hitting something", ko: "움푹 들어간 곳 / 움푹 들어가게 하다",
        ex: ["The ball made a dent in the car.", "Big hail can dent a roof."] },
      { w: "crop", say: "크랍", pos: "noun", forms: "plural: crops", en: "plants that farmers grow, like rice or corn", ko: "농작물",
        ex: ["The hail damaged the crops.", "Rice is an important crop in Korea."] },
      { w: "record", say: "레커드 / 리코드", pos: "noun / verb", en: "the best or most ever / to write down or save", ko: "기록 / 기록하다",
        watch: "**RE**cord (noun) vs re**CORD** (verb) — the stress moves!", ex: ["She broke the world record.", "Scientists record the size of each hailstone."] },
    ],
    read: {
      title: "Hail: Ice Balls from the Sky",
      paras: [
        "**Hail** falls from tall thunderstorm clouds, even in summer! It starts as a tiny drop of water. Strong winds called **updrafts** carry the drop high up, where it’s freezing, and it turns to ice.",
        "The ice ball falls, picks up more water, and then gets pushed back up again. Each trip adds a new layer of ice, like the layers of an onion. If you cut a hailstone in half, you can see the rings!",
        "When the hailstone gets too heavy for the wind to hold, it falls to the ground. Most hail is smaller than a pea, but some can be as big as an apple. The largest hailstone ever found in the United States fell in South Dakota in 2010. It was about **20 centimeters** across!",
      ],
      ko: "우박은 키 큰 뇌우 구름에서 떨어지는 얼음 알갱이로, 여름에도 내려요. 강한 상승 기류가 물방울을 높이 올려 얼리고, 오르내릴 때마다 얼음층이 양파처럼 쌓여요. 바람이 버틸 수 없을 만큼 무거워지면 떨어지는데, 2010년 미국 사우스다코타에서 지름 약 20cm짜리 우박이 발견됐어요.",
      fact: "Hailstones can fall at more than **100 kilometers per hour** — that’s why hail can break windows and dent cars!",
      talk: [
        "Why can hail fall even on a hot summer day?",
        "Write a news report about a hailstorm. Use a, an, and the.",
        "What should you do if it starts to hail?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 a (hailstorm 앞)"],
      ["Practice 1~10", "1 a · 2 an · 3 A · 4 a · 5 an · 6 The · 7 the · 8 a · 9 an · 10 an"],
      ["Apply 11~16", "11 a · 12 a · 13 An · 14 a · 15 a · 16 an"],
      ["Reinforce", "자유 답안 — a / an / the를 바르게 썼는지 확인 (an hour, an umbrella, a pound 등)"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "how does hail form for kids" },
      { t: "유튜브 검색어", search: "우박은 어떻게 생길까" },
    ],
  },

  /* ───────────────────────── Lesson 32 ───────────────────────── */
  {
    n: 32, unit: 3, on: true, title: "Two, Too, To", ko: "동음이의어 two · too · to", emoji: "🌪️", topic: "Tornadoes", pages: "85~86",
    big: { en: ["two = the number 2", "too = also, or more than enough", "to = toward (and before a verb: to go)"],
           ko: "two는 숫자 2, too는 ‘~도, 너무’, to는 ‘~로, ~하기 위해’예요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          { table: [["Word", "Means", "Memory trick", "Example"],
                    ["**two**", "2", "**tw** like **tw**ins, **tw**elve", "*two tornadoes*"],
                    ["**too**", "also / very much", "an **extra o** = extra, more!", "*I’m scared, **too**. It’s **too** windy.*"],
                    ["**to**", "toward; to + verb", "the short, everyday one", "*Go **to** the cellar. I want **to** see.*"]] } ],
        ko: "two는 쌍둥이(twin)처럼 tw로 시작, too는 o가 하나 더(더 많이!), 나머지는 to." },
      { h: "⚠️ Watch out!", body: [
          "*too* often comes at the **end** of a sentence with a comma: *They study tornadoes**, too**.*" ],
        ko: "‘~도’라는 뜻의 too는 문장 끝에 쉼표와 함께 자주 와요." },
    ],
    say: [
      "Two is a number.",
      "Too means also, or more than enough.",
      "To means toward, like go to school.",
      "It’s too windy to go outside.",
    ],
    dir: [
      ["the boldfaced word that means “also”", "the dark word that means also", "‘~도’라는 뜻의 굵은 단어"],
      ["one plus one", "1 + 1 = 2", "1 더하기 1"],
      ["use the circled letters", "put together the letters in the circles", "동그라미 글자 이용하기"],
      ["another name for", "a different name for the same thing", "~의 다른 이름"],
    ],
    quiz: [
      { q: "I have ___ cats. (two / too / to)", a: "**two**" },
      { q: "Can I come, ___? (two / too / to)", a: "**too**" },
      { q: "We walked ___ the store.", a: "**to**" },
      { q: "This soup is ___ hot ___ eat.", a: "**too** hot **to** eat" },
    ],
    terms: [
      { w: "homophone", say: "하머폰", en: "words that sound the same but are spelled differently and mean different things", ko: "동음이의어", story: "Greek *homos* (same) + *phone* (sound)" },
    ],
    words: [
      { w: "tornado", say: "토네이도", pos: "noun", forms: "plural: tornadoes", en: "a fast, spinning column of air that reaches down from a storm cloud", ko: "토네이도, 회오리바람",
        story: "Spanish *tronada* (thunderstorm) + *tornar* (to turn)", watch: "plural: tornado**es** (o + es, Lesson 16!)", ex: ["The tornado tore the roof off.", "Tornadoes spin very fast."] },
      { w: "funnel", say: "퍼늘", pos: "noun", en: "a tube that is wide at the top and narrow at the bottom", ko: "깔때기",
        goes: "funnel cloud (깔때기 구름)", ex: ["Use a funnel to pour the juice.", "A funnel cloud dropped from the sky."] },
      { w: "chaser", say: "체이서", pos: "noun", forms: "plural: chasers", en: "a person who follows or runs after something", ko: "쫓는 사람",
        family: "chase → chaser", goes: "storm chaser, tornado chaser", ex: ["Storm chasers drive toward big storms.", "The dog is a squirrel chaser."] },
      { w: "equipment", say: "이큅먼트", pos: "noun", en: "the tools needed for a job or activity", ko: "장비",
        family: "equip → equipment", ex: ["Bring your camping equipment.", "Scientists carry special equipment."] },
      { w: "cellar", say: "셀러", pos: "noun", en: "a room under a house, below the ground", ko: "지하 저장실",
        goes: "storm cellar (폭풍 대피 지하실)", ex: ["We hid in the storm cellar.", "Grandma keeps jars in the cellar."] },
      { w: "dangerous", say: "데인저러스", pos: "adjective", en: "likely to hurt you; not safe", ko: "위험한",
        family: "danger → dangerous", opp: "safe", ex: ["Lightning is dangerous.", "It’s dangerous to swim alone."] },
    ],
    read: {
      title: "Tornadoes: Twisters on the Plains",
      paras: [
        "A **tornado** is a spinning column of air that stretches from a thunderstorm cloud down to the ground. Its winds can be the fastest on Earth — over 400 kilometers per hour in the strongest ones!",
        "The United States has more tornadoes than any other country, about **1,000 every year**. Many happen in a flat area nicknamed **Tornado Alley**. There, cold, dry air from Canada crashes into warm, wet air from the Gulf of Mexico.",
        "Scientists called **storm chasers** drive close to tornadoes to study them with radar and cameras. For everyone else, safety comes first: go to a basement or a **storm cellar**, or a small room with no windows, and cover your head.",
      ],
      ko: "토네이도는 뇌우 구름에서 땅까지 닿는 회오리 기둥으로, 가장 센 것은 시속 400km가 넘어요. 미국에서는 해마다 약 1,000개가 생기는데, 캐나다의 차고 건조한 공기와 멕시코만의 따뜻하고 습한 공기가 만나는 ‘토네이도 앨리’에 많아요. 토네이도가 오면 지하실이나 창문 없는 작은 방으로 가서 머리를 보호해야 해요.",
      fact: "Another name for a tornado is a **twister** — that’s the answer to this lesson’s riddle!",
      talk: [
        "Why do you think storm chasers study tornadoes up close?",
        "What is the safest place in your home during a storm?",
        "Write a sentence with two, too, and to.",
      ],
    },
    answers: [
      ["Try It!", "동그라미 too (also) · 밑줄 to (toward) · 네모 two (1+1)"],
      ["Practice 1~8", "1 too · 2 two · 3 two · 4 to · 5 to · 6 too · 7 to · 8 to"],
      ["Apply 9~17", "9 two · 10 to · 11 to · 12 two · 13 too · 14 too · 15 Two · 16 too · 17 to"],
      ["Reinforce", "18 STORM CELLAR · 19 WEATHER · 20 LIGHTNING · 21 TEXAS · 22 TWISTER · 23 THUNDER — 정답 TWISTER (칸 위치는 책과 확인)"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "tornado facts for kids" },
      { t: "유튜브 검색어", search: "tornado safety for kids" },
    ],
  },

  /* ───────────────────────── Lesson 33 ───────────────────────── */
  {
    n: 33, unit: 3, on: true, title: "Irregular Verbs: Throw and Catch", ko: "불규칙동사 throw와 catch", emoji: "⚾", topic: "Tornado Safety", pages: "87~88",
    big: { en: ["Irregular verbs don’t add -ed in the past.", "throw → threw → (have) thrown · catch → caught → (have) caught"],
           ko: "불규칙동사는 과거형에 -ed를 붙이지 않아요. throw-threw-thrown, catch-caught-caught." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "Most verbs add **-ed** for the past: *jump → jumped*. But **irregular verbs** change in their own way.",
          { table: [["Now", "Past", "With have / has / had"],
                    ["throw(s)", "**threw**", "**thrown**"], ["catch(es)", "**caught**", "**caught**"]] },
          { ex: ["Today I **throw** the ball. Yesterday I **threw** it. I **have thrown** it many times.", "Today I **catch** it. Yesterday I **caught** it. I **have caught** it before."] } ],
        ko: "throw는 지금-과거-have와 함께가 모두 다르고(throw/threw/thrown), catch는 과거와 have 형태가 같아요(caught)." },
      { h: "⚠️ Watch out!", body: [
          { list: ["~~throwed~~, ~~catched~~ are not words!", "Don’t mix them up: *I **have threw*** ❌ → *I **have thrown*** ✅"] } ],
        ko: "throwed, catched는 없는 말이에요. have 뒤에는 thrown!" },
    ],
    say: [
      "Throw is an irregular verb.",
      "The past tense of throw is threw.",
      "I use thrown with have, has, or had.",
      "Caught is the past form of catch.",
    ],
    dir: [
      ["the form of the verb … that is used with have", "the verb shape that goes after have", "have와 함께 쓰는 동사 형태"],
      ["complete the answer to each question", "finish the answer sentence", "질문에 대한 답 완성하기"],
      ["forms of throw or catch", "throw, threw, thrown, catch, caught…", "throw나 catch의 여러 형태"],
    ],
    quiz: [
      { q: "Yesterday she ___ the ball. (throw)", a: "**threw**" },
      { q: "He has ___ a cold. (catch)", a: "**caught**" },
      { q: "Fix it: *I catched a fish!*", a: "I **caught** a fish!" },
      { q: "They had ___ the trash away. (throw)", a: "**thrown**" },
    ],
    terms: [
      { w: "irregular verb", say: "이레귤러 버브", en: "a verb that doesn’t add -ed for the past", ko: "불규칙동사", story: "*ir* (not) + *regula* (rule)" },
      { w: "past participle", say: "패스트 파티시플", en: "the verb form used with have, has, had (thrown, caught)", ko: "과거분사", story: "*participle* — it **participates** with have" },
    ],
    words: [
      { w: "storm cellar", say: "스톰 셀러", pos: "noun", en: "an underground room where people go to be safe from storms", ko: "폭풍 대피용 지하실",
        ex: ["We ran to the storm cellar.", "The storm cellar was dark and cool."] },
      { w: "debris", say: "더브리", pos: "noun", en: "broken pieces left after something is destroyed", ko: "잔해, 파편",
        watch: "The **s** is silent!", ex: ["The tornado left debris everywhere.", "Workers cleaned up the debris."] },
      { w: "roar", say: "로어", pos: "noun / verb", en: "a very loud, deep sound", ko: "으르렁거리는 소리 / 으르렁거리다",
        ex: ["We heard the roar of the wind.", "The lion roared."] },
      { w: "latch", say: "래치", pos: "noun / verb", en: "a bar that keeps a door shut / to close with a latch", ko: "걸쇠 / 걸쇠를 걸다",
        ex: ["Dad latched the cellar door.", "The latch was stuck."] },
      { w: "flashlight", say: "플래시라이트", pos: "noun", en: "a small light you hold in your hand", ko: "손전등",
        ex: ["Keep a flashlight by your bed.", "The flashlight batteries died."] },
      { w: "motion", say: "모션", pos: "noun", en: "movement", ko: "움직임",
        family: "move → motion", ex: ["The camera caught the tornado’s motion.", "Slow motion videos are fun."] },
    ],
    read: {
      title: "Be Ready for a Storm",
      paras: [
        "A storm can catch people by surprise. That’s why smart families make a **safety plan** before a storm comes. Where will you go? What will you bring?",
        "A good **storm kit** has a **flashlight**, extra batteries, a radio, water, snacks, and a first-aid kit. Keep it in a place everyone knows. During a tornado, go to the lowest floor, stay away from windows, and cover your head with your arms or a pillow.",
        "In Korea, typhoons and heavy rains are more common than tornadoes. Families listen to weather warnings on TV, radio, or phone alerts (재난 문자). The best way to stay safe is to be ready **before** the storm arrives.",
      ],
      ko: "폭풍은 갑자기 올 수 있어서 미리 안전 계획을 세워야 해요. 손전등, 여분 배터리, 라디오, 물, 간식, 구급상자를 모은 ‘비상 가방’을 모두가 아는 곳에 둬요. 토네이도 때는 가장 낮은 층, 창문에서 먼 곳에서 머리를 보호해요. 한국에서는 태풍과 폭우가 더 흔해서 재난 문자와 기상 특보를 잘 들어야 해요.",
      fact: "During the 1925 Tri-State Tornado in the U.S., one tornado traveled more than **350 kilometers** — the longest track ever recorded!",
      talk: [
        "What would you put in your family’s storm kit?",
        "Where is a safe place in your home or school?",
        "Use threw and caught to tell about a game you played.",
      ],
    },
    answers: [
      ["Try It!", "동그라미 thrown"],
      ["Practice 1~10", "1 caught · 2 threw · 3 Throw · 4 caught · 5 threw · 6 caught · 7 throw · 8 thrown · 9 thrown · 10 catch"],
      ["Apply 11~15 (예시)", "11 caught · 12 threw · 13 catch · 14 thrown · 15 caught"],
      ["Reinforce 퍼즐", "가로 2 CATCH · 4 THREW · 5 THROWN / 세로 1 CAUGHT · 3 CAUGHT · 4 THROWS"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "tornado safety kids video" },
      { t: "유튜브 검색어", search: "어린이 태풍 대비 안전 수칙" },
    ],
  },

  /* ───────────────────────── Lesson 34 ───────────────────────── */
  {
    n: 34, unit: 3, on: true, title: "More Irregular Verbs", ko: "여러 가지 불규칙동사", emoji: "🚢", topic: "The Edmund Fitzgerald", pages: "89~90",
    big: { en: ["Many common verbs are irregular: sit, tell, leave, blow, find, hit, go …", "Memorize the past form and the form used with have."],
           ko: "sit, tell, leave, blow, find, hit, go 같은 자주 쓰는 동사도 불규칙이에요. 과거형과 have 형태를 외워요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          { table: [["Now", "Past", "With have"],
                    ["sit", "sat", "sat"], ["tell", "told", "told"], ["leave", "left", "left"], ["blow", "blew", "blown"],
                    ["find", "found", "found"], ["hit", "hit", "hit"], ["go", "went", "gone"], ["hide", "hid", "hidden"], ["come", "came", "come"], ["set", "set", "set"], ["make", "made", "made"]] },
          "Some never change (*hit, set*). Some change completely (*go → went*)!" ],
        ko: "hit, set처럼 안 바뀌는 것도, go→went처럼 완전히 바뀌는 것도 있어요. 소리 내어 자주 읽으며 외워요." },
      { h: "⚠️ Watch out!", body: [
          { list: ["~~telled, finded, goed, hitted~~ are not words.", "*went* never goes with have: *I **have gone*** ✅ ~~I have went~~"] } ],
        ko: "have 뒤에는 went가 아니라 gone!" },
    ],
    say: [
      "Go is irregular. The past is went.",
      "I use gone with have.",
      "Telled is not a word. The past of tell is told.",
      "Hit is the same in the past.",
    ],
    dir: [
      ["draw an X through", "cross it out with ✗", "✗ 표시로 지우기"],
      ["an incorrect form", "a wrong shape of the word", "틀린 형태"],
      ["the correct past form of the boldfaced verb", "the right past shape of the dark verb", "굵은 동사의 올바른 과거형"],
      ["complete the puzzle with …", "fill in the puzzle using …", "~로 퍼즐 완성하기"],
    ],
    quiz: [
      { q: "Yesterday we ___ to the beach. (go)", a: "**went**" },
      { q: "She has ___ home. (leave)", a: "**left**" },
      { q: "The wind ___ hard last night. (blow)", a: "**blew**" },
      { q: "Fix it: *He telled me a secret.*", a: "He **told** me a secret." },
    ],
    terms: [
      { w: "irregular verb", say: "이레귤러 버브", en: "a verb that doesn’t add -ed for the past", ko: "불규칙동사", story: "*ir* (not) + *regula* (rule)" },
      { w: "memorize", say: "메머라이즈", en: "to learn something so well you remember it", ko: "외우다, 암기하다", story: "Latin *memoria*, “memory”" },
    ],
    words: [
      { w: "wreck", say: "렉", pos: "noun / verb", en: "a ship, car, or plane that has been badly destroyed / to destroy", ko: "난파선, 잔해 / 망가뜨리다",
        watch: "The **w** is silent!", family: "wreck → shipwreck", ex: ["Divers explored the old wreck.", "The storm wrecked the boat."] },
      { w: "gale", say: "게일", pos: "noun", en: "a very strong wind", ko: "강풍",
        ex: ["A gale blew across the lake.", "The gale knocked down fences."] },
      { w: "cargo", say: "카고", pos: "noun", en: "things carried by a ship, plane, or truck", ko: "화물",
        ex: ["The ship carried a cargo of iron.", "The plane’s cargo was heavy."] },
      { w: "investigator", say: "인베스티게이터", pos: "noun", forms: "plural: investigators", en: "a person who looks for facts to find out what happened", ko: "조사관",
        family: "investigate → investigation → investigator", ex: ["Investigators studied the crash.", "The investigator asked many questions."] },
      { w: "sturdy", say: "스터디", pos: "adjective", en: "strong and not easily broken", ko: "튼튼한",
        ex: ["This table is very sturdy.", "We need sturdy boots for hiking."] },
      { w: "soak", say: "소크", pos: "verb", forms: "soaks, soaked", en: "to make or become very wet", ko: "흠뻑 적시다",
        goes: "water-soaked, soaked to the skin", ex: ["The rain soaked my shoes.", "Soak the beans overnight."] },
    ],
    read: {
      title: "The Edmund Fitzgerald",
      paras: [
        "The **Great Lakes** in North America are so big that they look like oceans. They have huge waves and powerful storms. The biggest of them is **Lake Superior**.",
        "In November 1975, a giant cargo ship called the **Edmund Fitzgerald** set out across Lake Superior carrying iron ore. A terrible **gale** blew in. Waves taller than a house crashed over its deck, and the ship sank. All 29 sailors were lost.",
        "**Investigators** still are not completely sure why the sturdy ship went down so fast. A famous song was written about it, and every year a bell rings 29 times to remember the crew. The wreck lies about 160 meters deep at the bottom of the lake.",
      ],
      ko: "북아메리카의 오대호는 바다처럼 넓어서 큰 파도와 폭풍이 일어요. 1975년 11월, 철광석을 실은 거대한 화물선 에드먼드 피츠제럴드호가 슈피리어 호수를 건너다 강풍과 집채만 한 파도에 침몰해 선원 29명이 모두 숨졌어요. 원인은 아직도 완전히 밝혀지지 않았고, 해마다 종을 29번 울려 선원들을 기억해요.",
      fact: "Lake Superior holds so much water that it could cover all of North and South America about **30 centimeters** deep!",
      talk: [
        "Why do you think big lakes can have dangerous storms?",
        "Retell the story using went, blew, and found.",
        "How do people remember those who were lost?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 sat · ✗ telled"],
      ["Practice 1~10", "1 left · 2 set · 3 blew · 4 sat · 5 hit · 6 told · 7 gone · 8 hid · 9 found · 10 come"],
      ["Apply 11~15 (예시)", "11 set · 12 blew · 13 went · 14 sat · 15 made"],
      ["Reinforce 퍼즐", "가로 2 HID · 3 LEFT · 6 WENT / 세로 1 TOLD · 4 HIT · 5 FOUND"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "Edmund Fitzgerald shipwreck for kids" },
      { t: "유튜브 검색어", search: "Great Lakes facts for kids" },
    ],
  },

  /* ───────────────────────── Lesson 35 ───────────────────────── */
  {
    n: 35, unit: 3, on: true, title: "Reflexive and Indefinite Pronouns", ko: "재귀대명사와 부정대명사(不定: 정해지지 않은)", emoji: "🛰️", topic: "Weather Satellites", pages: "91~92",
    big: { en: ["A reflexive pronoun (myself, yourself, ourselves …) refers back to the subject.", "An indefinite pronoun (anyone, nobody, someone …) talks about people or things that are not named."],
           ko: "재귀대명사(-self)는 주어 자신을 다시 가리키고, 부정대명사(anyone, nobody…)는 누구인지 정하지 않은 사람·것을 말해요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "**Reflexive** pronouns are like a **mirror** 🪞 — the action bounces back to the subject.",
          { ex: ["*I bought **myself** a book.* (I → myself)", "*She taught **herself** to swim.* (she → herself)"] },
          { table: [["Subject", "Reflexive"], ["I", "myself"], ["you", "yourself / yourselves"], ["he / she / it", "himself / herself / itself"], ["we", "ourselves"], ["they", "themselves"]] },
          "**Indefinite** pronouns don’t point to anyone special: *anyone, anybody, someone, somebody, everyone, everybody, no one, nobody, everything, nothing*." ],
        ko: "재귀대명사는 거울처럼 주어에게 되돌아와요(I → myself). 부정대명사는 특정하지 않은 누군가예요(anyone, nobody)." },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "Not words: ~~hisself~~, ~~theirselves~~, ~~ourself~~ → **himself, themselves, ourselves**",
            "Use a reflexive only when it points back to the subject: ~~*He showed myself.*~~ → *He showed **me**.*",
            "*Someone, anyone, nobody, everyone* are **one word**: ~~some one~~, ~~no body~~." ] } ],
        ko: "hisself, theirselves는 틀린 말! someone, nobody는 붙여 써요." },
    ],
    say: [
      "Myself is a reflexive pronoun. It refers back to I.",
      "Nobody is an indefinite pronoun.",
      "Himself is correct. Hisself is not a word.",
      "Everyone is one word.",
    ],
    dir: [
      ["refers back to", "points back to", "~를 다시 가리키다"],
      ["not identified as individuals", "not named one by one", "누구인지 하나하나 밝히지 않은"],
      ["each pair of sentences", "each set of two sentences", "두 문장씩 짝"],
      ["hidden in the puzzle", "you have to search for them", "퍼즐 속에 숨은"],
    ],
    quiz: [
      { q: "The boys made ___ sandwiches. (themselves / theirselves)", a: "**themselves**" },
      { q: "___ knows the answer! (Nobody / No body)", a: "**Nobody**" },
      { q: "Fix it: *He drew a picture of hisself.*", a: "He drew a picture of **himself**." },
      { q: "Reflexive or indefinite? **someone**", a: "**indefinite**" },
    ],
    terms: [
      { w: "reflexive pronoun", say: "리플렉시브 프로나운", en: "a -self word that refers back to the subject", ko: "재귀대명사", story: "Latin *reflectere*, “to bend back” — like a **reflection** in a mirror" },
      { w: "indefinite pronoun", say: "인데퍼닛 프로나운", en: "a pronoun for people or things that are not named", ko: "부정대명사(정해지지 않은 대명사)", story: "*in* (not) + *definite* (clear, exact)" },
    ],
    words: [
      { w: "satellite", say: "새털라이트", pos: "noun", forms: "plural: satellites", en: "an object that circles a planet; a machine sent to orbit Earth", ko: "인공위성, 위성",
        ex: ["Weather satellites take pictures of clouds.", "The Moon is Earth’s natural satellite."] },
      { w: "orbit", say: "오빗", pos: "noun / verb", en: "the curved path around a planet or star / to travel around", ko: "궤도 / 궤도를 돌다",
        ex: ["The satellite orbits Earth.", "Earth’s orbit around the Sun takes a year."] },
      { w: "astronomer", say: "어스트라너머", pos: "noun", en: "a scientist who studies stars and planets", ko: "천문학자",
        story: "Greek *astron* (star) + *nomos* (law, arrangement)", ex: ["The astronomer found a new comet.", "My aunt is an astronomer."] },
      { w: "analyze", say: "애널라이즈", pos: "verb", forms: "analyzes, analyzed", en: "to study something carefully to understand it", ko: "분석하다",
        family: "analyze → analysis", ex: ["Scientists analyze weather data.", "Let’s analyze the poem."] },
      { w: "data", say: "데이터", pos: "noun", en: "facts and numbers collected to learn about something", ko: "자료, 데이터",
        ex: ["The satellite collects data.", "We put our data in a chart."] },
      { w: "accurately", say: "애큐러틀리", pos: "adverb", en: "in a correct, exact way", ko: "정확하게",
        family: "accurate → accurately → accuracy", ex: ["Measure the water accurately.", "Can they predict the weather accurately?"] },
    ],
    read: {
      title: "Weather Watchers in Space",
      paras: [
        "High above us, **weather satellites** circle Earth day and night. They take pictures of clouds, measure the temperature of the oceans, and track storms as they grow.",
        "Some satellites stay over the same spot on Earth all the time. They are about **36,000 kilometers** high and move at the same speed that Earth spins. Others fly lower, passing over the North and South Poles, so they can see the whole planet bit by bit.",
        "The first weather satellite was launched in **1960**. Korea has its own weather satellites, too, called **천리안 (Cheollian)**, which means “seeing a thousand miles.” Thanks to them, forecasters can warn everyone about typhoons days before they arrive.",
      ],
      ko: "기상 위성은 밤낮으로 지구를 돌며 구름 사진을 찍고 바다 온도를 재고 폭풍을 추적해요. 어떤 위성은 약 36,000km 높이에서 지구 자전 속도에 맞춰 한자리를 지키고, 어떤 위성은 낮게 남북극 위를 지나며 지구 전체를 봐요. 첫 기상 위성은 1960년에 쏘아 올렸고, 한국에도 ‘천리안’ 기상 위성이 있어요.",
      fact: "Satellite pictures of a typhoon show its swirling clouds and its round **eye** in the middle — just like the drawing of a hurricane!",
      talk: [
        "If you were a satellite, what would you look at first?",
        "Write a sentence with myself and one with everyone.",
        "How do satellites help keep people safe?",
      ],
    },
    answers: [
      ["Try It!", "b가 바른 문장 (myself, anyone)"],
      ["Practice 1~10", "1 himself · 2 me · 3 someone · 4 myself · 5 her · 6 Nobody · 7 us · 8 her · 9 everyone · 10 yourself"],
      ["Apply 11~15", "11 yourself · 12 Anyone · 13 myself · 14 Nobody · 15 themselves"],
      ["Reinforce 낱말 찾기", "SOMEONE, NOBODY, ANYBODY, YOURSELF, OURSELVES, EVERYONE, HERSELF (+ 문장 2개 자유 답안)"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "how weather satellites work for kids" },
      { t: "유튜브 검색어", search: "천리안 기상위성" },
    ],
  },

  /* ───────────────────────── Lesson 36 ───────────────────────── */
  {
    n: 36, unit: 3, on: true, title: "Pronoun-Antecedent Agreement", ko: "대명사와 선행사의 일치", emoji: "💨", topic: "Winds with Names", pages: "93~94",
    big: { en: ["An antecedent is the word a pronoun stands for.", "A pronoun must agree with its antecedent in number (one or more) and gender (male or female)."],
           ko: "선행사는 대명사가 가리키는 말이에요. 대명사는 선행사와 수(하나/여럿)와 성별이 맞아야 해요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "A pronoun points back to a noun that came **before** it. That noun is the **antecedent**.",
          { ex: ["**Lucinda** loves maps. **She** reads them every day. (She → Lucinda)", "**The winds** were strong. **They** blew all night. (They → the winds)"] },
          "Make them **match**:",
          { list: ["one → *he, she, it* · many → *they*", "a boy or man → *he, him, his* · a girl or woman → *she, her*"] } ],
        ko: "대명사 앞에 나온 명사가 선행사예요. 하나면 he/she/it, 여럿이면 they, 남자는 he, 여자는 she로 맞춰요." },
      { h: "⚠️ Watch out!", body: [
          "Make sure it’s **clear** who the pronoun means. *Mina told Sora that **she** won.* — Who won? 🤔 Better: *Mina told Sora, “**You** won!”*" ],
        ko: "대명사가 누구를 가리키는지 헷갈리지 않게 써야 해요." },
    ],
    say: [
      "The antecedent of she is Lucinda.",
      "Winds is plural, so I used they.",
      "The pronoun agrees with its antecedent.",
      "Her father is male, so I used he.",
    ],
    dir: [
      ["the words that the boldfaced pronoun replaces", "the words the pronoun stands for", "굵은 대명사가 대신하는 말"],
      ["draw an arrow from … to …", "draw → from one to the other", "~에서 ~로 화살표 긋기"],
      ["agrees with", "matches", "~와 일치하는"],
      ["in number and gender", "one/many and male/female", "수와 성별에서"],
    ],
    quiz: [
      { q: "*The dogs barked. ___ were hungry.* (It / They)", a: "**They**" },
      { q: "*Grandpa called. ___ said hello.* (He / She)", a: "**He**" },
      { q: "*My sister and I went home. ___ were tired.*", a: "**We**" },
      { q: "In *Tom lost his hat*, what is the antecedent of his?", a: "**Tom**" },
    ],
    terms: [
      { w: "antecedent", say: "앤티시든트", en: "the word a pronoun refers to", ko: "선행사", story: "Latin *ante* (before) + *cedere* (go) — the word that **goes before**" },
      { w: "gender", say: "젠더", en: "male or female (in grammar: he / she / it)", ko: "성(性), 성별", story: "Latin *genus*, “kind, type”" },
    ],
    words: [
      { w: "region", say: "리전", pos: "noun", forms: "plural: regions", en: "a large area of land", ko: "지역",
        ex: ["This region gets a lot of snow.", "Jeju is a warm region of Korea."] },
      { w: "alphabetically", say: "앨퍼베티클리", pos: "adverb", en: "in the order of the letters A to Z", ko: "알파벳순으로",
        family: "alphabet → alphabetical → alphabetically", ex: ["Put the names in order alphabetically.", "The words are listed alphabetically."] },
      { w: "plains", say: "플레인즈", pos: "noun", en: "large, flat areas of land with few trees", ko: "평원",
        ex: ["Buffalo roamed the plains.", "Strong winds blow across the plains."] },
      { w: "swift", say: "스위프트", pos: "adjective", en: "very fast", ko: "빠른",
        family: "swift → swiftly", ex: ["The swift river carried the leaf away.", "Santa Ana winds are swift and dry."] },
      { w: "unpleasant", say: "언플레즌트", pos: "adjective", en: "not nice; not enjoyable", ko: "불쾌한, 싫은",
        family: "un + pleasant", opp: "pleasant", ex: ["The smell was unpleasant.", "Dusty winds can be very unpleasant."] },
      { w: "experience", say: "익스피리언스", pos: "verb / noun", en: "to feel or live through something / something that happens to you", ko: "경험하다 / 경험",
        ex: ["I want to experience snow in Canada.", "The trip was a great experience."] },
    ],
    read: {
      title: "Winds with Names",
      paras: [
        "Some winds are so special that people give them names! In California, the **Santa Ana winds** blow hot and dry from the desert in fall. They can spread wildfires very quickly.",
        "East of the Rocky Mountains, the **chinook** is a warm wind that blows down the mountains in winter. It can melt snow so fast that people call it the **“snow eater.”** Once, in 1943, a chinook raised the temperature in a town by more than 25°C in just two minutes!",
        "In West Africa, the **harmattan** blows from the Sahara Desert in winter, filling the sky with dust. Korea has a famous wind too: **높새바람 (nopsae-baram)**, a dry, warm wind that blows over the Taebaek Mountains in late spring and early summer.",
      ],
      ko: "특별한 바람에는 이름이 있어요. 캘리포니아의 샌타애나 바람은 가을에 사막에서 덥고 건조하게 불어 산불을 키워요. 로키산맥 동쪽의 치누크는 겨울에 눈을 순식간에 녹여 ‘눈을 먹는 바람’이라 불려요. 서아프리카의 하마탄은 사하라 사막의 먼지를 몰고 오고, 한국에도 태백산맥을 넘어 부는 건조한 ‘높새바람’이 있어요.",
      fact: "Monsoon (몬순) means “season” — it’s a wind that changes direction with the seasons and brings Korea’s rainy season, 장마!",
      talk: [
        "If you could name a wind, what would you call it? Why?",
        "Write about a wind using it and they correctly.",
        "Which named wind would you most like to feel? Why?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 Santa Ana winds ← They (화살표)"],
      ["Practice 1~8", "1 She · 2 It · 3 They · 4 They · 5 He · 6 we · 7 her · 8 We"],
      ["Apply 9~13", "9 she · 10 her · 11 He · 12 We · 13 I"],
      ["Reinforce", "자유 답안 — 인칭대명사 3개 이상, 가리키는 명사와 수·성별이 맞는지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "chinook wind snow eater" },
      { t: "유튜브 검색어", search: "높새바람 원리" },
    ],
  },
);
