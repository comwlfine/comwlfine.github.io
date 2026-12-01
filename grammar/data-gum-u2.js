/* GUM Unit 2 (Lesson 18~24) — 형식은 data-gum.js 맨 위 주석 참고. 교재 문장·문제는 넣지 않음. */
window.GUM.lessons.push(
  /* ───────────────────────── Lesson 18 ───────────────────────── */
  {
    n: 18, unit: 2, on: true, title: "Personal and Possessive Pronouns", ko: "인칭대명사와 소유대명사", emoji: "🦭", topic: "Walruses", pages: "49~50",
    big: { en: ["A personal pronoun takes the place of a noun: I, me, you, we, us, he, him, she, her, they, them, it.", "A possessive pronoun shows who owns something: my, your, his, her, its, our, their."],
           ko: "인칭대명사는 이름 대신 쓰는 말, 소유대명사는 ‘누구의 것’인지 알려 주는 말이에요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "Saying the same name again and again sounds funny: *“Mina ate Mina’s lunch, and then Mina read Mina’s book.”*",
          "**Pronouns** are short words that **stand in for** a noun: *“Mina ate **her** lunch, and then **she** read **her** book.”*",
          { table: [["Personal pronouns (who)", "Possessive pronouns (whose)"],
                    ["I, me", "my"], ["you", "your"], ["he, him", "his"], ["she, her", "her"], ["it", "its"], ["we, us", "our"], ["they, them", "their"]] } ],
        ko: "같은 이름을 계속 쓰면 어색하죠? 그래서 he, she, they 같은 대명사로 바꿔 써요. my, his, their는 ‘누구의 것’인지 알려 줘요." },
      { h: "🔍 Who is it? Whose is it?", body: [
          { list: [
            "Does it **replace a person or thing**? → personal pronoun (*They swim.*)",
            "Does it come **before a noun** and show **owner**? → possessive pronoun (*their tusks*)" ] } ] },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "**its** (no apostrophe) = belongs to it: *The walrus uses **its** whiskers.*",
            "**it’s** = it is: ***It’s** cold.* (Lesson 27)",
            "**her** can be both! *I saw **her**.* (personal) / *I saw **her** pup.* (possessive)" ] } ],
        ko: "its(그것의)와 it’s(it is)는 달라요. her는 ‘그녀를’도 되고 ‘그녀의’도 돼요." },
    ],
    say: [
      "They is a personal pronoun. It stands for the walruses.",
      "Their is a possessive pronoun. It shows who owns the tusks.",
      "Its means belongs to it. It has no apostrophe.",
      "I replaced the walrus’s with its.",
    ],
    dir: [
      ["refers to", "points back to; stands for", "~를 가리키다"],
      ["write a check mark (✓) above", "put a ✓ on top of the word", "위에 ✓ 표시하기"],
      ["replace", "put one thing in the place of another", "바꾸어 넣다"],
      ["the remaining pronouns", "the pronouns that are left", "나머지 대명사"],
      ["color … blue / red", "use a blue / red crayon", "파란색 / 빨간색으로 칠하기"],
    ],
    quiz: [
      { q: "*Mina lost **Mina’s** hat.* Replace the bold words.", a: "Mina lost **her** hat." },
      { q: "*The dog wagged **the dog’s** tail.*", a: "The dog wagged **its** tail." },
      { q: "Personal or possessive? **them**", a: "**personal**" },
      { q: "Personal or possessive? **our**", a: "**possessive** (our house)" },
    ],
    terms: [
      { w: "pronoun", say: "프로나운", en: "a word that takes the place of a noun", ko: "대명사", story: "Latin *pro* (for, instead of) + *nomen* (name) — a word used **instead of a name**" },
      { w: "personal", say: "퍼스널", en: "about a person (I, you, he, she, it, we, they)", ko: "인칭의 → 인칭대명사", story: "Latin *persona*, “a person”" },
      { w: "possessive", say: "퍼제시브", en: "showing who owns something", ko: "소유의 → 소유대명사", story: "Latin *possidere*, “to own.” Same family as **possess**" },
    ],
    words: [
      { w: "walrus", say: "월러스", pos: "noun", forms: "plural: walruses", en: "a big sea mammal with long tusks and whiskers", ko: "바다코끼리",
        story: "Dutch *walrus* — “whale horse”", ex: ["A walrus can weigh as much as a small car.", "Walruses rest on floating ice."] },
      { w: "tusk", say: "터스크", pos: "noun", forms: "plural: tusks", en: "a very long, pointed tooth that grows out of the mouth", ko: "엄니, 긴 송곳니",
        ex: ["Elephants and walruses have tusks.", "The walrus used its tusks to climb onto the ice."] },
      { w: "whiskers", say: "위스커즈", pos: "noun", en: "stiff hairs on an animal’s face that help it feel things", ko: "수염",
        ex: ["My cat’s whiskers are white.", "A walrus feels for clams with its whiskers."] },
      { w: "clam", say: "클램", pos: "noun", forms: "plural: clams", en: "a sea animal with a soft body inside two hard shells", ko: "조개",
        ex: ["We dug for clams at the beach.", "Clams hide in the sand."] },
      { w: "flipper", say: "플리퍼", pos: "noun", forms: "plural: flippers", en: "a wide, flat arm or leg that helps an animal swim", ko: "지느러미발",
        family: "flip (휙 뒤집다) → flipper", ex: ["Seals swim with their flippers.", "Divers wear rubber flippers on their feet."] },
      { w: "marine", say: "머린", pos: "adjective", en: "living in or about the sea", ko: "바다의, 해양의",
        story: "Latin *mare*, “sea”", ex: ["A walrus is a marine mammal.", "She wants to be a marine biologist."] },
      { w: "maintain", say: "메인테인", pos: "verb", forms: "maintains, maintained", en: "to keep something the same or in good condition", ko: "유지하다",
        story: "Latin *manu* (by hand) + *tenere* (hold) — to **hold in your hand**", ex: ["Sleep helps you maintain good health.", "We maintain our garden every week."] },
      { w: "belief", say: "빌리프", pos: "noun", forms: "plural: beliefs", en: "something a person thinks is true", ko: "믿음, 생각",
        family: "believe → belief", goes: "a false belief", ex: ["It is a false belief that bats are blind.", "She has a strong belief in kindness."] },
    ],
    read: {
      title: "Walruses: Giants of the Ice",
      paras: [
        "A **walrus** is a huge **marine** mammal that lives near the cold Arctic Ocean. A big male can weigh more than a small car! Walruses have thick skin and a layer of fat called **blubber** that keeps them warm.",
        "Both male and female walruses have long **tusks**. They use their tusks to pull themselves up onto the ice, a bit like ice picks. Males also use their tusks to show who is the strongest.",
        "Walruses find food on the dark sea floor. Their sensitive **whiskers** feel for **clams** in the mud. Then a walrus sucks the soft clam right out of its shell — slurp! One walrus can eat thousands of clams in a day.",
      ],
      ko: "바다코끼리는 북극 근처 차가운 바다에 사는 커다란 포유류예요. 두꺼운 지방층(blubber)으로 몸을 따뜻하게 지켜요. 긴 엄니로 얼음 위에 몸을 끌어올리고, 예민한 수염으로 바닥의 조개를 찾아 쏙 빨아 먹어요.",
      fact: "When a walrus is in cold water, its skin looks pale. When it warms up in the sun, its skin turns **pink**!",
      talk: [
        "Why do you think walruses need so much blubber?",
        "Which is more useful for a walrus: its tusks or its whiskers? Why?",
        "Describe a walrus using three pronouns (it, its, they…).",
      ],
    },
    answers: [
      ["Try It!", "they → the walruses (walruses)"],
      ["Practice 1~8 (동그라미 / ✓=소유)", "1 its ✓ · 2 It · 3 its ✓ · 4 their ✓ · 5 They · 6 them · 7 their ✓ · 8 her ✓"],
      ["Apply 9~12", "9 them · 10 their · 11 her · 12 his"],
      ["Reinforce 퍼즐", "가로 2 YOU · 4 IT · 7 HER · 8 WE · 9 SHE · 10 I · 11 YOUR / 세로 1 MY · 3 OUR · 5 THEIR · 6 THEY — 파랑(소유): MY, OUR, THEIR, HER, YOUR / 빨강: YOU, IT, WE, SHE, I, THEY"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "walrus facts for kids" },
      { t: "유튜브 검색어", search: "walrus eating clams" },
    ],
  },

  /* ───────────────────────── Lesson 19 ───────────────────────── */
  {
    n: 19, unit: 2, on: true, title: "Action Verbs and Linking Verbs", ko: "동작동사와 연결동사", emoji: "🦎", topic: "Chameleons", pages: "51~52",
    big: { en: ["An action verb tells what the subject does.", "A linking verb links the subject to words that tell what it is or what it is like."],
           ko: "동작동사는 ‘무엇을 하는지’, 연결동사는 주어가 ‘무엇인지·어떤지’를 이어 줘요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "**Action verbs** show something happening. You could act them out! 🏃",
          { ex: ["The chameleon **climbs**. It **grabs** a fly. It **changes** color."] },
          "**Linking verbs** don’t show action. They work like an **equal sign (=)** that joins the subject to a word that describes it.",
          { ex: ["The chameleon **is** green. → chameleon = green", "Chameleons **are** lizards. → chameleons = lizards"] },
          "Common linking verbs: **am, is, are, was, were, become, seem**." ],
        ko: "동작동사는 몸으로 흉내 낼 수 있는 움직임이에요. 연결동사는 ‘=’처럼 주어와 설명을 이어 줘요(am, is, are, was, were, become, seem)." },
      { h: "🔍 The = test", body: [
          "Put **=** in place of the verb. If it still makes sense, it’s a linking verb.",
          { ex: ["The lizard **is** small. → lizard = small ✅ linking", "The lizard **runs** fast. → lizard = fast? ❌ action"] } ] },
      { h: "⚠️ Watch out!", body: [
          "*Become* and *seem* don’t look like “be,” but they are linking verbs too: *She **seems** happy. It **became** yellow.*" ],
        ko: "become(~이 되다), seem(~처럼 보이다)도 연결동사예요." },
    ],
    say: [
      "Climbs is an action verb. It tells what the lizard does.",
      "Is is a linking verb. It links chameleon to green.",
      "Seem and become are linking verbs, too.",
      "I can act out an action verb, but not a linking verb.",
    ],
    dir: [
      ["link", "join two things together", "연결하다"],
      ["tell about them", "describe them", "그것을 설명하다"],
      ["hidden words", "words that are hard to find in the puzzle", "숨은 단어"],
      ["column", "a line of things going up and down", "세로 줄, 칸"],
      ["write about a … you have seen", "tell about something you saw", "본 적 있는 ~에 대해 쓰기"],
    ],
    quiz: [
      { q: "*The frog **jumps** into the pond.* Action or linking?", a: "**action**" },
      { q: "*The pond **was** cold.* Action or linking?", a: "**linking** (pond = cold)" },
      { q: "*My brother **became** a doctor.*", a: "**linking** (brother = doctor)" },
      { q: "Make a sentence with **seem**.", a: "Example: *You **seem** tired today.*" },
    ],
    terms: [
      { w: "action verb", say: "액션 버브", en: "a verb that shows what someone or something does", ko: "동작동사", story: "Latin *agere*, “to do” → **act**, **action**" },
      { w: "linking verb", say: "링킹 버브", en: "a verb that joins the subject to a word that describes it", ko: "연결동사", story: "**link** = one ring of a chain 🔗 — it joins two parts" },
    ],
    words: [
      { w: "chameleon", say: "커밀리언", pos: "noun", forms: "plural: chameleons", en: "a lizard that can change the color of its skin", ko: "카멜레온",
        story: "Greek *khamai* (on the ground) + *leon* (lion) — a “ground lion”!", ex: ["The chameleon turned brown on the branch.", "A chameleon’s eyes can look two ways at once."] },
      { w: "lizard", say: "리저드", pos: "noun", forms: "plural: lizards", en: "a reptile with four legs, scaly skin, and a long tail", ko: "도마뱀",
        ex: ["A lizard was resting on a warm rock.", "Some lizards can drop their tails to escape."] },
      { w: "unique", say: "유니크", pos: "adjective", en: "the only one of its kind; very special", ko: "독특한, 유일한",
        story: "Latin *unus*, “one” — like **uni**corn (one horn)", ex: ["Every snowflake is unique.", "Her drawing style is unique."] },
      { w: "communicate", say: "커뮤니케이트", pos: "verb", forms: "communicates, communicated", en: "to share ideas or feelings with others", ko: "의사소통하다",
        family: "communicate → communication → communicator", ex: ["Dogs communicate by barking.", "We communicate with our friends by text."] },
      { w: "express", say: "익스프레스", pos: "verb", forms: "expresses, expressed", en: "to show a feeling or idea", ko: "표현하다",
        story: "*ex* (out) + *press* — to **press out** your feelings", family: "express → expression", ex: ["Babies express hunger by crying.", "She expressed her thanks with a card."] },
      { w: "prey", say: "프레이", pos: "noun", forms: "plural: prey", en: "an animal hunted and eaten by another animal", ko: "먹잇감",
        watch: "**prey** (먹잇감) and **pray** (기도하다) sound the same!", ex: ["Flies are prey for chameleons.", "The hawk looked for prey."] },
      { w: "sticky", say: "스티키", pos: "adjective", en: "able to stick to things, like glue", ko: "끈적끈적한",
        family: "stick → sticky", ex: ["Honey is sticky.", "The chameleon’s tongue is long and sticky."] },
      { w: "island", say: "아일런드", pos: "noun", forms: "plural: islands", en: "land with water all around it", ko: "섬",
        watch: "The **s** is silent!", ex: ["Jeju is a beautiful island.", "Madagascar is a big island near Africa."] },
    ],
    read: {
      title: "Chameleons: Masters of Color",
      paras: [
        "A **chameleon** is a **unique** kind of lizard. Its eyes can move in two different directions at the same time, so it can look forward and backward at once!",
        "Many people think chameleons change color to hide. Mostly, they change color to **communicate**. A calm chameleon may be green. An angry or excited chameleon may become bright yellow, red, or blue. Their skin has special cells that reflect light in different ways.",
        "A chameleon catches food with its tongue. The tongue shoots out faster than you can blink and grabs an insect with its **sticky** tip. Almost half of all chameleon kinds live on **Madagascar**, a big island near Africa.",
      ],
      ko: "카멜레온은 두 눈을 따로 움직여 앞뒤를 동시에 볼 수 있어요. 색을 바꾸는 건 숨기 위해서라기보다 기분을 알리기 위해서예요. 눈 깜짝할 새보다 빠른 끈끈한 혀로 벌레를 잡고, 카멜레온 종류의 절반 가까이가 아프리카 옆 마다가스카르 섬에 살아요.",
      fact: "Some chameleons can shoot out a tongue that is **longer than their whole body**!",
      talk: [
        "If you could change color like a chameleon, what color would show “happy”?",
        "Write one sentence about a chameleon with an action verb and one with a linking verb.",
        "Why might it help a chameleon to look two ways at once?",
      ],
    },
    answers: [
      ["Try It!", "밑줄(동작) changes, communicate / 동그라미(연결) is, are"],
      ["Practice 1~8", "1 are 연결 · 2 expresses 동작 · 3 is 연결 · 4 becomes 연결 · 5 is 연결 · 6 shoots 동작 · 7 grabs 동작 · 8 live 동작"],
      ["Apply 9~12", "자유 답안 — 동작동사 문장 2개(slither, run 등), 연결동사 문장 2개(is, are 등)인지 확인"],
      ["Reinforce 낱말 찾기", "동작동사: CLIMB, CHANGE, CATCH, GRAB, RUN / 연결동사: IS, ARE, WERE, BECOME"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "chameleon changing color for kids" },
      { t: "유튜브 검색어", search: "chameleon tongue slow motion" },
    ],
  },

  /* ───────────────────────── Lesson 20 ───────────────────────── */
  {
    n: 20, unit: 2, on: true, title: "Main Verbs and Helping Verbs", ko: "본동사와 조동사", emoji: "🐜", topic: "Giant Anteaters", pages: "53~54",
    big: { en: ["The main verb is the most important verb in a sentence.", "A helping verb comes before the main verb and helps it."],
           ko: "본동사는 문장에서 가장 중요한 동사, 조동사(helping verb)는 그 앞에서 도와주는 동사예요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "Sometimes a sentence has a **team of verbs**. The **main verb** shows the real action. The **helping verb** stands in front and helps tell *when* or *how*.",
          { ex: ["My dog **is** (helping) **chewing** (main) a bone.", "She **has** (helping) **lost** (main) her key.", "We **will** (helping) **bake** (main) a cake."] },
          "Common helping verbs: **am, is, are, was, were, has, have, had, will, can, may, could, should, do, did**." ],
        ko: "동사 두 개가 팀을 이루기도 해요. 뒤의 본동사가 진짜 동작이고, 앞의 조동사가 ‘언제·어떻게’를 도와줘요." },
      { h: "🔍 Find the main verb", body: [
          "The **main verb** is usually the **last verb** in the team. Ask: *What is the action?* → that’s the main verb." ] },
      { h: "⚠️ Watch out!", body: [
          "*is, are, has* can be **helping verbs** (*is running*) or **main verbs** by themselves (*She **is** tall. He **has** a dog.*)." ],
        ko: "is, has 같은 말은 혼자 쓰이면 본동사, 다른 동사 앞에 있으면 조동사예요." },
    ],
    say: [
      "In “is chewing,” chewing is the main verb and is is the helping verb.",
      "The helping verb comes before the main verb.",
      "Will is a helping verb. It tells that something happens later.",
      "I added has to make “has eaten.”",
    ],
    dir: [
      ["the more important verb", "the verb that shows the real action", "더 중요한 동사"],
      ["has been marked for you", "is done as an example", "예시로 표시되어 있음"],
      ["by adding", "by putting in", "~을 더해서"],
      ["change the main verb if you need to", "fix the main verb so it sounds right", "필요하면 본동사 모양을 바꾸기"],
      ["more than once", "two or more times", "한 번 넘게"],
    ],
    quiz: [
      { q: "*The baby **is sleeping**.* Which is the main verb?", a: "**sleeping**" },
      { q: "*We **will visit** the zoo.* Which is the helping verb?", a: "**will**" },
      { q: "Add a helping verb: *The dog ___ barking.*", a: "**is** (or **was**)" },
      { q: "*She **has finished** her homework.*", a: "helping **has** + main **finished**" },
    ],
    terms: [
      { w: "main verb", say: "메인 버브", en: "the verb that shows the real action", ko: "본동사", story: "**main** = most important, like the **main** dish" },
      { w: "helping verb", say: "헬핑 버브", en: "a verb that helps the main verb (is, has, will …)", ko: "조동사(돕는 동사)", story: "also called an **auxiliary** verb — Latin *auxilium*, “help”" },
    ],
    words: [
      { w: "anteater", say: "앤트이터", pos: "noun", forms: "plural: anteaters", en: "an animal with a long nose and tongue that eats ants", ko: "개미핥기",
        family: "ant + eater = anteater", ex: ["The anteater has no teeth.", "An anteater can smell ants from far away."] },
      { w: "termite", say: "터마이트", pos: "noun", forms: "plural: termites", en: "a small insect that lives in big groups and eats wood", ko: "흰개미",
        ex: ["Termites build tall mounds of dirt.", "Termites can damage wooden houses."] },
      { w: "sniff", say: "스니프", pos: "verb", forms: "sniffs, sniffed", en: "to smell by breathing in quickly through the nose", ko: "킁킁 냄새 맡다",
        ex: ["The puppy sniffed my shoes.", "He sniffed the flowers."] },
      { w: "flick", say: "플릭", pos: "verb", forms: "flicks, flicked", en: "to move something with a quick, light snap", ko: "휙 튕기다",
        ex: ["The horse flicked its tail.", "The anteater flicks its tongue in and out."] },
      { w: "mound", say: "마운드", pos: "noun", forms: "plural: mounds", en: "a small hill or pile of dirt", ko: "언덕, 흙더미",
        ex: ["Ants built a mound in the yard.", "The pitcher stands on the mound in baseball."] },
      { w: "develop", say: "디벨럽", pos: "verb", forms: "develops, developed", en: "to grow or change over time", ko: "발달하다, 생기다",
        family: "develop → development", ex: ["Tadpoles develop into frogs.", "She developed a love of reading."] },
      { w: "devour", say: "디바우어", pos: "verb", forms: "devours, devoured", en: "to eat something quickly and hungrily", ko: "게걸스럽게 먹어 치우다",
        story: "Latin *de* + *vorare* (swallow) — same family as **carnivore**", ex: ["The hungry boys devoured the pizza.", "Anteaters devour thousands of ants."] },
      { w: "escape", say: "이스케이프", pos: "verb", forms: "escapes, escaped", en: "to get away from danger", ko: "탈출하다, 달아나다",
        ex: ["The mouse escaped from the cat.", "Some termites escape into deep tunnels."] },
    ],
    read: {
      title: "Giant Anteaters: Long Noses, Longer Tongues",
      paras: [
        "The **giant anteater** lives in forests and grasslands in Central and South America. It has a long, skinny nose, a bushy tail, and big curved claws. Surprisingly, it has **no teeth** at all!",
        "An anteater finds food with its amazing sense of smell. When it **sniffs** an ant nest or a **termite mound**, it rips it open with its strong claws. Then it **flicks** its long, sticky tongue in and out — up to 150 times a minute!",
        "An anteater never destroys a whole nest. It eats for only a minute or so, then moves on. That way, the ants can rebuild, and the anteater can come back for another meal later.",
      ],
      ko: "큰개미핥기는 중남미 숲과 초원에 살아요. 긴 코와 꼬리, 큰 발톱이 있지만 이빨이 하나도 없어요. 냄새로 개미집을 찾아 발톱으로 뜯고, 1분에 150번까지 끈끈한 혀를 넣었다 뺐다 해요. 개미집을 다 부수지 않고 조금만 먹고 떠나서, 나중에 다시 와서 먹을 수 있어요.",
      fact: "A giant anteater’s tongue can be about **60 centimeters** long — longer than your arm!",
      talk: [
        "Why do you think the anteater leaves the nest after a short time?",
        "What would you do if you had a tongue as long as your arm?",
        "Tell what an anteater will do next using “will” + a main verb.",
      ],
    },
    answers: [
      ["Try It!", "has found → found 동그라미, has 밑줄 / will dig → dig 동그라미, will 밑줄"],
      ["Practice 1~9 (본동사 동그라미 / 조동사 밑줄)", "1 developed / have · 2 find / can · 3 eat / may · 4 flicking / is · 5 flick / can · 6 caught / are · 7 weigh / can · 8 eaten / has · 9 rest / may"],
      ["Apply 10~12 (예시)", "자유 답안 예 — 10 will rip · 11 are running · 12 have escaped"],
      ["Reinforce 퍼즐", "가로 2 CAN · 4 ARE · 6 ARE · 7 WAS · 9 AM · 10 IS / 세로 1 HAVE · 3 HAVE · 5 HAS · 7 WAS · 8 AM"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "giant anteater for kids" },
      { t: "유튜브 검색어", search: "anteater tongue eating ants" },
    ],
  },

  /* ───────────────────────── Lesson 21 ───────────────────────── */
  {
    n: 21, unit: 2, on: true, title: "Modal Auxiliaries", ko: "법조동사(can, may, must 등)", emoji: "🐶", topic: "Animal Shelters", pages: "55~56",
    big: { en: ["Some helping verbs add a special meaning: permission, ability, duty, or possibility.", "These helping verbs are called modal auxiliaries."],
           ko: "can, may, must 같은 조동사는 ‘허락·능력·의무·가능성’ 같은 특별한 뜻을 더해 줘요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "A modal auxiliary sits in front of a main verb and changes **how** we say something.",
          { table: [["Meaning", "Modals", "Example"],
                    ["🙋 permission (you’re allowed)", "may, might", "*May I pet the puppy?*"],
                    ["💪 ability (you are able)", "can, could", "*She **can** swim.*"],
                    ["📋 duty / obligation (you need to)", "should, must", "*You **must** feed your pet.*"],
                    ["🎲 possibility (maybe)", "may, might, could, should, will", "*It **might** rain.*"]] } ],
        ko: "may·might = 허락, can·could = 능력, should·must = 해야 할 일, may·might·could·should·will = 그럴 가능성." },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "The same word can have different jobs! *You **may** go now.* (permission) / *It **may** snow.* (possibility)",
            "After a modal, use the **plain verb**: *She can **swim**.* (not ~~swims~~)" ] } ],
        ko: "같은 may라도 허락일 수도, 가능성일 수도 있어요. 조동사 뒤에는 동사 원래 모양을 써요(can swim)." },
    ],
    say: [
      "Can shows ability. I can ride a bike.",
      "May shows permission. May I come in?",
      "Must shows duty. We must be kind to animals.",
      "Might shows possibility. It might rain later.",
      "After a modal, I use the plain verb.",
    ],
    dir: [
      ["indicate", "show; point out", "나타내다"],
      ["special function", "special job", "특별한 역할"],
      ["the words in parentheses give you a clue", "the words in ( ) are a hint", "괄호 안 말이 힌트"],
      ["permission / ability / obligation / possibility", "allowed / able / must do / maybe", "허락 / 능력 / 의무 / 가능성"],
    ],
    quiz: [
      { q: "*You **must** wear a seat belt.* What does must show?", a: "**obligation** (duty)" },
      { q: "*He **can** play the piano.*", a: "**ability**" },
      { q: "*May I borrow your eraser?*", a: "**permission**" },
      { q: "*Our team **might** win.*", a: "**possibility**" },
    ],
    terms: [
      { w: "modal auxiliary", say: "모들 오그질리어리", en: "a helping verb that adds a special meaning", ko: "법조동사(뜻을 더하는 조동사)", story: "*modal* from **mode** (way); *auxiliary* from Latin *auxilium*, “help”" },
      { w: "permission", say: "퍼미션", en: "being allowed to do something", ko: "허락", story: "Latin *permittere*, “to let go through” → **permit**" },
      { w: "obligation", say: "아블리게이션", en: "something you must do", ko: "의무", story: "Latin *ob* + *ligare* (tie) — you are **tied** to it" },
      { w: "possibility", say: "파서빌러티", en: "something that may happen", ko: "가능성", story: "**possible** → possibility" },
    ],
    words: [
      { w: "shelter", say: "쉘터", pos: "noun", forms: "plural: shelters", en: "a safe place to stay; a place that cares for animals without homes", ko: "보호소, 피난처",
        goes: "animal shelter", ex: ["We adopted our cat from a shelter.", "The bus stop has a shelter from the rain."] },
      { w: "volunteer", say: "발런티어", pos: "noun / verb", en: "a person who helps without being paid", ko: "자원봉사자 / 자원봉사하다",
        story: "Latin *voluntas*, “free will” — you do it because you **want** to", ex: ["Volunteers walk the dogs every day.", "I volunteer at the library."] },
      { w: "adopt", say: "어답트", pos: "verb", forms: "adopts, adopted", en: "to take an animal or child into your family", ko: "입양하다",
        family: "adopt → adoption", ex: ["We want to adopt a puppy.", "They adopted a baby girl."] },
      { w: "veterinarian", say: "베터러네어리언", pos: "noun", forms: "short form: vet", en: "a doctor for animals", ko: "수의사",
        ex: ["The veterinarian checked my dog’s teeth.", "I took my cat to the vet."] },
      { w: "latch", say: "래치", pos: "noun", en: "a small bar that keeps a door or gate closed", ko: "걸쇠, 빗장",
        ex: ["Close the latch on the gate.", "The puppy pushed the latch open."] },
      { w: "qualify", say: "콸러파이", pos: "verb", forms: "qualifies, qualified", en: "to pass a test or have the skills needed", ko: "자격을 얻다",
        ex: ["You must be ten to qualify for this team.", "She qualified for the finals."] },
      { w: "calm", say: "캄", pos: "adjective", en: "quiet and peaceful; not upset", ko: "차분한",
        watch: "The **l** is silent!", opp: "excited, upset", ex: ["Use a calm voice with scared animals.", "The sea was calm today."] },
      { w: "protection", say: "프러텍션", pos: "noun", en: "keeping someone safe from harm", ko: "보호",
        family: "protect → protection → protective", ex: ["A helmet gives protection for your head.", "Dogs need protection from the cold."] },
    ],
    read: {
      title: "A Second Chance at the Animal Shelter",
      paras: [
        "An **animal shelter** is a place for dogs, cats, and other pets that have no home. Some were lost. Some were given up because their families could not care for them anymore. At the shelter, they get food, a warm bed, and medical care.",
        "Many shelters need **volunteers**. Volunteers walk the dogs, play with the kittens, and clean the cages. Kids can often help too, with a grown-up. Before you play with the animals, you may need to learn the rules: use a **calm** voice, move slowly, and wash your hands.",
        "The best day at a shelter is **adoption** day, when an animal goes home with a new family. A pet is a big responsibility. You must feed it, exercise it, and love it every day — but it will love you back!",
      ],
      ko: "동물 보호소는 집이 없는 개·고양이 등이 지내는 곳이에요. 자원봉사자들이 산책을 시키고 놀아 주고 청소를 해요. 동물과 놀 때는 차분한 목소리, 천천히 움직이기, 손 씻기 같은 규칙을 지켜요. 가장 좋은 날은 새 가족에게 입양되는 날이에요. 반려동물은 매일 돌봐야 하는 큰 책임이에요.",
      fact: "In Korea, you can look for pets to adopt on the **animal protection management system** website run by the government (동물보호관리시스템).",
      talk: [
        "What should a new pet owner do every day? Use should or must.",
        "Which animal might you adopt someday? Why?",
        "How could kids help animals at a shelter?",
      ],
    },
    answers: [
      ["Try It!", "동그라미(능력) can · 밑줄(의무) should"],
      ["Practice 1~8 (조동사 / 뜻)", "1 can – ability · 2 May – permission · 3 should – obligation · 4 might – possibility · 5 must – obligation · 6 will – possibility · 7 should – possibility · 8 may – permission"],
      ["Apply 9~15 (예시)", "9 can · 10 should (must) · 11 might (may / could / will) · 12 will (should) · 13 must (should) · 14 may (could) · 15 might (may / will / could)"],
      ["Reinforce", "자유 답안 — 네 문장 모두에 조동사(should, must, can 등)가 들어갔는지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "kids volunteer animal shelter" },
      { t: "유튜브 검색어", search: "how to take care of a puppy for kids" },
    ],
  },

  /* ───────────────────────── Lesson 22 ───────────────────────── */
  {
    n: 22, unit: 2, on: true, title: "Adjectives and Adverbs", ko: "형용사와 부사", emoji: "🦔", topic: "Armadillos", pages: "57~58",
    big: { en: ["An adjective describes a noun or pronoun. It tells what something is like.", "An adverb often ends in -ly. It tells how or how often something is done."],
           ko: "형용사는 명사를 꾸며 ‘어떤’인지, 부사(주로 -ly)는 동사를 꾸며 ‘어떻게·얼마나 자주’인지 알려 줘요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "**Adjectives** paint a picture of a **noun**. They answer *What kind? How many? Which one?*",
          { ex: ["a **hard** shell · **long** claws · **three** bands"] },
          "**Adverbs** tell more about a **verb**. They answer *How? When? How often?* Many end in **-ly**.",
          { ex: ["runs **swiftly** · digs **furiously** · **usually** eats insects"] } ],
        ko: "형용사는 명사를(어떤 껍데기?), 부사는 동사를(어떻게 달려?) 자세히 꾸며 줘요." },
      { h: "🔍 Ask two questions", body: [
          { list: [
            "Does it describe a **thing**? → adjective (*a **smooth** shell*)",
            "Does it describe an **action**? → adverb (*bends **easily***)" ] } ] },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "Not every -ly word is an adverb: *friendly, lovely* are adjectives.",
            "Some adverbs don’t end in -ly: *fast, often, never, very*.",
            "Articles (**a, an, the**) are tiny adjectives, but the book asks you to skip them." ] } ],
        ko: "-ly로 끝나도 friendly는 형용사! fast, often은 -ly가 없어도 부사예요." },
    ],
    say: [
      "Hard is an adjective. It describes the shell.",
      "Swiftly is an adverb. It tells how the armadillo runs.",
      "Usually tells how often.",
      "I made an adverb by adding -ly to quick: quickly.",
    ],
    dir: [
      ["describes how", "tells in what way", "어떻게 하는지 설명하는"],
      ["list all the …", "write every one of them", "모두 적기"],
      ["except for articles", "but not a, an, the", "관사(a, an, the)는 빼고"],
      ["riddle", "a puzzle question", "수수께끼"],
      ["the letters in the circles spell", "put the circled letters together to make a word", "동그라미 글자를 모으면 단어가 됨"],
      ["mystery word", "the secret word", "비밀 단어"],
    ],
    quiz: [
      { q: "*The **tiny** mouse ran **quickly**.* Which is the adverb?", a: "**quickly**" },
      { q: "*She sang **beautifully**.* What does beautifully describe?", a: "**sang** (how she sang)" },
      { q: "Is **friendly** an adjective or an adverb?", a: "**adjective** (a friendly dog)" },
      { q: "Make an adverb from **quiet**.", a: "**quietly**" },
    ],
    terms: [
      { w: "adjective", say: "애직티브", en: "a word that describes a noun", ko: "형용사", story: "Latin *ad* (to) + *iacere* (throw) — a word **thrown onto** a noun" },
      { w: "adverb", say: "애드버브", en: "a word that describes a verb (how, when, how often)", ko: "부사", story: "*ad* (to) + **verb** — a word added **to a verb**!" },
    ],
    words: [
      { w: "armadillo", say: "아르마딜로", pos: "noun", forms: "plural: armadillos", en: "a small animal covered with hard, bony plates", ko: "아르마딜로",
        story: "Spanish — “little armored one”", ex: ["The armadillo dug a hole under the fence.", "Some armadillos can roll into a ball."] },
      { w: "shell", say: "쉘", pos: "noun", forms: "plural: shells", en: "a hard outer cover that protects an animal’s body", ko: "껍데기, 등딱지",
        ex: ["A turtle hides in its shell.", "We found pretty shells on the beach."] },
      { w: "flexible", say: "플렉서블", pos: "adjective", en: "able to bend easily without breaking", ko: "잘 휘어지는, 유연한",
        story: "Latin *flectere*, “to bend”", opp: "stiff", ex: ["Gymnasts are very flexible.", "This ruler is flexible."] },
      { w: "predator", say: "프레더터", pos: "noun", forms: "plural: predators", en: "an animal that hunts other animals for food", ko: "포식자",
        opp: "prey (먹잇감)", ex: ["The coyote is a predator.", "Armadillos run from predators."] },
      { w: "swiftly", say: "스위프틀리", pos: "adverb", en: "very quickly", ko: "재빠르게",
        family: "swift → swiftly", ex: ["The deer ran swiftly into the woods.", "Time passes swiftly on vacation."] },
      { w: "thicket", say: "띠킷", pos: "noun", en: "a group of bushes and small trees growing close together", ko: "덤불",
        family: "thick → thicket", ex: ["The rabbit hid in the thicket.", "We couldn’t walk through the thicket."] },
      { w: "disappointedly", say: "디서포인티들리", pos: "adverb", en: "in a sad way because you didn’t get what you wanted", ko: "실망하여",
        family: "disappoint → disappointed → disappointedly", ex: ["He looked disappointedly at the rain.", "The fox walked away disappointedly."] },
      { w: "leathery", say: "레더리", pos: "adjective", en: "tough and a little bendy, like leather", ko: "가죽 같은",
        family: "leather → leathery", ex: ["The old book had a leathery cover.", "An armadillo’s plates are covered with leathery skin."] },
    ],
    read: {
      title: "Armadillos: Animals in Armor",
      paras: [
        "The word **armadillo** means “little armored one” in Spanish. Its body is covered with **bony** plates, like a knight’s armor. **Flexible** bands of skin between the plates let it bend.",
        "Armadillos have poor eyesight, but they have a **sharp** sense of smell. They can smell insects deep under the ground. Then they dig **furiously** with their long, strong claws. Yum — beetles and ants!",
        "Only one kind, the **nine-banded armadillo**, lives in the United States. When a **predator** comes near, it often jumps straight up in the air to scare it! Most armadillos can’t roll into a ball, but the three-banded armadillo can.",
      ],
      ko: "아르마딜로는 스페인어로 ‘갑옷 입은 작은 동물’이라는 뜻이에요. 뼈판 사이의 유연한 띠 덕분에 몸을 구부릴 수 있어요. 눈은 나쁘지만 냄새를 잘 맡아 땅속 벌레를 찾아 마구 파내요. 미국에는 아홉띠아르마딜로만 사는데, 위험하면 펄쩍 뛰어올라 놀라게 해요. 공처럼 몸을 마는 건 세띠아르마딜로뿐이에요.",
      fact: "To cross a river, an armadillo can hold its breath and **walk on the bottom**, or gulp air to **float** across!",
      talk: [
        "Describe an armadillo with three adjectives.",
        "How does an armadillo dig? Use an adverb.",
        "Which would you rather have: armor like an armadillo or a tongue like an anteater? Why?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 easily (어떻게 휘는지) · 밑줄 hard (껍데기가 어떤지)"],
      ["Practice 1~10", "형용사: bony, inner, leathery, smooth, hard / 부사: usually, swiftly, speedily, silently, disappointedly"],
      ["Apply 11~16 (예시)", "11 mostly (usually) · 12 sharp · 13 thick · 14 long · 15 furiously · 16 usually (mostly)"],
      ["Reinforce 수수께끼", "17 GRUFFLY · 18 QUICKLY · 19 LOUDLY · 20 ANGRILY · 21 QUIETLY — 비밀 단어 FLOAT"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "armadillo facts for kids" },
      { t: "유튜브 검색어", search: "three banded armadillo rolling into a ball" },
    ],
  },

  /* ───────────────────────── Lesson 23 ───────────────────────── */
  {
    n: 23, unit: 2, on: true, title: "Coordinating Conjunctions", ko: "등위접속사(and, or, but)", emoji: "🐟", topic: "Cave Fish", pages: "59~60",
    big: { en: ["And, or, and but are coordinating conjunctions.", "They join words, phrases, or two sentences. Put a comma before the conjunction when you join two sentences."],
           ko: "and, or, but은 단어나 문장을 이어 주는 말이에요. 두 문장을 이을 때는 접속사 앞에 쉼표!" },
    parts: [
      { h: "📖 The rule in my words", body: [
          "Conjunctions are **joining words**, like glue or a bridge. 🌉",
          { table: [["Word", "Job", "Example"],
                    ["**and**", "adds (+)", "*fish **and** frogs*"],
                    ["**or**", "a choice (A? B?)", "*lakes **or** rivers*"],
                    ["**but**", "a difference (😮 but…)", "*small, **but** strong*"]] },
          "When **two whole sentences** are joined, add a **comma** before the conjunction:",
          { ex: ["My cat is small**, but** it runs very fast."] } ],
        ko: "and는 더하기, or는 고르기, but은 반대되는 내용을 이어요. 두 문장을 이을 땐 쉼표를 접속사 앞에 써요." },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "Joining just **words**? No comma needed: *caves and streams*.",
            "Three or more things: *lakes, rivers, and oceans* (commas between items — Lesson 54)." ] } ],
        ko: "단어끼리만 이을 땐 쉼표가 필요 없어요." },
    ],
    say: [
      "And is a coordinating conjunction. It joins caves and streams.",
      "I used but because the two ideas are different.",
      "I put a comma before but because it joins two sentences.",
      "Or shows a choice.",
    ],
    dir: [
      ["connects", "joins", "잇다"],
      ["within a sentence", "inside one sentence", "한 문장 안에서"],
      ["rewrite each pair of sentences as one sentence", "make two sentences into one", "두 문장을 한 문장으로 다시 쓰기"],
      ["draw a line to match", "join the ones that go together", "선을 그어 짝짓기"],
      ["left column / right column", "the list on the left / right side", "왼쪽 줄 / 오른쪽 줄"],
    ],
    quiz: [
      { q: "Join with **but**: *I like milk. My sister does not.*", a: "I like milk**, but** my sister does not." },
      { q: "Join with **or**: *Do you want rice? Do you want noodles?*", a: "Do you want rice **or** noodles?" },
      { q: "Does *cats and dogs* need a comma?", a: "**No** — it joins two words, not two sentences." },
      { q: "Which conjunction shows a choice?", a: "**or**" },
    ],
    terms: [
      { w: "conjunction", say: "컨정크션", en: "a word that joins words or sentences", ko: "접속사", story: "Latin *con* (together) + *iungere* (join) — **join together**. Same family as **junction** (교차로)" },
      { w: "coordinating", say: "코오디네이팅", en: "putting things side by side as equals", ko: "대등하게 잇는 → 등위접속사", story: "*co* (together) + *ordinare* (put in order) — equal partners" },
    ],
    words: [
      { w: "cave", say: "케이브", pos: "noun", forms: "plural: caves", en: "a large hole in the side of a hill or under the ground", ko: "동굴",
        goes: "cave-dweller (동굴에 사는 생물)", ex: ["Bats sleep in caves.", "It was dark inside the cave."] },
      { w: "blind", say: "블라인드", pos: "adjective", en: "not able to see", ko: "눈이 먼",
        ex: ["Many cave fish are blind.", "Guide dogs help blind people."] },
      { w: "underground", say: "언더그라운드", pos: "adjective / adverb", en: "below the surface of the earth", ko: "지하의, 땅속에",
        family: "under + ground", ex: ["Moles live underground.", "Seoul has an underground subway."] },
      { w: "species", say: "스피시즈", pos: "noun", forms: "plural: species (same!)", en: "a group of living things of the same kind", ko: "(생물의) 종",
        ex: ["Scientists found a new species of fish.", "There are many species of cave fish."] },
      { w: "vision", say: "비전", pos: "noun", en: "the ability to see", ko: "시력, 보는 능력",
        story: "Latin *videre*, “to see” → **video**, **visit**", ex: ["Eagles have amazing vision.", "Glasses help my vision."] },
      { w: "pale", say: "페일", pos: "adjective", en: "having very little color; light", ko: "창백한, 옅은",
        ex: ["You look pale. Are you sick?", "The sky was a pale blue."] },
      { w: "adapt", say: "어댑트", pos: "verb", forms: "adapts, adapted", en: "to change to fit a new place or way of life", ko: "적응하다",
        family: "adapt → adaptation", ex: ["Polar bears adapted to the cold.", "New students adapt to their school."] },
      { w: "detect", say: "디텍트", pos: "verb", forms: "detects, detected", en: "to notice or find something", ko: "감지하다, 알아내다",
        family: "detect → detective (탐정)", ex: ["Dogs can detect smells we cannot.", "The alarm detects smoke."] },
    ],
    read: {
      title: "Cave Fish: Living in the Dark",
      paras: [
        "Deep inside some **caves**, there is no light at all. It is darker than the darkest night. Yet some fish live there their whole lives! They are called **cave fish**.",
        "Over a very long time, cave fish **adapted** to the dark. Many lost their eyes because eyes are not useful without light. Many also lost their color, so they look **pale** or pinkish. Pink? That’s their blood showing through thin skin!",
        "How do they find food without **vision**? They have super senses. Special cells along their bodies feel tiny movements in the water, and they can **detect** food by taste and smell. The Mexican blind cave fish is one of the most famous kinds.",
      ],
      ko: "빛이 전혀 없는 깊은 동굴 속에서 평생 사는 물고기가 있어요. 오랜 시간에 걸쳐 어둠에 적응해서 눈이 없어지고 몸 색도 옅어졌어요(분홍빛은 얇은 피부로 피가 비쳐서예요). 대신 몸의 특별한 감각으로 물의 작은 움직임을 느끼고, 맛과 냄새로 먹이를 찾아요.",
      fact: "Scientists study the **Mexican blind cave fish** because its relatives living in rivers still have eyes. Same species, different homes!",
      talk: [
        "Why would a fish in total darkness lose its eyes?",
        "Join two facts about cave fish with but.",
        "Would you like to explore a cave? Why or why not?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 and · 밑줄 but"],
      ["Practice 1~8 (접속사 / 잇는 것)", "1 and – lakes, rivers, oceans · 2 and – caves, underground streams · 3 but – 두 문장 · 4 or – little, no · 5 but – 두 문장 · 6 and – Mexico, Cuba · 7 and – Africa, the United States, Asia · 8 or – chemical means, touch"],
      ["Apply 9~12 (예시)", "예 — 9 or · 10 but (앞에 쉼표) · 11 or · 12 and"],
      ["Reinforce 짝짓기", "13 → 오른쪽 셋째, or · 14 → 오른쪽 첫째, but · 15 → 오른쪽 둘째, and (모두 앞에 쉼표)"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "Mexican blind cave fish for kids" },
      { t: "유튜브 검색어", search: "animals that live in caves for kids" },
    ],
  },

  /* ───────────────────────── Lesson 24 ───────────────────────── */
  {
    n: 24, unit: 2, on: true, title: "Subordinating Conjunctions", ko: "종속접속사", emoji: "🐿️", topic: "Flying Squirrels", pages: "61~62",
    big: { en: ["A subordinating conjunction begins a dependent clause.", "Although, because, if, and when are subordinating conjunctions."],
           ko: "although, because, if, when 같은 종속접속사는 ‘혼자 설 수 없는 부분(종속절)’을 시작해요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "A **complex sentence** has two parts:",
          { list: [
            "an **independent clause** — it makes sense **by itself**: *we stayed inside.*",
            "a **dependent clause** — it **can’t stand alone**. It starts with a subordinating conjunction: ***When** the storm came*… (when what? 🤔)" ] },
          "The conjunction tells **how the two parts are related**:",
          { table: [["Word", "It tells…"], ["because", "why"], ["when, before, after", "when"], ["if, unless", "on what condition"], ["although", "something surprising (even though)"]] } ],
        ko: "복문은 혼자서도 말이 되는 부분 + 혼자서는 말이 안 되는 부분(종속절)으로 이뤄져요. because(왜), when(언제), if(만약), although(~이지만)가 종속절을 시작해요." },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "If the dependent clause comes **first**, put a **comma** after it: ***If** you see one, stay quiet.*",
            "If it comes **last**, usually no comma: *Stay quiet **if** you see one.*",
            "A dependent clause alone is a **fragment**: ~~Because it was dark.~~" ] },
        ],
        ko: "종속절이 앞에 오면 그 뒤에 쉼표, 뒤에 오면 보통 쉼표가 없어요. 종속절만 혼자 쓰면 틀린 문장이에요." },
    ],
    say: [
      "Because begins the dependent clause.",
      "The dependent clause can’t stand alone.",
      "This part makes sense by itself. It is the independent clause.",
      "I put a comma after the clause because it comes first.",
    ],
    dir: [
      ["the part of the sentence that makes sense by itself", "the part that could be its own sentence", "혼자서도 말이 되는 부분"],
      ["draw a box around", "draw a □ around it", "네모 치기"],
      ["dependent clause", "the part that can’t stand alone", "종속절"],
      ["use correct capitalization", "start with a capital letter if it begins the sentence", "대문자를 바르게 쓰기"],
      ["include at least two", "use two or more", "최소 두 개 넣기"],
    ],
    quiz: [
      { q: "*I wore a coat **because** it was cold.* Which is the dependent clause?", a: "**because it was cold**" },
      { q: "Fill in: *___ it rains, we will stay inside.* (if / although)", a: "**If**" },
      { q: "Is *When the bell rang.* a complete sentence?", a: "**No** — it’s a fragment. Add: *When the bell rang, we ran outside.*" },
      { q: "Which word means “even though”?", a: "**although**" },
    ],
    terms: [
      { w: "subordinating conjunction", say: "서보더네이팅 컨정크션", en: "a word that begins a dependent clause (because, if, when, although)", ko: "종속접속사", story: "Latin *sub* (under) + *ordinare* (put in order) — it puts one part **under** the other" },
      { w: "dependent clause", say: "디펜던트 클로즈", en: "a group of words with a subject and verb that can’t stand alone", ko: "종속절", story: "*de* (down) + *pendere* (hang) — it **hangs on** the main part" },
      { w: "complex sentence", say: "컴플렉스 센텐스", en: "a sentence with an independent clause and a dependent clause", ko: "복문", story: "Latin *complexus*, “woven together”" },
    ],
    words: [
      { w: "glide", say: "글라이드", pos: "verb", forms: "glides, glided", en: "to move smoothly through the air without flapping", ko: "미끄러지듯 날다, 활공하다",
        family: "glide → glider", ex: ["The paper plane glided across the room.", "Flying squirrels glide from tree to tree."] },
      { w: "nocturnal", say: "낙터늘", pos: "adjective", en: "active at night and sleeping during the day", ko: "야행성의",
        story: "Latin *nox*, “night”", opp: "diurnal (낮에 활동하는)", ex: ["Owls are nocturnal.", "My hamster is nocturnal, so it runs at night."] },
      { w: "steer", say: "스티어", pos: "verb", forms: "steers, steered", en: "to control which way something goes", ko: "방향을 조종하다",
        ex: ["Dad steered the car into the parking lot.", "A squirrel steers with its legs and tail."] },
      { w: "encounter", say: "인카운터", pos: "verb", forms: "encounters, encountered", en: "to meet something, often by surprise", ko: "(우연히) 마주치다",
        ex: ["We encountered a deer on the trail.", "If you encounter a bear, back away slowly."] },
      { w: "launch", say: "론치", pos: "verb", forms: "launches, launched", en: "to send or throw something up into the air", ko: "발사하다, 몸을 날리다",
        ex: ["They launched the rocket into space.", "The squirrel launched itself off the branch."] },
      { w: "omnivore", say: "암니보어", pos: "noun", forms: "plural: omnivores", en: "an animal that eats both plants and meat", ko: "잡식동물",
        story: "Latin *omnis* (all) + *vorare* (eat) — eats **everything**!", family: "carnivore (육식) · herbivore (초식) · omnivore (잡식)", ex: ["Bears are omnivores.", "People are omnivores too."] },
      { w: "resemble", say: "리젬블", pos: "verb", forms: "resembles, resembled", en: "to look like someone or something", ko: "닮다",
        family: "resemble → resemblance", ex: ["You resemble your mother.", "The cloud resembles a rabbit."] },
      { w: "inspire", say: "인스파이어", pos: "verb", forms: "inspires, inspired", en: "to give someone an idea or make them want to do something", ko: "영감을 주다",
        family: "inspire → inspiration", ex: ["Birds inspired people to build airplanes.", "Her speech inspired me."] },
    ],
    read: {
      title: "Flying Squirrels: Gliders of the Night",
      paras: [
        "**Although** they are called flying squirrels, these animals can’t really fly. They **glide**! A flying squirrel has a stretchy fold of skin between its front and back legs. **When** it jumps from a tree, it spreads its legs, and the skin opens like a parachute.",
        "A flying squirrel **steers** with its legs and uses its fluffy, flat tail like a brake. Some can glide farther than 45 meters — about the length of four buses in a row!",
        "You may never see one **because** flying squirrels are **nocturnal**. They come out at night to eat nuts, seeds, insects, and even bird eggs. People who invented **wingsuits** for skydiving were **inspired** by animals like these.",
      ],
      ko: "날다람쥐는 이름과 달리 진짜로 날지 못하고 ‘활공’해요. 앞다리와 뒷다리 사이의 늘어나는 피부가 낙하산처럼 펼쳐지죠. 다리로 방향을 잡고 납작한 꼬리로 속도를 줄여요. 밤에 활동해서 보기 어렵고, 사람들은 날다람쥐 같은 동물에게서 영감을 얻어 스카이다이빙용 윙슈트를 만들었어요.",
      fact: "Some flying squirrels **glow pink** under ultraviolet (black) light! Scientists only discovered this in 2019.",
      talk: [
        "If you could glide like a flying squirrel, where would you go?",
        "Write a sentence about flying squirrels that starts with “When.”",
        "What other animal could inspire a new invention?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 쉼표 뒤 부분 · 네모 Although"],
      ["Practice 1~8 (종속절 밑줄 / 접속사 동그라미)", "접속사: 1 because · 2 When · 3 If · 4 Although · 5 If · 6 because · 7 If · 8 because — 밑줄: 1·6·8은 접속사부터 문장 끝까지, 2·3·4·5·7은 접속사부터 주절 앞 쉼표까지(5는 마지막 쉼표)"],
      ["Apply 9~14 (예시)", "9 If · 10 unless · 11 Although · 12 When (Before) · 13 because · 14 before"],
      ["Reinforce", "자유 답안 — 종속접속사(because, when, if, although…)로 시작하는 절이 들어간 문장 2개 이상인지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "flying squirrel gliding slow motion" },
      { t: "유튜브 검색어", search: "flying squirrel facts for kids" },
    ],
  },
);
