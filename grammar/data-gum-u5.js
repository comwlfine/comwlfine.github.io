/* GUM Unit 5 · Mechanics (Lesson 49~54) — 주제: 컴퓨터. 형식은 data-gum.js 맨 위 주석 참고. */
window.GUM.lessons.push(
  /* ───────────────────────── Lesson 49 ───────────────────────── */
  {
    n: 49, unit: 5, on: true, title: "Proper Nouns and Titles of Respect", ko: "고유명사와 존칭", emoji: "🏫", topic: "A School Website", pages: "135~136",
    big: { en: ["Capitalize all the important words in proper nouns.", "Titles of respect before a name, like President or Coach, are capitalized too."],
           ko: "고유명사의 중요한 단어는 모두 대문자로 써요. 이름 앞의 존칭(President, Coach)도 대문자예요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          { table: [["common noun (small letter)", "proper noun (capital letters)"],
                    ["a school", "**H**aneul **E**lementary **S**chool"], ["a team", "the **H**aneul **T**igers"], ["a park", "**S**eoul **F**orest **P**ark"], ["a holiday", "**C**hildren’s **D**ay"], ["a coach", "**C**oach **L**im"]] },
          "A **title of respect** is a word that shows respect, used **before** a name: *President Lincoln, Coach Kim, Principal Han, Doctor Lee*." ],
        ko: "학교·팀·공원·명절의 진짜 이름은 중요한 단어마다 대문자. 이름 앞에 붙는 존칭도 대문자예요." },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "Without a name, a title is a common noun: *Our **coach** is kind.* but *Our team loves **Coach** Lim.*",
            "Don’t capitalize ordinary words just because they seem important: ~~our School Librarian~~ → *our school librarian*" ] } ],
        ko: "이름 없이 쓰인 coach, principal은 소문자! 그냥 중요해 보인다고 대문자로 쓰지 않아요." },
    ],
    say: [
      "Haneul Elementary School is a proper noun, so I capitalize each important word.",
      "Coach is a title of respect before her name.",
      "School is a common noun here, so it stays lowercase.",
      "I drew a line through the capital letter that should be small.",
    ],
    dir: [
      ["draw a line through", "cross it out with a line —", "줄을 그어 지우기"],
      ["uppercase letters that should be lowercase", "capital letters that should be small", "소문자여야 할 대문자"],
      ["address the package", "write the name and address on it", "소포에 주소 쓰기"],
      ["organizations", "groups, clubs, or companies", "단체, 조직"],
    ],
    quiz: [
      { q: "Fix it: *We visited lotte world in seoul.*", a: "We visited **L**otte **W**orld in **S**eoul." },
      { q: "*Our ___ is Mr. Park.* (Principal / principal)", a: "**principal** — no name right after it" },
      { q: "*We said hello to ___ Han.* (Coach / coach)", a: "**Coach** — title before a name" },
      { q: "Fix it: *I love my Science Class.*", a: "I love my **s**cience **c**lass." },
    ],
    terms: [
      { w: "title of respect", say: "타이틀 어브 리스펙트", en: "a word like President, Coach, or Doctor used before a name", ko: "존칭", story: "Latin *titulus*, “label” + *respectus*, “looking back at” (with honor)" },
      { w: "capitalize", say: "캐피털라이즈", en: "to write with a capital (uppercase) letter", ko: "대문자로 쓰다", story: "Latin *caput*, “head”" },
    ],
    words: [
      { w: "website", say: "웹사이트", pos: "noun", forms: "plural: websites", en: "a group of pages on the Internet", ko: "웹사이트",
        family: "web + site", ex: ["Our school has a new website.", "Check the website for the lunch menu."] },
      { w: "librarian", say: "라이브레어리언", pos: "noun", en: "a person who works in a library", ko: "사서",
        family: "library → librarian", ex: ["The librarian helped me find a book.", "Our librarian loves mysteries."] },
      { w: "redesign", say: "리디자인", pos: "verb", forms: "redesigns, redesigned", en: "to design something again in a new way", ko: "다시 디자인하다",
        family: "re (again) + design", ex: ["They redesigned the playground.", "She is redesigning the website."] },
      { w: "caption", say: "캡션", pos: "noun", forms: "plural: captions", en: "words under a picture that tell about it", ko: "(사진) 설명 글",
        ex: ["Write a caption for your photo.", "The caption says “Our Field Trip.”"] },
      { w: "interactive", say: "인터랙티브", pos: "adjective", en: "letting you click, touch, or do things, not just look", ko: "상호작용하는",
        family: "inter (between) + active", ex: ["The museum has an interactive map.", "This interactive game teaches math."] },
      { w: "download", say: "다운로드", pos: "verb / noun", en: "to copy something from the Internet onto your device", ko: "내려받다",
        opp: "upload (올리다)", ex: ["Mom downloaded the app.", "The download took two minutes."] },
    ],
    read: {
      title: "How a Website Is Made",
      paras: [
        "A **website** is a group of pages you can visit on the Internet. Every website lives on a computer called a **server**, which sends the pages to your phone or computer when you ask for them.",
        "Websites are written in a special code called **HTML**. The code tells the computer what to show: “Put a big title here. Put a photo there. Make this word a link.” Another code, called **CSS**, decides the colors and fonts.",
        "Even this homework app is a small website! Its pages were written in HTML, and they live on a server called **GitHub Pages**. When you tap a button, a third kind of code, **JavaScript**, makes things happen.",
      ],
      ko: "웹사이트는 인터넷에서 볼 수 있는 페이지 모음이고, ‘서버’라는 컴퓨터에 있다가 요청하면 내 기기로 보내져요. 페이지는 HTML이라는 코드로 쓰고, 색과 글꼴은 CSS, 버튼을 누르면 일어나는 일은 JavaScript가 정해요. 사실 이 숙제 앱도 작은 웹사이트랍니다!",
      fact: "The very first website was made in **1991** by Tim Berners-Lee. It’s still online today!",
      talk: [
        "If you made a website for your school, what pages would it have?",
        "Write the name of your school with correct capital letters.",
        "Why do you think captions are helpful on photos?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 César Chávez Lions, Greenville, Bower · 밑줄 Coach"],
      ["Practice 1~10 (대문자로 / 소문자로)", "1 Franklin Elementary School 대문자, School Librarian → school librarian · 2 Lakemont 대문자, School → school · 3 May Day · 4 Field → field, American Pioneer Museum · 5 Principal Fong · 6 Softball → softball, Franklin Jaguars · 7 Coach Seyoum, Photos → photos · 8 English · 9 Places → places, Pine Ridge Park · 10 Downtown → downtown, Blue Creek Way"],
      ["Apply 11~14", "11 Toshi · 12 Worker Bee Computers · 13 Dayton, Ohio · 14 Alice Green"],
      ["Reinforce", "자유 답안 — 이름·학교·도시 등 고유명사를 대문자로 썼는지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "how websites work for kids" },
      { t: "유튜브 검색어", search: "what is HTML for kids" },
    ],
  },

  /* ───────────────────────── Lesson 50 ───────────────────────── */
  {
    n: 50, unit: 5, on: true, title: "Abbreviations and Initials", ko: "약어와 이니셜", emoji: "🤖", topic: "Robots", pages: "137~138",
    big: { en: ["An abbreviation is a short form of a word. It usually begins with a capital letter and ends with a period.", "An initial is a capital letter with a period that stands for a name."],
           ko: "약어는 단어를 줄인 말로 보통 대문자로 시작해 마침표로 끝나요. 이니셜은 이름 대신 쓰는 대문자 + 마침표예요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          { table: [["Long", "Abbreviation"], ["Mister", "**Mr.**"], ["Mistress (married woman)", "**Mrs.**"], ["(any woman)", "**Ms.**"], ["Doctor", "**Dr.**"], ["Street / Avenue / Road", "**St. / Ave. / Rd.**"], ["United States", "**U.S.**"]] },
          "An **initial** stands for a name: *John **F.** Kennedy* (F. = Fitzgerald) · ***J. K.** Rowling*." ],
        ko: "Mr., Mrs., Ms., Dr.처럼 대문자로 시작하고 마침표로 끝나요. J. K. Rowling의 J.와 K.는 이름의 첫 글자(이니셜)예요." },
      { h: "⚠️ Watch out!", body: [
          { list: [
            "Only the **first** letter is capital: ~~DR.~~, ~~mR.~~ → **Dr.**, **Mr.**",
            "Don’t forget the period: ~~Mr Kim~~ → **Mr. Kim**",
            "Initials are always capital letters with a period: ~~a.v. briggs~~ → **A. V. Briggs**" ] } ],
        ko: "첫 글자만 대문자, 끝에 마침표 꼭! 이니셜은 대문자 + 마침표." },
    ],
    say: [
      "Dr. is the abbreviation for Doctor.",
      "M. is an initial. It stands for a middle name.",
      "An abbreviation ends with a period.",
      "Only the first letter is uppercase.",
    ],
    dir: [
      ["a short way to write", "an abbreviation", "줄여 쓰는 방법"],
      ["each letter that stands for a name", "initials", "이름을 나타내는 글자(이니셜)"],
      ["add periods where they are needed", "put . where it belongs", "필요한 곳에 마침표 넣기"],
      ["sign the letter with your title", "write Dr., Mr., or Ms. before your name at the end", "존칭을 붙여 서명하기"],
    ],
    quiz: [
      { q: "Abbreviate: **doctor sam lee**", a: "**Dr. Sam Lee**" },
      { q: "Fix it: *mr. Kim lives on Oak st*", a: "**Mr.** Kim lives on Oak **St.**" },
      { q: "Write with initials: **Jung Hoon Park** → __ __ Park", a: "**J. H. Park**" },
      { q: "Fix it: *DR. Brown*", a: "**Dr.** Brown" },
    ],
    terms: [
      { w: "abbreviation", say: "어브리비에이션", en: "a short form of a word", ko: "약어", story: "Latin *ad* + *brevis* (short) — like **brief**" },
      { w: "initial", say: "이니셜", en: "the first letter of a name, with a period", ko: "이니셜, 머리글자", story: "Latin *initium*, “beginning”" },
    ],
    words: [
      { w: "robot", say: "로우밧", pos: "noun", forms: "plural: robots", en: "a machine that can do jobs by itself", ko: "로봇",
        story: "Czech *robota*, “hard work” — first used in a 1920 play", ex: ["The robot vacuums the floor.", "Robots build cars in factories."] },
      { w: "engineer", say: "엔지니어", pos: "noun", forms: "plural: engineers", en: "a person who designs and builds machines, bridges, or computers", ko: "기술자, 엔지니어",
        family: "engine → engineer → engineering", ex: ["Engineers designed the new bridge.", "She wants to be a robot engineer."] },
      { w: "factory", say: "팩터리", pos: "noun", forms: "plural: factories", en: "a building where things are made with machines", ko: "공장",
        ex: ["Cars are made in a factory.", "The factory makes chocolate."] },
      { w: "crater", say: "크레이터", pos: "noun", en: "a big, bowl-shaped hole, like on the Moon or in a volcano", ko: "분화구",
        ex: ["The Moon has many craters.", "A robot explored the volcano’s crater."] },
      { w: "identical", say: "아이덴티컬", pos: "adjective", en: "exactly the same", ko: "똑같은",
        family: "identity → identical", ex: ["My cousins are identical twins.", "These two keys look identical."] },
      { w: "explore", say: "익스플로어", pos: "verb", forms: "explores, explored", en: "to travel around a place to learn about it", ko: "탐사하다",
        ex: ["Rovers explore the surface of Mars.", "Let’s explore the cave."] },
    ],
    read: {
      title: "Robots: Helpers Made of Metal",
      paras: [
        "The word **robot** first appeared in a play from 1920. It comes from a Czech word meaning **“hard work.”** That’s a good name, because robots do jobs that are boring, heavy, or dangerous for people.",
        "In 1961, the first robot arm went to work in a car **factory**. Today, robots weld cars, pack boxes, and even help doctors with surgery. At home, a little robot might vacuum your floor!",
        "Robots can also go where humans can’t. Robot **rovers** have rolled across Mars for years, sending back photos and testing rocks. Other robots dive deep under the sea or climb into volcano **craters**.",
      ],
      ko: "‘로봇’이라는 말은 1920년 연극에서 처음 나왔고, 체코어로 ‘힘든 일’이라는 뜻이에요. 1961년 최초의 로봇 팔이 자동차 공장에서 일을 시작했고, 지금은 로봇이 포장·용접·수술 보조·청소까지 해요. 화성 탐사 로버처럼 사람이 갈 수 없는 화성, 깊은 바다, 화산 분화구도 탐사해요.",
      fact: "A Mars rover named **Opportunity** was planned to work for 90 days, but it kept going for almost **15 years**!",
      talk: [
        "What job would you give a robot at home?",
        "Invent a robot scientist and write his or her name with a title and an initial (like Dr. M. Kim).",
        "Should robots do everything for people? Why or why not?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 Dr. · 네모 Mr. · 밑줄 M., R."],
      ["Practice 1~8", "1 Mr. · 2 Mr. George C. Devol · 3 Dr. · 4 Dr. L. Whittaker · 5 U.S. · 6 Mrs. Ellen R. Mayes · 7 Mr. · 8 Mr. Gobbledust, St."],
      ["Apply 9~15", "9 Mrs. Margaret W. May · 10 Dr. Leroy Haggins · 11 Mr. E. C. Hui · 12 Ms. Zoila Hidalgo · 13 Mrs. Angela A. Capelli · 14 Dr. A. V. Briggs · 15 Mr. Everett Castle"],
      ["Reinforce", "자유 답안 — Dear Dr. Wise, / 주소 / Sincerely, + 존칭·이니셜 서명 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "Mars rover for kids" },
      { t: "유튜브 검색어", search: "robots for kids how they work" },
    ],
  },

  /* ───────────────────────── Lesson 51 ───────────────────────── */
  {
    n: 51, unit: 5, on: true, title: "More Proper Nouns", ko: "고유명사(지명·명절·회사·상품 이름)", emoji: "💻", topic: "Silicon Valley", pages: "139~140",
    big: { en: ["Capitalize each important word in the names of places, holidays, important events, companies, and products."],
           ko: "지명, 명절, 중요한 사건, 회사, 상품 이름의 중요한 단어는 모두 대문자로 써요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          { table: [["Kind", "Examples"],
                    ["places", "**S**anta **C**lara **V**alley, **P**alo **A**lto, **P**age **M**ill **R**oad"],
                    ["holidays", "**N**ew **Y**ear’s **D**ay, **M**emorial **D**ay, **C**huseok"],
                    ["events", "**W**orld **W**ar **II**, the **O**lympics"],
                    ["companies", "**A**pple, **G**oogle, **S**amsung"],
                    ["products", "**M**acintosh, **G**alaxy"]] } ],
        ko: "장소·명절·사건·회사·상품의 이름은 고유명사라서 대문자로 시작해요." },
      { h: "⚠️ Watch out!", body: [
          "Words like **company, product, war, road, valley** are common nouns when they’re not part of a name: *a technology **company*** · *Apple is a **company**.*" ],
        ko: "company, product 같은 일반 단어는 이름의 일부가 아니면 소문자예요." },
    ],
    say: [
      "Palo Alto is the name of a place, so I capitalize it.",
      "Apple is the name of a company.",
      "Company is a common noun here.",
      "Memorial Day is a holiday, so both words are capitalized.",
    ],
    dir: [
      ["the names of places", "names of cities, streets, valleys…", "장소 이름"],
      ["the names of companies", "names of businesses", "회사 이름"],
      ["capitalize each important word", "start each important word with a capital", "중요한 단어마다 대문자"],
      ["include at least one place name and one product name", "use one or more of each", "장소 이름과 상품 이름을 하나 이상 넣기"],
    ],
    quiz: [
      { q: "Fix it: *We went to busan on chuseok.*", a: "We went to **B**usan on **C**huseok." },
      { q: "Fix it: *samsung is a big Company.*", a: "**S**amsung is a big **c**ompany." },
      { q: "Proper or common? **valley**", a: "**common** (but **Silicon Valley** is proper)" },
      { q: "Fix it: *the olympics were in pyeongchang.*", a: "The **O**lympics were in **P**yeongchang." },
    ],
    terms: [
      { w: "proper noun", say: "프라퍼 나운", en: "the special name of one person, place, or thing", ko: "고유명사", story: "Latin *proprius*, “one’s own”" },
      { w: "geographic", say: "지어그래픽", en: "about places on Earth", ko: "지리의", story: "Greek *geo* (earth) + *graphein* (write)" },
    ],
    words: [
      { w: "technology", say: "테크날러지", pos: "noun", en: "the use of science to make useful machines and tools", ko: "기술, 과학 기술",
        story: "Greek *tekhne* (skill, art) + *-logy* (study)", ex: ["Phones are amazing technology.", "She works at a technology company."] },
      { w: "garage", say: "거라지", pos: "noun", en: "a building or room where a car is kept", ko: "차고",
        ex: ["Dad parked the car in the garage.", "Some big companies started in a garage!"] },
      { w: "engineer", say: "엔지니어", pos: "noun", forms: "plural: engineers", en: "a person who designs machines or computers", ko: "엔지니어",
        ex: ["Two engineers built a sound machine.", "Engineers solve problems."] },
      { w: "microchip", say: "마이크로칩", pos: "noun", forms: "plural: microchips", en: "a tiny piece of silicon that makes a computer work", ko: "마이크로칩",
        family: "micro (very small) + chip", ex: ["Every phone has microchips inside.", "Microchips are made from silicon."] },
      { w: "product", say: "프라덕트", pos: "noun", forms: "plural: products", en: "something that is made to be sold", ko: "제품, 상품",
        family: "produce → product → production", ex: ["This store sells many products.", "Their first product was a speaker."] },
      { w: "innovator", say: "이너베이터", pos: "noun", forms: "plural: innovators", en: "a person who thinks of new ideas or new ways to do things", ko: "혁신가",
        story: "Latin *novus*, “new”", family: "innovate → innovation → innovator", ex: ["Innovators changed how we live.", "She is a young innovator."] },
    ],
    read: {
      title: "Silicon Valley: Where Computers Grew Up",
      paras: [
        "In northern California, there is an area called **Silicon Valley**. It got its nickname from **silicon**, a material made from sand that is used to make computer **microchips**.",
        "In 1939, two friends, **Bill Hewlett** and **Dave Packard**, started a company in a small **garage** in Palo Alto. Their company, **HP**, grew huge. Today that garage is called the “birthplace of Silicon Valley.” Later, **Apple** also began in a garage, in 1976!",
        "Now Silicon Valley is home to many famous **technology** companies, like Google and Apple. Korea has its own tech center too: **판교 테크노밸리 (Pangyo Techno Valley)**, where many game and Internet companies work.",
      ],
      ko: "캘리포니아 북부의 실리콘밸리는 컴퓨터 칩을 만드는 재료 ‘실리콘(모래로 만든 물질)’에서 이름이 왔어요. 1939년 휴렛과 패커드가 팰로앨토의 작은 차고에서 HP를 세웠고, 그 차고는 ‘실리콘밸리의 탄생지’라 불려요. 애플도 1976년 차고에서 시작했어요. 한국에는 판교 테크노밸리가 있어요.",
      fact: "A microchip smaller than your fingernail can hold **billions** of tiny switches called transistors!",
      talk: [
        "If you started a company in a garage, what would you make?",
        "Write the names of two companies and one product with correct capital letters.",
        "Why do you think many tech companies started small?",
      ],
    },
    answers: [
      ["Try It!", "밑줄(장소) Silicon Valley, California · 동그라미(회사) Hewlett Packard, Apple"],
      ["Practice 1~10 (대문자로 써야 할 것)", "1 Santa Clara Valley, Palo Alto, San Jose · 2 Bill Hewlett, Dave Packard, Palo Alto, New Year’s Day · 3 Walt Disney Productions · 4 Hewlett Packard, Naval Research Laboratory, World War (II) · 5 Memorial Day, Veterans Day · 6 Page Mill Road · 7 Hewlett Packard’s · 8 Hewlett Packard, Santa Clara Valley, Apple, Yahoo, Google · 9 Apple, Macintosh · 10 Robert Noyce, Palo Alto (technology company, product, company 등은 소문자 그대로)"],
      ["Apply 11~16", "자유 답안 — 회사·장소·상품·명절 이름을 대문자로 썼는지 확인"],
      ["Reinforce", "자유 답안 — 장소 이름 1개, 상품 이름 1개 이상, 대문자 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "how are microchips made for kids" },
      { t: "유튜브 검색어", search: "HP garage birthplace of Silicon Valley" },
    ],
  },

  /* ───────────────────────── Lesson 52 ───────────────────────── */
  {
    n: 52, unit: 5, on: true, title: "Titles", ko: "제목 표기법", emoji: "🎬", topic: "Computer Animation", pages: "141~142",
    big: { en: ["Underline (or italicize) book and movie titles.", "Put quotation marks around titles of songs, poems, and stories.", "Capitalize the first word, the last word, and all important words."],
           ko: "책·영화 제목은 밑줄(또는 기울임), 노래·시·이야기 제목은 따옴표. 첫 단어, 마지막 단어, 중요한 단어는 대문자예요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          { table: [["Kind", "How to write it", "Example"],
                    ["book, movie (big works)", "underline (handwriting) or *italics* (computer)", "*Toy Story* · *Jurassic Park*"],
                    ["song, poem, story (small works)", "“quotation marks”", "“Circle of Life”"]] },
          "Capital letters in titles:",
          { list: ["**Always**: the first word, the last word, and important words (nouns, verbs, adjectives…).", "**Always**: *is, are, was, were* (they’re verbs!).", "**Not** (unless first or last): *a, an, the, and, to, on, or, of*."] },
          { ex: ["**T**he **L**ion **K**ing · **A** **S**tudy in **S**carlet · **J**ourney to the **C**enter of the **E**arth"] } ],
        ko: "큰 작품(책·영화)은 밑줄, 작은 작품(노래·시)은 따옴표. a, the, and, of 같은 작은 단어는 처음이나 끝이 아니면 소문자예요." },
    ],
    say: [
      "Toy Story is a movie title, so I underline it.",
      "I put quotation marks around the song title.",
      "The is the first word, so it is capitalized.",
      "Of is a small word, so it stays lowercase.",
    ],
    dir: [
      ["underline each book title or movie title", "draw a line under book and movie names", "책·영화 제목에 밑줄"],
      ["add quotation marks around", "put “ ” around", "따옴표로 감싸기"],
      ["invent a … title", "make up a name for a book or movie", "제목 지어내기"],
      ["write it correctly", "use the right capitals and marks", "바르게 쓰기"],
    ],
    quiz: [
      { q: "Write correctly: **the cat in the hat** (book)", a: "*The Cat in the Hat* (underline it when you write by hand)" },
      { q: "Song or movie? How do you write **let it go**?", a: "It’s a song → “Let It Go”" },
      { q: "Capitalize: **a wrinkle in time**", a: "**A** **W**rinkle in **T**ime" },
      { q: "Should *is* be capitalized in a title?", a: "**Yes** — *The Sky **Is** Falling*" },
    ],
    terms: [
      { w: "title", say: "타이틀", en: "the name of a book, movie, song, poem, or story", ko: "제목", story: "Latin *titulus*, “label”" },
      { w: "quotation marks", say: "쿼테이션 막스", en: "the marks “ ” used around exact words or small titles", ko: "따옴표", story: "Latin *quotare*, “to number (passages)”" },
    ],
    words: [
      { w: "animation", say: "애너메이션", pos: "noun", en: "moving pictures made from drawings or computer images", ko: "애니메이션",
        story: "Latin *anima*, “breath, life” — to bring pictures **to life**", family: "animate → animator → animation", ex: ["I love watching animation.", "Computer animation looks so real."] },
      { w: "animator", say: "애너메이터", pos: "noun", forms: "plural: animators", en: "an artist who makes animation", ko: "애니메이터",
        ex: ["Animators drew every frame.", "She wants to be an animator."] },
      { w: "realistic", say: "리얼리스틱", pos: "adjective", en: "looking or seeming real", ko: "사실적인, 진짜 같은",
        family: "real → realistic", ex: ["The dinosaurs looked realistic.", "That painting is very realistic."] },
      { w: "inspire", say: "인스파이어", pos: "verb", forms: "inspires, inspired", en: "to give someone an idea", ko: "영감을 주다",
        ex: ["The book inspired a movie.", "My teacher inspires me."] },
      { w: "stampede", say: "스탬피드", pos: "noun", en: "a sudden rush of many scared animals running together", ko: "(동물들의) 우르르 달아남",
        ex: ["The buffalo stampede shook the ground.", "There was a stampede in the movie."] },
      { w: "lifelike", say: "라이프라이크", pos: "adjective", en: "looking alive", ko: "살아 있는 것 같은",
        family: "life + like", ex: ["The robot dog is lifelike.", "Clay figures can look lifelike."] },
    ],
    read: {
      title: "How Movies Come to Life",
      paras: [
        "A movie doesn’t really move. It’s a lot of still pictures, called **frames**, shown very fast — usually **24 frames every second**. Your brain blends them together, so they seem to move!",
        "Long ago, **animators** drew every frame by hand. Some films used clay figures that were moved a tiny bit for each photo. This is called **stop-motion**, and it takes a very, very long time.",
        "In 1995, ***Toy Story*** became the first full-length movie made completely on computers. Now computer **animation** can make dinosaurs, dragons, and talking animals look amazingly **realistic**.",
      ],
      ko: "영화는 사실 ‘프레임’이라는 멈춘 그림을 1초에 보통 24장씩 빠르게 보여 주는 거예요. 뇌가 이어 붙여서 움직이는 것처럼 보이죠. 옛날엔 애니메이터가 한 장씩 손으로 그리거나, 점토 인형을 조금씩 움직여 찍었어요(스톱모션). 1995년 <토이 스토리>가 처음으로 전부 컴퓨터로 만든 장편 영화가 되었어요.",
      fact: "You can make your own animation with a **flip book**: draw a stick figure on the corner of each page, change it a little each time, and flip!",
      talk: [
        "What is your favorite movie? Write its title correctly.",
        "Make up a title for a book about your life.",
        "Would you rather draw animation by hand or on a computer? Why?",
      ],
    },
    answers: [
      ["Try It!", "밑줄 Young Sherlock Holmes · 동그라미 a, s, s (A Study in Scarlet)"],
      ["Practice 1~8", "1 Tron 밑줄 (t) · 2 Jurassic Park 밑줄 (j, p) · 3 Journey to the Center of the Earth 밑줄 (j, c) · 4 The Lion King 밑줄 (t, l, k) · 5 “Circle of Life” 따옴표 (c, l) · 6 A Grand Day Out 밑줄 (a, g, d, o) · 7 Toy Story 밑줄 (t, s) · 8 Shrek 밑줄 (s)"],
      ["Apply 9~13", "자유 답안 — 지어낸 책·영화 제목에 밑줄, 첫 단어·중요 단어 대문자 확인"],
      ["Reinforce", "자유 답안 — 제목을 바르게 썼는지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "how animation works for kids" },
      { t: "유튜브 검색어", search: "how to make a flip book" },
    ],
  },

  /* ───────────────────────── Lesson 53 ───────────────────────── */
  {
    n: 53, unit: 5, on: true, title: "Possessive Nouns and Contractions", ko: "소유격 명사와 축약형", emoji: "📧", topic: "The Internet and E-mail", pages: "143~144",
    big: { en: ["A possessive noun shows ownership: add ’s to one (Mrs. Turner’s), add ’ after s for many (my parents’).", "In a contraction, the apostrophe takes the place of missing letters (I am → I’m)."],
           ko: "소유격은 하나면 ’s, s로 끝나는 여럿이면 ’만 붙여요. 축약형의 ’는 빠진 글자 자리예요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "The apostrophe **’** has two jobs:",
          { table: [["Job", "Rule", "Example"],
                    ["🔑 owning", "one owner: **’s**", "my brother**’s** e-mail"],
                    ["", "many owners ending in s: **s’**", "my cousins**’** game"],
                    ["", "many owners not ending in s: **’s**", "the women**’s** computers · people**’s**"],
                    ["✂️ missing letters", "contraction", "I am → I**’**m · does not → doesn**’**t · is not → isn**’**t"]] } ],
        ko: "아포스트로피는 ‘누구의 것’과 ‘빠진 글자’ 두 가지 일을 해요." },
      { h: "⚠️ Watch out!", body: [
          { list: ["Plurals without owning need **no** apostrophe: *I have two computer**s**.* (not ~~computer’s~~)", "*its* (owning) vs. *it’s* (it is) · *your* vs. *you’re* · *their* vs. *they’re* (Unit 3!)"] } ],
        ko: "그냥 여럿일 때는 아포스트로피가 필요 없어요(computers)." },
    ],
    say: [
      "Aunt’s shows that the computer belongs to my aunt.",
      "Cousins’ is plural, so the apostrophe goes after the s.",
      "She’s is a contraction of she is.",
      "The apostrophe takes the place of the missing letter.",
    ],
    dir: [
      ["stands for a missing letter", "shows a letter was taken out", "빠진 글자를 나타내는"],
      ["shows ownership", "shows who owns something", "소유를 나타내는"],
      ["rewrite … as a contraction or a phrase that includes a possessive noun", "make it shorter with ’", "축약형이나 소유격으로 다시 쓰기"],
      ["on a separate sheet of paper", "on another piece of paper", "다른 종이에"],
    ],
    quiz: [
      { q: "The toy of the dog → the ___ toy", a: "the **dog’s** toy" },
      { q: "The room of my sisters → my ___ room", a: "my **sisters’** room" },
      { q: "the books of the children → the ___ books", a: "the **children’s** books" },
      { q: "Contraction of **we are**?", a: "**we’re**" },
    ],
    terms: [
      { w: "possessive noun", say: "퍼제시브 나운", en: "a noun that shows who owns something", ko: "소유격 명사", story: "Latin *possidere*, “to own”" },
      { w: "apostrophe", say: "어파스트러피", en: "the mark ’", ko: "아포스트로피", story: "Greek *apostrophos*, “turning away”" },
    ],
    words: [
      { w: "Internet", say: "인터넷", pos: "proper noun", en: "the huge network that connects computers all over the world", ko: "인터넷",
        story: "*inter* (between) + *net* — a net **between** computers", ex: ["We looked it up on the Internet.", "The Internet connects people everywhere."] },
      { w: "e-mail", say: "이메일", pos: "noun / verb", en: "a message sent by computer / to send one", ko: "이메일 / 이메일을 보내다",
        story: "short for **electronic mail**", ex: ["I got an e-mail from Grandma.", "Please e-mail me the photo."] },
      { w: "connection", say: "커넥션", pos: "noun", en: "a link between two things", ko: "연결",
        family: "connect → connection", ex: ["The Wi-Fi connection is slow.", "There is a connection between sleep and health."] },
      { w: "wireless", say: "와이어리스", pos: "adjective", en: "working without wires", ko: "무선의",
        family: "wire + less", ex: ["My headphones are wireless.", "Wi-Fi is a wireless connection."] },
      { w: "upload", say: "업로드", pos: "verb", forms: "uploads, uploaded", en: "to send a file from your device to the Internet", ko: "올리다, 업로드하다",
        opp: "download", ex: ["She’s uploading family photos.", "Upload your homework to the class page."] },
      { w: "regularly", say: "레귤러리", pos: "adverb", en: "often and at the same times", ko: "규칙적으로, 정기적으로",
        family: "regular → regularly", ex: ["I brush my teeth regularly.", "Many people use the Internet regularly."] },
    ],
    read: {
      title: "The Internet: A Net Around the World",
      paras: [
        "The **Internet** is a giant network that links billions of computers and phones. Information travels through cables under the ground and the ocean, and through the air as **wireless** signals — often in less than a second!",
        "One of the first things people did on the Internet was send **e-mail**. Every e-mail address has an **@** sign, which means “at.” In Korea, people call it 골뱅이 because it looks like a little sea snail!",
        "The Internet is great for learning and keeping in touch, but stay safe: never share your **password**, don’t talk to strangers online, and tell a grown-up if something makes you feel uncomfortable.",
      ],
      ko: "인터넷은 전 세계 수십억 대의 컴퓨터와 휴대폰을 잇는 거대한 그물이에요. 정보는 땅속과 바닷속 케이블, 무선 신호로 순식간에 오가요. 이메일 주소의 @는 ‘at’이라는 뜻인데, 한국에서는 생김새 때문에 ‘골뱅이’라고 불러요. 비밀번호는 절대 알려 주지 말고, 모르는 사람과 대화하지 말고, 불편한 일이 생기면 어른께 말해요.",
      fact: "Most of the Internet’s information travels through **cables under the ocean** — not through satellites!",
      talk: [
        "Write an e-mail to a friend with one possessive noun and one contraction.",
        "What are three rules for staying safe online?",
        "Why do you think the @ sign means “at”?",
      ],
    },
    answers: [
      ["Try It!", "동그라미 She’s · 밑줄 aunt’s, cousins’"],
      ["Practice 1~8", "1 people’s · 2 It’s · 3 They’re · 4 computer’s · 5 library’s · 6 don’t · 7 groups’ · 8 you’re"],
      ["Apply 9~16", "9 my brother’s e-mail · 10 He’s · 11 his friends’ computer · 12 I’m · 13 doesn’t · 14 Isn’t · 15 My sister’s computer · 16 My sister’s e-mail address"],
      ["Reinforce", "자유 답안 — 소유격 명사 1개, 축약형 1개 이상 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "how does the internet work for kids" },
      { t: "유튜브 검색어", search: "internet safety for kids" },
    ],
  },

  /* ───────────────────────── Lesson 54 ───────────────────────── */
  {
    n: 54, unit: 5, on: true, title: "Commas in a Series", ko: "나열할 때 쉼표", emoji: "🎮", topic: "Multimedia Games", pages: "145~146",
    big: { en: ["A series is a list of three or more words or phrases.", "Use commas to separate the items. The last comma goes before and or or."],
           ko: "세 개 이상을 나열할 때는 쉼표로 나누고, 마지막 쉼표는 and나 or 앞에 써요." },
    parts: [
      { h: "📖 The rule in my words", body: [
          "Commas in a list are like little **pauses** between items.",
          { ex: ["*paper**,** glue**,** paint**,** and tape*", "*run**,** jump**,** swim**,** and dance*", "*rice**,** noodles**,** soup**,** or bread*"] },
          "You can also list **phrases**: *where to go**,** what to bring**,** and who to call*." ],
        ko: "항목 사이마다 쉼표, 마지막 항목 앞에는 쉼표 + and/or." },
      { h: "⚠️ Watch out!", body: [
          { list: ["Only **two** items? No comma: *cats **and** dogs*.", "No comma right after **and**: ~~run, jump, and, swim~~", "No comma between the last item and the verb: ~~Math, art, and music, are fun.~~"] } ],
        ko: "두 개면 쉼표 없음! and 바로 뒤나 마지막 항목 뒤에는 쉼표를 찍지 않아요." },
    ],
    say: [
      "This is a series of four items.",
      "I put a comma after each of the first three items.",
      "The last comma goes before and.",
      "Two items don’t need a comma.",
    ],
    dir: [
      ["series", "a list of three or more", "나열(시리즈)"],
      ["cross out commas that should not be there", "draw a line through extra commas", "필요 없는 쉼표 지우기"],
      ["combine four sentences into one", "make one sentence from four", "네 문장을 하나로 합치기"],
      ["word bank", "a box of words you can use", "보기 단어"],
    ],
    quiz: [
      { q: "Add commas: *I like apples bananas and grapes.*", a: "I like apples**,** bananas**,** and grapes." },
      { q: "Add commas: *We can swim run or play tag.*", a: "We can swim**,** run**,** or play tag." },
      { q: "Does *bread and butter* need a comma?", a: "**No** — only two items." },
      { q: "Fix it: *She sang, danced, and, laughed.*", a: "She sang, danced, and laughed." },
    ],
    terms: [
      { w: "series", say: "시리즈", en: "a list of three or more things in a row", ko: "나열, 연속", story: "Latin *serere*, “to join, link”" },
      { w: "comma", say: "카머", en: "the mark , that shows a small pause", ko: "쉼표", story: "Greek *komma*, “a piece cut off”" },
    ],
    words: [
      { w: "multimedia", say: "멀티미디어", pos: "adjective / noun", en: "using many kinds of media: words, pictures, sound, and video", ko: "멀티미디어",
        story: "*multi* (many) + *media*", ex: ["We made a multimedia report.", "Multimedia programs are fun to use."] },
      { w: "program", say: "프로그램", pos: "noun", en: "a set of instructions that tells a computer what to do", ko: "프로그램",
        family: "program → programmer → programming", ex: ["Open the drawing program.", "Programmers write programs."] },
      { w: "programmer", say: "프로그래머", pos: "noun", en: "a person who writes computer programs", ko: "프로그래머",
        ex: ["My uncle is a programmer.", "Programmers make games and apps."] },
      { w: "creature", say: "크리처", pos: "noun", forms: "plural: creatures", en: "any living animal, real or imaginary", ko: "생물, 괴물",
        family: "create → creature", ex: ["A space creature waved at me.", "Sea creatures live in coral reefs."] },
      { w: "multiply", say: "멀티플라이", pos: "verb", forms: "multiplies, multiplied", en: "to add a number to itself many times (×)", ko: "곱하다",
        ex: ["Multiply 3 by 4.", "We learned to multiply in math class."] },
      { w: "subtract", say: "서브트랙트", pos: "verb", forms: "subtracts, subtracted", en: "to take one number away from another (−)", ko: "빼다",
        opp: "add", ex: ["Subtract 5 from 9.", "Can you subtract in your head?"] },
    ],
    read: {
      title: "Learning with Games",
      paras: [
        "A **multimedia** program mixes words, pictures, sounds, music, and video. Many learning games are multimedia programs. You can read a story, hear the words, watch a short movie, and play a game — all on one screen!",
        "Making a game takes a team. **Artists** draw the characters, **writers** create the story, **musicians** make the sounds, and **programmers** write the code that makes everything work.",
        "Some kids learn to make their own games with a free program called **Scratch**. You snap together colorful blocks of code, like puzzle pieces, to make a cat dance, a rocket fly, or a space creature talk!",
      ],
      ko: "멀티미디어 프로그램은 글, 그림, 소리, 음악, 영상을 섞은 프로그램이에요. 게임 하나를 만들려면 화가, 작가, 음악가, 프로그래머가 함께 일해요. 어린이들은 ‘스크래치’라는 무료 프로그램에서 퍼즐 조각 같은 코드 블록을 끼워 맞춰 직접 게임을 만들기도 해요.",
      fact: "Scratch was made at **MIT** in the United States, and kids around the world have shared **more than 100 million** projects on it!",
      talk: [
        "Design a space creature. List three things it has, using commas.",
        "What would you want to learn from a game?",
        "Which job on a game team would you choose? Why?",
      ],
    },
    answers: [
      ["Try It!", "쉼표(,) · 쉼표(,)"],
      ["Practice 1~8", "쉼표 자리: 1 nature, history, music, · 2 it 뒤(and 앞) · 3 play 뒤 · 4 Jordan, David, Elaine, (and 뒤 쉼표는 지움) · 5 add 뒤, multiply 뒤(and 뒤 쉼표는 지움) · 6 expert 뒤(appear 앞 쉼표는 지움) · 7 and 뒤 쉼표는 지움 · 8 ears, eyes, hands,"],
      ["Apply 9~10", "9 네 가지를 쉼표로 나열, 마지막 앞에 and · 10 맨 앞 구절 뒤에 쉼표, 네 동작을 쉼표로 나열"],
      ["Reinforce", "자유 답안 — 보기 단어 세 개를 쉼표로 나열했는지 확인"],
    ],
    videos: [
      { t: "유튜브 검색어", search: "Scratch coding for kids beginner" },
      { t: "유튜브 검색어", search: "commas in a series for kids" },
    ],
  },
);
