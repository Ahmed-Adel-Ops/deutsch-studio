/* Deutsch Studio grammar data: original explanations, ordered by Nicos Weg/DW themes. */
window.GRAMMAR_DATA = {
 "meta": {
  "title": "Deutsch Studio Grammar A1-B2",
  "note": "Original Egyptian Arabic explanations ordered by Nicos Weg themes A1-B1 and DW follow-on B2 themes; no DW text copied.",
  "gatePassPercent": 85,
  "gateQuestions": 40
 },
 "levels": {
  "A1": [
   {
    "id": "a1-01",
    "level": "A1",
    "order": 1,
    "source": "Nicos Weg A1 – Sich vorstellen / Begrüßung",
    "title": "الضماير وفعل sein (يكون)",
    "explanation": "الضماير: ich أنا، du إنت/إنتِ، er هو، sie هي، es للمحايد، wir إحنا، ihr إنتو، sie هما، Sie حضرتك/حضراتكم رسمي. فعل sein بيتصرف شاذ ولازم يتحفظ: ich bin، du bist، er/sie/es ist، wir sind، ihr seid، sie/Sie sind. بنستخدمه للاسم والمهنة والجنسية والصفة والمكان.",
    "examples": [
     {
      "de": "Ich bin Ahmed und ich bin Lehrer.",
      "ar": "أنا أحمد وأنا مدرس."
     },
     {
      "de": "Sie ist müde, aber wir sind bereit.",
      "ar": "هي تعبانة، بس إحنا جاهزين."
     }
    ],
    "questions": [
     {
      "id": "a1-01-q1",
      "type": "write",
      "prompt": "اكتب جملة كاملة: أنا من مصر وأنا طالب.",
      "answer": "Ich bin aus Ägypten und ich bin Student.",
      "accept": [
       "Ich bin aus Ägypten und Student."
      ],
      "why": "مع ich بنقول bin، وaus Ägypten يعني من مصر."
     },
     {
      "id": "a1-01-q2",
      "type": "write",
      "prompt": "اكتب: إنتو في البيت؟ لأ، إحنا في الشغل. (جملتين)",
      "answer": "Seid ihr zu Hause? Nein, wir sind bei der Arbeit.",
      "accept": [
       "Seid ihr zu Hause? Nein, wir sind in der Arbeit."
      ],
      "why": "مع ihr بنقول seid، ومع wir بنقول sind."
     },
     {
      "id": "a1-01-q3",
      "type": "correct",
      "prompt": "صحح الجملة: Du ist mein Freund und sie bist Ärztin.",
      "answer": "Du bist mein Freund und sie ist Ärztin.",
      "accept": [],
      "why": "du bist وsie ist، الفعل لازم يوافق الفاعل."
     },
     {
      "id": "a1-01-q4",
      "type": "write",
      "prompt": "اكتب بصيغة رسمية: حضرتك تعبان؟ أنا كويس، شكرًا.",
      "answer": "Sind Sie müde? Ich bin gut, danke.",
      "accept": [
       "Sind Sie müde? Mir geht es gut, danke."
      ],
      "why": "Sie الرسمية بتاخد sind زي الجمع."
     },
     {
      "id": "a1-01-q5",
      "type": "order",
      "prompt": "رتّب: ist / heute / er / nicht / hier",
      "answer": "Er ist heute nicht hier.",
      "accept": [
       "Heute ist er nicht hier."
      ],
      "why": "الفعل ist في المكان التاني."
     },
     {
      "id": "a1-01-q6",
      "type": "write",
      "prompt": "اكتب جملة عن أختك: هي في ألمانيا وهي مبسوطة.",
      "answer": "Sie ist in Deutschland und sie ist glücklich.",
      "accept": [
       "Sie ist in Deutschland und glücklich."
      ],
      "why": "er/sie/es بتاخد ist."
     }
    ]
   },
   {
    "id": "a1-02",
    "level": "A1",
    "order": 2,
    "source": "Nicos Weg A1 – Arbeit und Alltag",
    "title": "المضارع: الأفعال المنتظمة",
    "explanation": "نشيل en من المصدر ونضيف: ich -e، du -st، er/sie/es -t، wir -en، ihr -t، sie/Sie -en. مثال machen: mache, machst, macht, machen, macht, machen. لو الجذر آخره t أو d بنزود e قبل النهاية: du arbeitest, er arbeitet. ولو آخره s/ß/x/z مع du بنضيف t بس: du heißt.",
    "examples": [
     {
      "de": "Ich arbeite heute und du lernst Deutsch.",
      "ar": "أنا بشتغل النهاردة وإنت بتتعلم ألماني."
     },
     {
      "de": "Er wohnt in Berlin und sie wohnt in München.",
      "ar": "هو ساكن في برلين وهي ساكنة في ميونخ."
     }
    ],
    "questions": [
     {
      "id": "a1-02-q1",
      "type": "write",
      "prompt": "اكتب: إحنا بنتعلم ألماني كل يوم وإنتو بتشتغلوا في مكتب.",
      "answer": "Wir lernen jeden Tag Deutsch und ihr arbeitet in einem Büro.",
      "accept": [
       "Wir lernen jeden Tag Deutsch und ihr arbeitet im Büro."
      ],
      "why": "wir lernen وihr arbeitet لأن جذر arbeit آخره t."
     },
     {
      "id": "a1-02-q2",
      "type": "correct",
      "prompt": "صحح: Du wohnt hier und er wohne dort.",
      "answer": "Du wohnst hier und er wohnt dort.",
      "accept": [],
      "why": "du بتاخد st، وer بتاخد t."
     },
     {
      "id": "a1-02-q3",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: هي اسمها إيه؟ اسمها سارة.",
      "answer": "Wie heißt sie? Sie heißt Sara.",
      "accept": [],
      "why": "heißt مع du وsie لأن الجذر آخره ß."
     },
     {
      "id": "a1-02-q4",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Mein Bruder ___ (arbeiten) in einer Fabrik und ich ___ (lernen) zu Hause.",
      "answer": "Mein Bruder arbeitet in einer Fabrik und ich lerne zu Hause.",
      "accept": [],
      "why": "er arbeitet وich lerne."
     },
     {
      "id": "a1-02-q5",
      "type": "write",
      "prompt": "اكتب: هما بيلعبوا كورة يوم السبت وأنا بلعب معاهم. (mit ihnen)",
      "answer": "Sie spielen am Samstag Fußball und ich spiele mit ihnen.",
      "accept": [],
      "why": "sie spielen وich spiele."
     },
     {
      "id": "a1-02-q6",
      "type": "order",
      "prompt": "رتّب في جملة: jeden Morgen / trinkt / sie / einen Kaffee",
      "answer": "Sie trinkt jeden Morgen einen Kaffee.",
      "accept": [
       "Jeden Morgen trinkt sie einen Kaffee."
      ],
      "why": "الفعل trinkt في المكان التاني."
     }
    ]
   },
   {
    "id": "a1-03",
    "level": "A1",
    "order": 3,
    "source": "Nicos Weg A1 – Essen und Trinken / Alltag",
    "title": "المضارع: أفعال بتغيّر حرف العلة وhaben",
    "explanation": "أفعال مهمة بتغيّر حرف العلة مع du وer/sie/es بس: sprechen → du sprichst, er spricht؛ essen → du isst, er isst؛ lesen → du liest, er liest؛ fahren → du fährst, er fährt؛ schlafen → du schläfst, er schläft. وفعل haben شاذ: ich habe, du hast, er hat, wir haben, ihr habt, sie haben.",
    "examples": [
     {
      "de": "Er fährt heute nach Hause und sie liest ein Buch.",
      "ar": "هو رايح البيت النهاردة وهي بتقرا كتاب."
     },
     {
      "de": "Du hast Zeit, aber ich habe keine Zeit.",
      "ar": "إنت عندك وقت، بس أنا معنديش وقت."
     }
    ],
    "questions": [
     {
      "id": "a1-03-q1",
      "type": "write",
      "prompt": "اكتب: إنت بتتكلم ألماني كويس، بس أخويا بيتكلم إنجليزي بس.",
      "answer": "Du sprichst gut Deutsch, aber mein Bruder spricht nur Englisch.",
      "accept": [],
      "why": "sprechen بتتغير لـ sprichst/spricht."
     },
     {
      "id": "a1-03-q2",
      "type": "correct",
      "prompt": "صحح: Sie fahrt morgen nach Berlin und er schlaft lange.",
      "answer": "Sie fährt morgen nach Berlin und er schläft lange.",
      "accept": [],
      "why": "fahren وschlafen بياخدوا ä مع er/sie."
     },
     {
      "id": "a1-03-q3",
      "type": "write",
      "prompt": "اكتب: إحنا عندنا عربية، وإنتو عندكم عجلة؟",
      "answer": "Wir haben ein Auto. Habt ihr ein Fahrrad?",
      "accept": [
       "Wir haben ein Auto, und habt ihr ein Fahrrad?"
      ],
      "why": "wir haben وihr habt."
     },
     {
      "id": "a1-03-q4",
      "type": "write",
      "prompt": "اكتب: هي بتاكل رز كل يوم وهو بياكل عيش.",
      "answer": "Sie isst jeden Tag Reis und er isst Brot.",
      "accept": [],
      "why": "essen بتتغير لـ isst مع er/sie."
     },
     {
      "id": "a1-03-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: ___ du ein Handy? Ja, ich ___ ein Handy.",
      "answer": "Hast du ein Handy? Ja, ich habe ein Handy.",
      "accept": [],
      "why": "du hast وich habe."
     },
     {
      "id": "a1-03-q6",
      "type": "write",
      "prompt": "اكتب سؤال: إنت بتقرا إيه النهاردة؟ وجواب: بقرا جورنال.",
      "answer": "Was liest du heute? Ich lese eine Zeitung.",
      "accept": [],
      "why": "lesen مع du بتبقى liest، ومع ich بترجع lese."
     }
    ]
   },
   {
    "id": "a1-04",
    "level": "A1",
    "order": 4,
    "source": "Nicos Weg A1 – Fragen stellen",
    "title": "أسئلة W: wer, was, wo, wann, wie, warum",
    "explanation": "سؤال W بيبدأ بكلمة السؤال، وبعدها الفعل في المكان التاني، وبعدين الفاعل: Wo wohnst du? الكلمات: wer مين، was إيه، wo فين، wann إمتى، wie إزاي/إيه، wie viel بكام/قد إيه، warum ليه، woher منين. لو كلمة السؤال هي الفاعل، الفعل بعدها على طول: Wer kommt heute?",
    "examples": [
     {
      "de": "Woher kommst du und wo wohnst du jetzt?",
      "ar": "إنت منين وساكن فين دلوقتي؟"
     },
     {
      "de": "Warum lernst du Deutsch?",
      "ar": "ليه بتتعلم ألماني؟"
     }
    ],
    "questions": [
     {
      "id": "a1-04-q1",
      "type": "write",
      "prompt": "اكتب سؤالين: إنت بتشتغل فين؟ وبتشتغل إمتى؟",
      "answer": "Wo arbeitest du und wann arbeitest du?",
      "accept": [
       "Wo arbeitest du? Wann arbeitest du?"
      ],
      "why": "كلمة السؤال أولًا والفعل تانيًا."
     },
     {
      "id": "a1-04-q2",
      "type": "correct",
      "prompt": "صحح: Wie du heißt und woher du kommst?",
      "answer": "Wie heißt du und woher kommst du?",
      "accept": [],
      "why": "بعد كلمة السؤال لازم الفعل قبل الفاعل."
     },
     {
      "id": "a1-04-q3",
      "type": "write",
      "prompt": "اكتب سؤال: الكتاب ده بكام؟ وجواب: بعشرة يورو.",
      "answer": "Wie viel kostet das Buch? Es kostet zehn Euro.",
      "accept": [
       "Wie viel kostet das Buch? Das Buch kostet zehn Euro."
      ],
      "why": "wie viel للسعر، وdas Buch ضميره es."
     },
     {
      "id": "a1-04-q4",
      "type": "write",
      "prompt": "اكتب سؤال: مين بييجي النهاردة؟ وجواب: أختي بتيجي النهاردة.",
      "answer": "Wer kommt heute? Meine Schwester kommt heute.",
      "accept": [],
      "why": "wer هي الفاعل فالفعل بعدها مباشرة."
     },
     {
      "id": "a1-04-q5",
      "type": "order",
      "prompt": "رتّب سؤال: lernst / warum / du / Deutsch",
      "answer": "Warum lernst du Deutsch?",
      "accept": [],
      "why": "warum ثم الفعل ثم الفاعل."
     },
     {
      "id": "a1-04-q6",
      "type": "write",
      "prompt": "اكتب سؤال رسمي: حضرتك اسمك إيه ومنين؟",
      "answer": "Wie heißen Sie und woher kommen Sie?",
      "accept": [
       "Wie heißen Sie? Woher kommen Sie?"
      ],
      "why": "Sie الرسمية بتاخد صيغة الجمع heißen/kommen."
     }
    ]
   },
   {
    "id": "a1-05",
    "level": "A1",
    "order": 5,
    "source": "Nicos Weg A1 – Ja/Nein-Fragen",
    "title": "أسئلة نعم/لا",
    "explanation": "في سؤال نعم/لا الفعل بييجي في أول الجملة وبعده الفاعل: Wohnst du hier? الرد: Ja, ich wohne hier. أو Nein, ich wohne nicht hier. لو السؤال منفي والجواب إيجابي بنستخدم doch: Lernst du kein Deutsch? – Doch, ich lerne Deutsch.",
    "examples": [
     {
      "de": "Sprichst du Englisch? Ja, ich spreche ein bisschen Englisch.",
      "ar": "بتتكلم إنجليزي؟ أيوه، بتكلم إنجليزي شوية."
     },
     {
      "de": "Hast du keine Zeit? Doch, ich habe Zeit.",
      "ar": "معندكش وقت؟ بلى، عندي وقت."
     }
    ],
    "questions": [
     {
      "id": "a1-05-q1",
      "type": "write",
      "prompt": "اكتب سؤال وجواب منفي: إنت ساكن في برلين؟ لأ، أنا ساكن في هامبورج.",
      "answer": "Wohnst du in Berlin? Nein, ich wohne in Hamburg.",
      "accept": [],
      "why": "الفعل Wohnst في الأول."
     },
     {
      "id": "a1-05-q2",
      "type": "correct",
      "prompt": "صحح: Du kommst morgen? Ja, ich komme morgen.",
      "answer": "Kommst du morgen? Ja, ich komme morgen.",
      "accept": [],
      "why": "سؤال نعم/لا بيبدأ بالفعل."
     },
     {
      "id": "a1-05-q3",
      "type": "write",
      "prompt": "اكتب: إنت مش بتشرب قهوة؟ بلى، بشرب قهوة كل يوم.",
      "answer": "Trinkst du keinen Kaffee? Doch, ich trinke jeden Tag Kaffee.",
      "accept": [],
      "why": "doch بترد على سؤال منفي بالإيجاب."
     },
     {
      "id": "a1-05-q4",
      "type": "write",
      "prompt": "اكتب سؤال رسمي وجواب: حضرتك عندك أطفال؟ أيوه، عندي طفلين.",
      "answer": "Haben Sie Kinder? Ja, ich habe zwei Kinder.",
      "accept": [],
      "why": "Haben Sie في أول السؤال الرسمي."
     },
     {
      "id": "a1-05-q5",
      "type": "order",
      "prompt": "رتّب سؤال: ihr / heute / arbeitet / ?",
      "answer": "Arbeitet ihr heute?",
      "accept": [],
      "why": "الفعل arbeitet أولًا ثم ihr."
     },
     {
      "id": "a1-05-q6",
      "type": "write",
      "prompt": "اكتب سؤالين: هي بتيجي بكرة؟ وهما بييجوا كمان؟",
      "answer": "Kommt sie morgen? Kommen sie auch?",
      "accept": [],
      "why": "sie المفردة kommt، وsie الجمع kommen."
     }
    ]
   },
   {
    "id": "a1-06",
    "level": "A1",
    "order": 6,
    "source": "Nicos Weg A1 – Dinge und Artikel",
    "title": "أدوات التعريف der/die/das",
    "explanation": "كل اسم ليه نوع لازم يتحفظ معاه: der للمذكر، die للمؤنث، das للمحايد، وdie للجمع كله. مفيش قاعدة كاملة، لكن نهايات بتساعد: -ung و-heit و-keit و-ion مؤنث غالبًا، و-chen و-lein محايد، وأيام الأسبوع والشهور مذكر غالبًا. احفظ الاسم دايمًا بالأداة والجمع.",
    "examples": [
     {
      "de": "Der Tisch ist groß und die Lampe ist neu.",
      "ar": "الترابيزة كبيرة واللمبة جديدة."
     },
     {
      "de": "Das Kind spielt und die Kinder lernen.",
      "ar": "الطفل بيلعب والأطفال بيتعلموا."
     }
    ],
    "questions": [
     {
      "id": "a1-06-q1",
      "type": "write",
      "prompt": "اكتب جملة بالأدوات الصح: الكتاب جديد، الشنطة سودا، والقلم أزرق. (das Buch, die Tasche, der Stift)",
      "answer": "Das Buch ist neu, die Tasche ist schwarz und der Stift ist blau.",
      "accept": [],
      "why": "كل اسم بياخد أداته المحفوظة معاه."
     },
     {
      "id": "a1-06-q2",
      "type": "correct",
      "prompt": "صحح الأدوات: Die Mann ist hier und der Frau ist dort.",
      "answer": "Der Mann ist hier und die Frau ist dort.",
      "accept": [],
      "why": "der Mann مذكر وdie Frau مؤنث."
     },
     {
      "id": "a1-06-q3",
      "type": "write",
      "prompt": "اكتب: البنت بتقرا والولد بيكتب. (das Mädchen, der Junge)",
      "answer": "Das Mädchen liest und der Junge schreibt.",
      "accept": [],
      "why": "das Mädchen محايد رغم معناها بنت."
     },
     {
      "id": "a1-06-q4",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: ___ Zeitung ist alt, aber ___ Bücher sind neu.",
      "answer": "Die Zeitung ist alt, aber die Bücher sind neu.",
      "accept": [],
      "why": "die Zeitung مفرد مؤنث، وdie للجمع كمان."
     },
     {
      "id": "a1-06-q5",
      "type": "write",
      "prompt": "اكتب جملة: الأوضة صغيرة، بس الشباك كبير. (das Zimmer, das Fenster)",
      "answer": "Das Zimmer ist klein, aber das Fenster ist groß.",
      "accept": [],
      "why": "الاسمين محايدين فبياخدوا das."
     },
     {
      "id": "a1-06-q6",
      "type": "write",
      "prompt": "اكتب: المدرس هنا والمدرسة هناك. (der Lehrer, die Lehrerin)",
      "answer": "Der Lehrer ist hier und die Lehrerin ist dort.",
      "accept": [],
      "why": "نهاية -in للمؤنث وبتاخد die."
     }
    ]
   },
   {
    "id": "a1-07",
    "level": "A1",
    "order": 7,
    "source": "Nicos Weg A1 – Ein/eine",
    "title": "أدوات النكرة ein/eine",
    "explanation": "ein للمذكر والمحايد، وeine للمؤنث في حالة الفاعل (Nominativ): ein Mann, ein Kind, eine Frau. في الجمع مفيش أداة نكرة: Kinder يعني أطفال. بنستخدم ein/eine لما بنذكر حاجة لأول مرة أو بنقول مهنة غالبًا من غير أداة: Ich bin Lehrer، لكن مع صفة: Ich bin ein guter Lehrer.",
    "examples": [
     {
      "de": "Das ist ein Tisch und das ist eine Lampe.",
      "ar": "ده ترابيزة ودي لمبة."
     },
     {
      "de": "Ich habe ein Kind und eine Tochter.",
      "ar": "عندي طفل وبنت."
     }
    ],
    "questions": [
     {
      "id": "a1-07-q1",
      "type": "write",
      "prompt": "اكتب: عندي عربية وكتاب وشنطة. (ein Auto, ein Buch, eine Tasche)",
      "answer": "Ich habe ein Auto, ein Buch und eine Tasche.",
      "accept": [],
      "why": "Auto وBuch محايدين، وTasche مؤنثة."
     },
     {
      "id": "a1-07-q2",
      "type": "correct",
      "prompt": "صحح: Das ist eine Mann und ein Frau.",
      "answer": "Das ist ein Mann und eine Frau.",
      "accept": [],
      "why": "ein للمذكر وeine للمؤنث."
     },
     {
      "id": "a1-07-q3",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: ده قلم؟ أيوه، ده قلم. (der Stift)",
      "answer": "Ist das ein Stift? Ja, das ist ein Stift.",
      "accept": [],
      "why": "Stift مذكر فبياخد ein في الفاعل."
     },
     {
      "id": "a1-07-q4",
      "type": "write",
      "prompt": "اكتب: هي مدرسة كويسة وهو طالب جديد.",
      "answer": "Sie ist eine gute Lehrerin und er ist ein neuer Student.",
      "accept": [],
      "why": "مع الصفة قبل المهنة بنستخدم أداة النكرة."
     },
     {
      "id": "a1-07-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Hier ist ___ Zimmer und dort ist ___ Küche.",
      "answer": "Hier ist ein Zimmer und dort ist eine Küche.",
      "accept": [],
      "why": "das Zimmer محايد وdie Küche مؤنثة."
     },
     {
      "id": "a1-07-q6",
      "type": "write",
      "prompt": "اكتب: إحنا عندنا أطفال، بس معندناش عربية. (استخدم keine للعربية)",
      "answer": "Wir haben Kinder, aber wir haben kein Auto.",
      "accept": [],
      "why": "الجمع النكرة من غير أداة، وkein Auto للنفي."
     }
    ]
   },
   {
    "id": "a1-08",
    "level": "A1",
    "order": 8,
    "source": "Nicos Weg A1 – Kein/keine",
    "title": "النفي بـ kein/keine",
    "explanation": "kein بينفي الاسم اللي كان هياخد ein أو من غير أداة. في الفاعل: kein Mann, kein Kind, keine Frau, keine Kinder. يعني kein للمذكر والمحايد، وkeine للمؤنث والجمع. مثال: Ich habe kein Auto. وده غير nicht اللي بتنفي فعل أو صفة أو جملة.",
    "examples": [
     {
      "de": "Ich habe keine Zeit und kein Geld.",
      "ar": "معنديش وقت ولا فلوس."
     },
     {
      "de": "Das ist kein Problem.",
      "ar": "دي مش مشكلة."
     }
    ],
    "questions": [
     {
      "id": "a1-08-q1",
      "type": "write",
      "prompt": "اكتب: معنديش أخ، بس عندي أخت.",
      "answer": "Ich habe keinen Bruder, aber ich habe eine Schwester.",
      "accept": [],
      "why": "Bruder مذكر مفعول به فبيبقى keinen."
     },
     {
      "id": "a1-08-q2",
      "type": "correct",
      "prompt": "صحح: Ich habe kein Schwester und keine Bruder.",
      "answer": "Ich habe keine Schwester und keinen Bruder.",
      "accept": [],
      "why": "Schwester مؤنثة مفعول keine، وBruder مذكر مفعول keinen."
     },
     {
      "id": "a1-08-q3",
      "type": "write",
      "prompt": "اكتب: ده مش كتاب، دي جورنال.",
      "answer": "Das ist kein Buch, das ist eine Zeitung.",
      "accept": [],
      "why": "Buch محايد فالنفي kein Buch."
     },
     {
      "id": "a1-08-q4",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: عندك وقت النهاردة؟ لأ، معنديش وقت.",
      "answer": "Hast du heute Zeit? Nein, ich habe keine Zeit.",
      "accept": [],
      "why": "Zeit مؤنثة فبنقول keine Zeit."
     },
     {
      "id": "a1-08-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Wir haben ___ Kinder und ___ Auto.",
      "answer": "Wir haben keine Kinder und kein Auto.",
      "accept": [],
      "why": "keine للجمع وkein للمحايد."
     },
     {
      "id": "a1-08-q6",
      "type": "write",
      "prompt": "اكتب: هو مش طالب، هو مدرس.",
      "answer": "Er ist kein Student, er ist Lehrer.",
      "accept": [],
      "why": "Student مذكر فبنقول kein Student."
     }
    ]
   },
   {
    "id": "a1-09",
    "level": "A1",
    "order": 9,
    "source": "Nicos Weg A1 – Plural",
    "title": "جمع الأسماء",
    "explanation": "الجمع لازم يتحفظ مع الاسم، وأداته دايمًا die. أنماط شائعة: -e (der Tisch → die Tische)، -er مع Umlaut أحيانًا (das Kind → die Kinder)، -(e)n (die Frau → die Frauen)، -s للكلمات الأجنبية (das Auto → die Autos)، ومن غير نهاية مع Umlaut أحيانًا (der Lehrer → die Lehrer, der Vater → die Väter).",
    "examples": [
     {
      "de": "Die Kinder spielen und die Frauen arbeiten.",
      "ar": "الأطفال بيلعبوا والستات بيشتغلوا."
     },
     {
      "de": "Meine Bücher sind hier und deine Stifte sind dort.",
      "ar": "كتبي هنا وأقلامك هناك."
     }
    ],
    "questions": [
     {
      "id": "a1-09-q1",
      "type": "write",
      "prompt": "اكتب بالجمع: الأطفال بيلعبوا والكتب على الترابيزة.",
      "answer": "Die Kinder spielen und die Bücher sind auf dem Tisch.",
      "accept": [],
      "why": "Kind → Kinder وBuch → Bücher."
     },
     {
      "id": "a1-09-q2",
      "type": "correct",
      "prompt": "صحح الجمع: Die Manns kommen und die Frau kommen auch.",
      "answer": "Die Männer kommen und die Frauen kommen auch.",
      "accept": [],
      "why": "Mann → Männer وFrau → Frauen."
     },
     {
      "id": "a1-09-q3",
      "type": "write",
      "prompt": "اكتب: المدرسين هنا والطالبات هناك. (Lehrer, Studentinnen)",
      "answer": "Die Lehrer sind hier und die Studentinnen sind dort.",
      "accept": [],
      "why": "Lehrer جمعها زي المفرد، وStudentin → Studentinnen."
     },
     {
      "id": "a1-09-q4",
      "type": "write",
      "prompt": "اكتب جملة: العربيات جديدة، بس البيوت قديمة.",
      "answer": "Die Autos sind neu, aber die Häuser sind alt.",
      "accept": [],
      "why": "Auto → Autos وHaus → Häuser."
     },
     {
      "id": "a1-09-q5",
      "type": "fill",
      "prompt": "اكتب الجملة بالجمع: Der Stift ist blau. → Die ___ sind blau.",
      "answer": "Die Stifte sind blau.",
      "accept": [],
      "why": "Stift → Stifte والفعل sind للجمع."
     },
     {
      "id": "a1-09-q6",
      "type": "write",
      "prompt": "اكتب بالجمع: الآباء والأمهات بيشتغلوا النهاردة.",
      "answer": "Die Väter und die Mütter arbeiten heute.",
      "accept": [],
      "why": "Vater → Väter وMutter → Mütter."
     }
    ]
   },
   {
    "id": "a1-10",
    "level": "A1",
    "order": 10,
    "source": "Nicos Weg A1 – Familie und Besitz",
    "title": "ضماير الملكية mein/dein/sein/ihr",
    "explanation": "الملكية: ich → mein، du → dein، er/es → sein، sie → ihr، wir → unser، ihr → euer، sie/Sie → ihr/Ihr. النهاية بتتحدد حسب الاسم اللي بعدها: mein Vater, meine Mutter, mein Kind, meine Kinder. يعني بنبص لصاحب الحاجة الأول، وبعدين لنوع الحاجة وعددها.",
    "examples": [
     {
      "de": "Mein Bruder heißt Omar und meine Schwester heißt Sara.",
      "ar": "أخويا اسمه عمر وأختي اسمها سارة."
     },
     {
      "de": "Ist das dein Buch oder sein Buch?",
      "ar": "ده كتابك ولا كتابه؟"
     }
    ],
    "questions": [
     {
      "id": "a1-10-q1",
      "type": "write",
      "prompt": "اكتب: أمي في البيت وأبويا في الشغل.",
      "answer": "Meine Mutter ist zu Hause und mein Vater ist bei der Arbeit.",
      "accept": [
       "Meine Mutter ist zu Hause und mein Vater ist in der Arbeit."
      ],
      "why": "meine مع المؤنث وmein مع المذكر."
     },
     {
      "id": "a1-10-q2",
      "type": "correct",
      "prompt": "صحح: Das ist mein Tasche und meine Buch.",
      "answer": "Das ist meine Tasche und mein Buch.",
      "accept": [],
      "why": "Tasche مؤنثة meine، وBuch محايد mein."
     },
     {
      "id": "a1-10-q3",
      "type": "write",
      "prompt": "اكتب: أولادها بيلعبوا وعربيته جديدة. (هي = sie، هو = er)",
      "answer": "Ihre Kinder spielen und sein Auto ist neu.",
      "accept": [],
      "why": "ihr للمالكة المؤنثة + e للجمع، وsein للمالك المذكر."
     },
     {
      "id": "a1-10-q4",
      "type": "write",
      "prompt": "اكتب سؤال رسمي: ده مكتب حضرتك؟ أيوه، ده مكتبي.",
      "answer": "Ist das Ihr Büro? Ja, das ist mein Büro.",
      "accept": [],
      "why": "Ihr الرسمية بحرف كبير."
     },
     {
      "id": "a1-10-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Wir lernen Deutsch. ___ Lehrerin ist nett und ___ Bücher sind neu.",
      "answer": "Unsere Lehrerin ist nett und unsere Bücher sind neu.",
      "accept": [],
      "why": "unser + e مع المؤنث والجمع."
     },
     {
      "id": "a1-10-q6",
      "type": "write",
      "prompt": "اكتب: بيتكم كبير، بس شقتنا صغيرة. (ihr = euer)",
      "answer": "Euer Haus ist groß, aber unsere Wohnung ist klein.",
      "accept": [],
      "why": "euer Haus محايد، وunsere Wohnung مؤنثة."
     }
    ]
   },
   {
    "id": "a1-11",
    "level": "A1",
    "order": 11,
    "source": "Nicos Weg A1 – Negation",
    "title": "النفي بـ nicht وkein: الفرق",
    "explanation": "kein بينفي اسم نكرة: Ich habe kein Auto. أما nicht فبينفي الفعل أو الصفة أو الظرف أو اسم معرفة: Ich arbeite heute nicht. Das ist nicht mein Buch. مكان nicht غالبًا قبل الصفة/الظرف المنفي، وفي آخر الجملة لو بينفي الفعل كله. ولسه ما... بنقول noch nicht.",
    "examples": [
     {
      "de": "Ich trinke keinen Kaffee, ich trinke Tee.",
      "ar": "أنا مش بشرب قهوة، بشرب شاي."
     },
     {
      "de": "Er ist nicht müde, er ist krank.",
      "ar": "هو مش تعبان، هو عيان."
     }
    ],
    "questions": [
     {
      "id": "a1-11-q1",
      "type": "write",
      "prompt": "اكتب: أنا مش بشتغل النهاردة، ومعنديش وقت بكرة.",
      "answer": "Ich arbeite heute nicht und ich habe morgen keine Zeit.",
      "accept": [],
      "why": "nicht لنفي الفعل، وkeine Zeit لنفي الاسم."
     },
     {
      "id": "a1-11-q2",
      "type": "correct",
      "prompt": "صحح: Das ist nicht ein Buch, das ist kein mein Buch.",
      "answer": "Das ist kein Buch, das ist nicht mein Buch.",
      "accept": [],
      "why": "kein مع النكرة، وnicht قبل mein."
     },
     {
      "id": "a1-11-q3",
      "type": "write",
      "prompt": "اكتب: هي لسه ما جاتش، وهو مش هنا.",
      "answer": "Sie kommt noch nicht und er ist nicht hier.",
      "accept": [],
      "why": "noch nicht يعني لسه ما، وnicht hier نفي مكان."
     },
     {
      "id": "a1-11-q4",
      "type": "write",
      "prompt": "اكتب: إحنا مش بنتعلم فرنساوي، إحنا بنتعلم ألماني.",
      "answer": "Wir lernen kein Französisch, wir lernen Deutsch.",
      "accept": [
       "Wir lernen nicht Französisch, sondern Deutsch."
      ],
      "why": "kein Französisch مقبولة لنفي المادة، وnicht...sondern للتصحيح."
     },
     {
      "id": "a1-11-q5",
      "type": "order",
      "prompt": "رتّب: nicht / er / heute / kommt",
      "answer": "Er kommt heute nicht.",
      "accept": [
       "Heute kommt er nicht."
      ],
      "why": "nicht في آخر الجملة لنفي الحدث."
     },
     {
      "id": "a1-11-q6",
      "type": "write",
      "prompt": "اكتب: الأكل مش كويس والقهوة مش سخنة.",
      "answer": "Das Essen ist nicht gut und der Kaffee ist nicht heiß.",
      "accept": [],
      "why": "nicht قبل الصفة المنفية."
     }
    ]
   },
   {
    "id": "a1-12",
    "level": "A1",
    "order": 12,
    "source": "Nicos Weg A1 – Akkusativ",
    "title": "حالة المفعول به Akkusativ",
    "explanation": "المفعول به المباشر في Akkusativ. التغيير الوحيد في الأدوات: المذكر der → den، ein → einen، kein → keinen، mein → meinen. المؤنث والمحايد والجمع زي ما هما: die/eine, das/ein, die. ضماير المفعول: mich, dich, ihn, sie, es, uns, euch, sie/Sie.",
    "examples": [
     {
      "de": "Ich sehe den Mann und ich kaufe einen Apfel.",
      "ar": "أنا شايف الراجل وبشتري تفاحة."
     },
     {
      "de": "Sie kennt mich, aber ich kenne sie nicht.",
      "ar": "هي تعرفني، بس أنا معرفهاش."
     }
    ],
    "questions": [
     {
      "id": "a1-12-q1",
      "type": "write",
      "prompt": "اكتب: أنا بشتري القلم والشنطة والكتاب.",
      "answer": "Ich kaufe den Stift, die Tasche und das Buch.",
      "accept": [],
      "why": "المذكر بس بيتغير لـ den."
     },
     {
      "id": "a1-12-q2",
      "type": "correct",
      "prompt": "صحح: Er hat ein Bruder und er sieht der Lehrer.",
      "answer": "Er hat einen Bruder und er sieht den Lehrer.",
      "accept": [],
      "why": "Bruder وLehrer مذكرين مفعول به."
     },
     {
      "id": "a1-12-q3",
      "type": "write",
      "prompt": "اكتب: هي بتحب أخوها وهو بيحبها.",
      "answer": "Sie liebt ihren Bruder und er liebt sie.",
      "accept": [],
      "why": "ihren Bruder مذكر مفعول، وsie ضمير مفعول للمؤنث."
     },
     {
      "id": "a1-12-q4",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: إنت تعرفني؟ أيوه، أنا أعرفك.",
      "answer": "Kennst du mich? Ja, ich kenne dich.",
      "accept": [],
      "why": "mich وdich ضماير مفعول."
     },
     {
      "id": "a1-12-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Wir brauchen ___ Tisch, ___ Lampe und ___ Bett.",
      "answer": "Wir brauchen einen Tisch, eine Lampe und ein Bett.",
      "accept": [],
      "why": "einen للمذكر المفعول بس."
     },
     {
      "id": "a1-12-q6",
      "type": "write",
      "prompt": "اكتب: معنديش عربية، بس محتاج عربية النهاردة. (brauchen)",
      "answer": "Ich habe kein Auto, aber ich brauche heute ein Auto.",
      "accept": [],
      "why": "Auto محايد فبيفضل kein/ein في المفعول."
     }
    ]
   },
   {
    "id": "a1-13",
    "level": "A1",
    "order": 13,
    "source": "Nicos Weg A1 – Modalverben",
    "title": "الأفعال الناقصة Modalverben",
    "explanation": "können يقدر، müssen لازم، wollen عايز، dürfen مسموح، sollen المفروض، möchten عايز بأدب. الفعل الناقص بيتصرف في المكان التاني، والفعل الأساسي مصدر في آخر الجملة: Ich kann heute arbeiten. تصريف können: kann, kannst, kann, können, könnt, können. وmüssen: muss, musst, muss, müssen, müsst, müssen.",
    "examples": [
     {
      "de": "Ich muss heute arbeiten, aber ich möchte Deutsch lernen.",
      "ar": "أنا لازم أشتغل النهاردة، بس عايز أتعلم ألماني."
     },
     {
      "de": "Kannst du mir helfen?",
      "ar": "تقدر تساعدني؟"
     }
    ],
    "questions": [
     {
      "id": "a1-13-q1",
      "type": "write",
      "prompt": "اكتب: أنا لازم أروح الشغل بكرة، بس عايز أنام.",
      "answer": "Ich muss morgen zur Arbeit gehen, aber ich möchte schlafen.",
      "accept": [
       "Ich muss morgen arbeiten, aber ich möchte schlafen."
      ],
      "why": "muss/möchte في المكان التاني والمصدر في الآخر."
     },
     {
      "id": "a1-13-q2",
      "type": "correct",
      "prompt": "صحح: Du kann heute kommen und er kannst gehen.",
      "answer": "Du kannst heute kommen und er kann gehen.",
      "accept": [],
      "why": "du kannst وer kann."
     },
     {
      "id": "a1-13-q3",
      "type": "write",
      "prompt": "اكتب سؤال بأدب: حضرتك عايز قهوة ولا شاي؟",
      "answer": "Möchten Sie Kaffee oder Tee?",
      "accept": [],
      "why": "möchten Sie صيغة مهذبة للطلب."
     },
     {
      "id": "a1-13-q4",
      "type": "write",
      "prompt": "اكتب: إحنا مش مسموح لنا ندخن هنا، ولازم نستنى بره.",
      "answer": "Wir dürfen hier nicht rauchen und wir müssen draußen warten.",
      "accept": [],
      "why": "dürfen nicht يعني ممنوع، وmüssen يعني لازم."
     },
     {
      "id": "a1-13-q5",
      "type": "order",
      "prompt": "رتّب: lernen / ich / Deutsch / will / heute",
      "answer": "Ich will heute Deutsch lernen.",
      "accept": [
       "Heute will ich Deutsch lernen."
      ],
      "why": "will في المكان التاني وlernen في الآخر."
     },
     {
      "id": "a1-13-q6",
      "type": "write",
      "prompt": "اكتب: هي تقدر تتكلم ألماني، بس هو مش بيقدر يتكلم ألماني لسه.",
      "answer": "Sie kann Deutsch sprechen, aber er kann noch kein Deutsch sprechen.",
      "accept": [
       "Sie kann Deutsch sprechen, aber er kann noch nicht Deutsch sprechen."
      ],
      "why": "kann مع sie/er، والمصدر sprechen في الآخر."
     }
    ]
   },
   {
    "id": "a1-14",
    "level": "A1",
    "order": 14,
    "source": "Nicos Weg A1 – Trennbare Verben",
    "title": "الأفعال المنفصلة",
    "explanation": "أفعال زي aufstehen يقوم، einkaufen يتسوق، anrufen يتصل، fernsehen يتفرج على التلفزيون، mitkommen ييجي مع. في الجملة العادية الجزء الأول بيتصرف في المكان التاني، والبادئة بتروح آخر الجملة: Ich stehe um sechs Uhr auf. مع فعل ناقص الفعل بيرجع كامل في الآخر: Ich muss um sechs Uhr aufstehen.",
    "examples": [
     {
      "de": "Ich rufe dich heute Abend an.",
      "ar": "هكلمك النهاردة بالليل."
     },
     {
      "de": "Wir kaufen am Samstag im Supermarkt ein.",
      "ar": "إحنا بنتسوق يوم السبت في السوبر ماركت."
     }
    ],
    "questions": [
     {
      "id": "a1-14-q1",
      "type": "write",
      "prompt": "اكتب: أنا بقوم الساعة ستة وبروح الشغل الساعة سبعة. (aufstehen)",
      "answer": "Ich stehe um sechs Uhr auf und ich gehe um sieben Uhr zur Arbeit.",
      "accept": [
       "Ich stehe um sechs Uhr auf und gehe um sieben Uhr zur Arbeit."
      ],
      "why": "auf في آخر الجملة الأولى."
     },
     {
      "id": "a1-14-q2",
      "type": "correct",
      "prompt": "صحح: Er anruft mich heute und sie einkauft morgen.",
      "answer": "Er ruft mich heute an und sie kauft morgen ein.",
      "accept": [],
      "why": "البادئة an/ein بتروح الآخر."
     },
     {
      "id": "a1-14-q3",
      "type": "write",
      "prompt": "اكتب سؤال: إنت جاي معانا بكرة؟ (mitkommen)",
      "answer": "Kommst du morgen mit?",
      "accept": [],
      "why": "mit في آخر السؤال."
     },
     {
      "id": "a1-14-q4",
      "type": "write",
      "prompt": "اكتب: إحنا لازم نقوم بدري بكرة.",
      "answer": "Wir müssen morgen früh aufstehen.",
      "accept": [],
      "why": "مع müssen الفعل المنفصل بيرجع كامل في الآخر."
     },
     {
      "id": "a1-14-q5",
      "type": "order",
      "prompt": "رتّب: fern / sie / am Abend / sieht",
      "answer": "Sie sieht am Abend fern.",
      "accept": [
       "Am Abend sieht sie fern."
      ],
      "why": "sieht في المكان التاني وfern في الآخر."
     },
     {
      "id": "a1-14-q6",
      "type": "write",
      "prompt": "اكتب: القطر بيوصل الساعة تمانية وبيتحرك الساعة تسعة. (ankommen, abfahren)",
      "answer": "Der Zug kommt um acht Uhr an und fährt um neun Uhr ab.",
      "accept": [],
      "why": "ankommen → kommt ... an، وabfahren → fährt ... ab."
     }
    ]
   },
   {
    "id": "a1-15",
    "level": "A1",
    "order": 15,
    "source": "Nicos Weg A1 – Zeit und Tagesablauf",
    "title": "الوقت والأيام وترتيب الجملة",
    "explanation": "الساعة الرسمية: Es ist sieben Uhr dreißig. واليومية: halb acht يعني سبعة ونص، Viertel nach sieben سبعة وربع، Viertel vor acht تمانية إلا ربع. الأيام مع am: am Montag، وأجزاء اليوم: am Morgen, am Abend، لكن in der Nacht. الوقت غالبًا قبل المكان: Ich fahre morgen nach Berlin. ولو بدأنا بالوقت الفعل يفضل تاني: Morgen fahre ich nach Berlin.",
    "examples": [
     {
      "de": "Am Freitag arbeite ich bis fünf Uhr.",
      "ar": "يوم الجمعة بشتغل لحد الساعة خمسة."
     },
     {
      "de": "Es ist halb neun, ich muss jetzt gehen.",
      "ar": "الساعة تمانية ونص، لازم أمشي دلوقتي."
     }
    ],
    "questions": [
     {
      "id": "a1-15-q1",
      "type": "write",
      "prompt": "اكتب: يوم الاتنين أنا بتعلم ألماني من سبعة لتسعة بالليل.",
      "answer": "Am Montag lerne ich von sieben bis neun Uhr am Abend Deutsch.",
      "accept": [
       "Am Montag lerne ich abends von sieben bis neun Uhr Deutsch."
      ],
      "why": "am Montag، والفعل lerne في المكان التاني."
     },
     {
      "id": "a1-15-q2",
      "type": "correct",
      "prompt": "صحح: Morgen ich fahre nach Berlin und am Abend ich lerne.",
      "answer": "Morgen fahre ich nach Berlin und am Abend lerne ich.",
      "accept": [],
      "why": "لو بدأنا بالوقت، الفعل ييجي قبل الفاعل."
     },
     {
      "id": "a1-15-q3",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: الساعة كام؟ الساعة تمانية إلا ربع.",
      "answer": "Wie spät ist es? Es ist Viertel vor acht.",
      "accept": [
       "Wie viel Uhr ist es? Es ist Viertel vor acht."
      ],
      "why": "Viertel vor acht يعني 7:45."
     },
     {
      "id": "a1-15-q4",
      "type": "write",
      "prompt": "اكتب: إحنا بنشتغل من الاتنين للجمعة وبنرتاح في الويك إند.",
      "answer": "Wir arbeiten von Montag bis Freitag und wir ruhen uns am Wochenende aus.",
      "accept": [
       "Wir arbeiten von Montag bis Freitag und am Wochenende ruhen wir uns aus."
      ],
      "why": "von...bis للفترة، وam Wochenende."
     },
     {
      "id": "a1-15-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: ___ Morgen trinke ich Kaffee und ___ Nacht schlafe ich.",
      "answer": "Am Morgen trinke ich Kaffee und in der Nacht schlafe ich.",
      "accept": [],
      "why": "am Morgen لكن in der Nacht."
     },
     {
      "id": "a1-15-q6",
      "type": "write",
      "prompt": "اكتب: النهاردة أنا مشغول، بس بكرة عندي وقت.",
      "answer": "Heute bin ich beschäftigt, aber morgen habe ich Zeit.",
      "accept": [],
      "why": "بعد heute/morgen الفعل في المكان التاني."
     }
    ]
   },
   {
    "id": "a1-16",
    "level": "A1",
    "order": 16,
    "source": "Nicos Weg A1 – Dativ (Einführung)",
    "title": "مدخل حالة الجر Dativ",
    "explanation": "Dativ بيجاوب على لمين/مع مين، وبييجي بعد أفعال زي helfen, danken, gefallen وبعد حروف جر معينة. الأدوات: der/das → dem، die → der، الجمع die → den + n في آخر الاسم غالبًا: den Kindern. الضماير: mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen. مثال: Ich helfe dem Mann. Das gefällt mir.",
    "examples": [
     {
      "de": "Kannst du mir bitte helfen?",
      "ar": "تقدر تساعدني من فضلك؟"
     },
     {
      "de": "Ich danke der Lehrerin und dem Lehrer.",
      "ar": "أنا بشكر المدرسة والمدرس."
     }
    ],
    "questions": [
     {
      "id": "a1-16-q1",
      "type": "write",
      "prompt": "اكتب: أنا بساعد أمي وأبويا كل يوم.",
      "answer": "Ich helfe meiner Mutter und meinem Vater jeden Tag.",
      "accept": [
       "Ich helfe jeden Tag meiner Mutter und meinem Vater."
      ],
      "why": "helfen بياخد Dativ: meiner Mutter, meinem Vater."
     },
     {
      "id": "a1-16-q2",
      "type": "correct",
      "prompt": "صحح: Ich helfe den Mann und ich danke die Frau.",
      "answer": "Ich helfe dem Mann und ich danke der Frau.",
      "accept": [],
      "why": "helfen وdanken بياخدوا Dativ."
     },
     {
      "id": "a1-16-q3",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: الكتاب ده عاجبك؟ أيوه، عاجبني جدًا.",
      "answer": "Gefällt dir das Buch? Ja, es gefällt mir sehr.",
      "accept": [
       "Gefällt dir das Buch? Ja, das Buch gefällt mir sehr."
      ],
      "why": "gefallen بياخد Dativ: dir/mir."
     },
     {
      "id": "a1-16-q4",
      "type": "write",
      "prompt": "اكتب: هي بتساعد الأطفال وهو بيساعدها.",
      "answer": "Sie hilft den Kindern und er hilft ihr.",
      "accept": [],
      "why": "den Kindern جمع Dativ، وihr ضمير Dativ للمؤنث."
     },
     {
      "id": "a1-16-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Ich gebe ___ Kind (das) ein Buch und ___ Frau (die) einen Stift.",
      "answer": "Ich gebe dem Kind ein Buch und der Frau einen Stift.",
      "accept": [],
      "why": "المستلم Dativ والحاجة Akkusativ."
     },
     {
      "id": "a1-16-q6",
      "type": "write",
      "prompt": "اكتب: شكرًا لحضرتك، حضرتك ساعدتني. (استخدم Sie وmir)",
      "answer": "Ich danke Ihnen, Sie haben mir geholfen.",
      "accept": [
       "Vielen Dank, Sie haben mir geholfen."
      ],
      "why": "Ihnen رسمي Dativ، وmir يعني ليّا."
     }
    ]
   },
   {
    "id": "a1-17",
    "level": "A1",
    "order": 17,
    "source": "Nicos Weg A1 – Präpositionen mit Akkusativ",
    "title": "حروف جر مع Akkusativ: für, ohne, durch, gegen, um",
    "explanation": "حروف الجر دي دايمًا بعدها Akkusativ: für لـ/عشان، ohne من غير، durch من خلال، gegen ضد/حوالي، um حول/الساعة. مثال: Das Geschenk ist für dich. Ich gehe ohne dich. وبنقول um sieben Uhr للساعة. المذكر بس بيتغير: für den Mann, ohne einen Stift.",
    "examples": [
     {
      "de": "Ich kaufe ein Geschenk für meine Mutter.",
      "ar": "أنا بشتري هدية لأمي."
     },
     {
      "de": "Er geht ohne seinen Bruder durch die Stadt.",
      "ar": "هو ماشي من غير أخوه في المدينة."
     }
    ],
    "questions": [
     {
      "id": "a1-17-q1",
      "type": "write",
      "prompt": "اكتب: الهدية دي ليك، مش لأخوك.",
      "answer": "Das Geschenk ist für dich, nicht für deinen Bruder.",
      "accept": [],
      "why": "für + Akkusativ: dich, deinen Bruder."
     },
     {
      "id": "a1-17-q2",
      "type": "correct",
      "prompt": "صحح: Ich gehe ohne der Schlüssel und das ist für dem Lehrer.",
      "answer": "Ich gehe ohne den Schlüssel und das ist für den Lehrer.",
      "accept": [],
      "why": "ohne/für بياخدوا den مع المذكر."
     },
     {
      "id": "a1-17-q3",
      "type": "write",
      "prompt": "اكتب: إحنا بنمشي في المدينة وبنقعد حوالين الترابيزة. (durch, um)",
      "answer": "Wir gehen durch die Stadt und wir sitzen um den Tisch.",
      "accept": [
       "Wir gehen durch die Stadt und sitzen um den Tisch."
      ],
      "why": "durch die Stadt وum den Tisch."
     },
     {
      "id": "a1-17-q4",
      "type": "write",
      "prompt": "اكتب: أنا ضد الخطة دي، بس بشتغل عشان عيلتي.",
      "answer": "Ich bin gegen diesen Plan, aber ich arbeite für meine Familie.",
      "accept": [],
      "why": "gegen diesen Plan مذكر Akkusativ."
     },
     {
      "id": "a1-17-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Der Kurs beginnt ___ sieben Uhr und ist ___ Anfänger.",
      "answer": "Der Kurs beginnt um sieben Uhr und ist für Anfänger.",
      "accept": [],
      "why": "um للساعة وfür للمستفيد."
     },
     {
      "id": "a1-17-q6",
      "type": "write",
      "prompt": "اكتب سؤال: إنت جاي من غير شنطتك؟ وجواب: أيوه، شنطتي في البيت.",
      "answer": "Kommst du ohne deine Tasche? Ja, meine Tasche ist zu Hause.",
      "accept": [],
      "why": "ohne deine Tasche مؤنث Akkusativ."
     }
    ]
   },
   {
    "id": "a1-18",
    "level": "A1",
    "order": 18,
    "source": "Nicos Weg A1 – Präpositionen mit Dativ",
    "title": "حروف جر مع Dativ: mit, zu, von, bei, nach, aus, seit",
    "explanation": "حروف الجر دي دايمًا بعدها Dativ: mit مع/بـ، zu إلى (لشخص/مكان)، von من/عن، bei عند، nach إلى (مدينة/بلد) وبعد، aus من (أصل/خروج)، seit منذ. اختصارات: zu dem → zum، zu der → zur، von dem → vom، bei dem → beim. مثال: Ich fahre mit dem Bus zur Arbeit.",
    "examples": [
     {
      "de": "Ich komme aus Ägypten und wohne jetzt bei meiner Familie.",
      "ar": "أنا من مصر وساكن دلوقتي عند عيلتي."
     },
     {
      "de": "Nach der Arbeit gehe ich zum Arzt.",
      "ar": "بعد الشغل هروح للدكتور."
     }
    ],
    "questions": [
     {
      "id": "a1-18-q1",
      "type": "write",
      "prompt": "اكتب: أنا بروح الشغل بالأوتوبيس وبرجع بالعربية.",
      "answer": "Ich fahre mit dem Bus zur Arbeit und ich fahre mit dem Auto zurück.",
      "accept": [
       "Ich fahre mit dem Bus zur Arbeit und mit dem Auto zurück."
      ],
      "why": "mit dem Bus/Auto وzur Arbeit."
     },
     {
      "id": "a1-18-q2",
      "type": "correct",
      "prompt": "صحح: Ich wohne bei mein Bruder und ich gehe zu die Schule.",
      "answer": "Ich wohne bei meinem Bruder und ich gehe zur Schule.",
      "accept": [],
      "why": "bei meinem Bruder وzu der → zur Schule."
     },
     {
      "id": "a1-18-q3",
      "type": "write",
      "prompt": "اكتب: هي جاية من مصر وبتتعلم ألماني من سنة. (seit einem Jahr)",
      "answer": "Sie kommt aus Ägypten und sie lernt seit einem Jahr Deutsch.",
      "accept": [
       "Sie kommt aus Ägypten und lernt seit einem Jahr Deutsch."
      ],
      "why": "aus Ägypten وseit einem Jahr Dativ."
     },
     {
      "id": "a1-18-q4",
      "type": "write",
      "prompt": "اكتب: بعد الدرس إحنا بنروح البيت وبنتكلم مع المدرس.",
      "answer": "Nach dem Unterricht gehen wir nach Hause und wir sprechen mit dem Lehrer.",
      "accept": [
       "Nach dem Unterricht gehen wir nach Hause und sprechen mit dem Lehrer."
      ],
      "why": "nach dem Unterricht وmit dem Lehrer."
     },
     {
      "id": "a1-18-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Das Buch ist ___ mir und der Brief kommt ___ meiner Schwester.",
      "answer": "Das Buch ist von mir und der Brief kommt von meiner Schwester.",
      "accept": [],
      "why": "von + Dativ: mir, meiner Schwester."
     },
     {
      "id": "a1-18-q6",
      "type": "write",
      "prompt": "اكتب سؤال: إنت رايح فين بعد الشغل؟ وجواب: رايح عند الدكتور.",
      "answer": "Wohin gehst du nach der Arbeit? Ich gehe zum Arzt.",
      "accept": [],
      "why": "nach der Arbeit وzum Arzt."
     }
    ]
   },
   {
    "id": "a1-19",
    "level": "A1",
    "order": 19,
    "source": "Nicos Weg A1 – Wo und wohin",
    "title": "wo وwohin وحروف المكان in/auf/an",
    "explanation": "wo؟ يعني فين (مكان ثابت) وغالبًا Dativ: Ich bin in der Schule. wohin؟ يعني رايح فين (حركة لهدف) وغالبًا Akkusativ: Ich gehe in die Schule. حروف مهمة: in في، auf على، an عند/على سطح عمودي، unter تحت، vor قدام، hinter ورا، neben جنب، zwischen بين. اختصارات: in dem → im، in das → ins، an dem → am، an das → ans.",
    "examples": [
     {
      "de": "Wo bist du? Ich bin im Büro. Wohin gehst du? Ich gehe ins Büro.",
      "ar": "إنت فين؟ أنا في المكتب. رايح فين؟ رايح المكتب."
     },
     {
      "de": "Das Buch liegt auf dem Tisch, ich lege es auf den Tisch.",
      "ar": "الكتاب على الترابيزة، أنا بحطه على الترابيزة."
     }
    ],
    "questions": [
     {
      "id": "a1-19-q1",
      "type": "write",
      "prompt": "اكتب سؤالين وجوابين: إنت فين؟ أنا في المدرسة. رايح فين بكرة؟ رايح المدرسة.",
      "answer": "Wo bist du? Ich bin in der Schule. Wohin gehst du morgen? Ich gehe in die Schule.",
      "accept": [],
      "why": "مكان ثابت in der، وحركة لهدف in die."
     },
     {
      "id": "a1-19-q2",
      "type": "correct",
      "prompt": "صحح: Ich bin in die Küche und ich gehe in der Küche.",
      "answer": "Ich bin in der Küche und ich gehe in die Küche.",
      "accept": [],
      "why": "bin مكان ثابت Dativ، وgehe حركة Akkusativ."
     },
     {
      "id": "a1-19-q3",
      "type": "write",
      "prompt": "اكتب: الكتاب على الترابيزة، وحط الكتاب على الترابيزة. (legen)",
      "answer": "Das Buch liegt auf dem Tisch. Leg das Buch auf den Tisch!",
      "accept": [
       "Das Buch liegt auf dem Tisch und ich lege es auf den Tisch."
      ],
      "why": "auf dem للمكان، وauf den للحركة."
     },
     {
      "id": "a1-19-q4",
      "type": "write",
      "prompt": "اكتب: إحنا قاعدين جنب الشباك وبنروح جنب الباب. (neben das Fenster / neben die Tür)",
      "answer": "Wir sitzen neben dem Fenster und wir gehen neben die Tür.",
      "accept": [],
      "why": "neben dem Fenster ثابت، وneben die Tür حركة."
     },
     {
      "id": "a1-19-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Er ist ___ Kino (in dem) und sie geht ___ Kino (in das).",
      "answer": "Er ist im Kino und sie geht ins Kino.",
      "accept": [],
      "why": "im = in dem، وins = in das."
     },
     {
      "id": "a1-19-q6",
      "type": "write",
      "prompt": "اكتب: العربية قدام البيت، وأنا بسوق العربية قدام البيت. (vor dem Haus / vor das Haus)",
      "answer": "Das Auto steht vor dem Haus und ich fahre das Auto vor das Haus.",
      "accept": [
       "Das Auto steht vor dem Haus. Ich fahre es vor das Haus."
      ],
      "why": "vor dem للمكان الثابت، وvor das للحركة."
     }
    ]
   },
   {
    "id": "a1-20",
    "level": "A1",
    "order": 20,
    "source": "Nicos Weg A1 – Imperativ",
    "title": "الأمر Imperativ",
    "explanation": "أمر du: شيل st من صيغة du وغالبًا من غير e: Mach! Lern! Geh! لكن مع تغيير حرف العلة e→i بيبقى: Sprich! Lies! Iss! وأمر ihr زي المضارع من غير ضمير: Macht! Lernt! وأمر Sie بالمصدر + Sie: Machen Sie! Lernen Sie! الأفعال المنفصلة بادئتها في الآخر: Steh auf! Rufen Sie mich an!",
    "examples": [
     {
      "de": "Lies bitte den Text und schreib die Wörter!",
      "ar": "اقرا النص من فضلك واكتب الكلمات!"
     },
     {
      "de": "Kommen Sie bitte herein und setzen Sie sich!",
      "ar": "اتفضل ادخل واقعد من فضلك!"
     }
    ],
    "questions": [
     {
      "id": "a1-20-q1",
      "type": "write",
      "prompt": "اكتب أمر لصاحبك: اتعلم الكلمات واكتب جملة!",
      "answer": "Lern die Wörter und schreib einen Satz!",
      "accept": [
       "Lerne die Wörter und schreibe einen Satz!"
      ],
      "why": "أمر du من lernen/schreiben: lern, schreib."
     },
     {
      "id": "a1-20-q2",
      "type": "correct",
      "prompt": "صحح الأمر: Du sprichst langsam und du liest den Text! (المقصود أمر)",
      "answer": "Sprich langsam und lies den Text!",
      "accept": [],
      "why": "sprechen → sprich، وlesen → lies في الأمر."
     },
     {
      "id": "a1-20-q3",
      "type": "write",
      "prompt": "اكتب أمر رسمي: من فضلك كلمني بكرة وتعالى الساعة تمانية!",
      "answer": "Rufen Sie mich bitte morgen an und kommen Sie um acht Uhr!",
      "accept": [],
      "why": "أمر Sie بالمصدر + Sie، والبادئة an في الآخر."
     },
     {
      "id": "a1-20-q4",
      "type": "write",
      "prompt": "اكتب أمر لجماعة: اقعدوا وافتحوا الكتب! (ihr)",
      "answer": "Setzt euch und öffnet die Bücher!",
      "accept": [],
      "why": "أمر ihr زي صيغة ihr من غير ضمير."
     },
     {
      "id": "a1-20-q5",
      "type": "order",
      "prompt": "رتّب أمر: auf / steh / früh / morgen",
      "answer": "Steh morgen früh auf!",
      "accept": [],
      "why": "auf بادئة منفصلة في الآخر."
     },
     {
      "id": "a1-20-q6",
      "type": "write",
      "prompt": "اكتب أمر مهذب لصاحبك: كل ببطء واشرب مية!",
      "answer": "Iss bitte langsam und trink Wasser!",
      "accept": [
       "Iss langsam und trink bitte Wasser!"
      ],
      "why": "essen → iss، وtrinken → trink."
     }
    ]
   },
   {
    "id": "a1-21",
    "level": "A1",
    "order": 21,
    "source": "Nicos Weg A1 – Perfekt mit haben",
    "title": "الماضي Perfekt مع haben",
    "explanation": "Perfekt للماضي في الكلام: haben في المكان التاني + Partizip II في آخر الجملة. الأفعال المنتظمة: ge + جذر + t: machen → gemacht، lernen → gelernt، arbeiten → gearbeitet. الأفعال المنفصلة: eingekauft, aufgeräumt. والأفعال اللي آخرها -ieren من غير ge: studiert, telefoniert.",
    "examples": [
     {
      "de": "Ich habe gestern Deutsch gelernt und viel gearbeitet.",
      "ar": "أنا اتعلمت ألماني امبارح واشتغلت كتير."
     },
     {
      "de": "Wir haben am Samstag eingekauft.",
      "ar": "إحنا اتسوقنا يوم السبت."
     }
    ],
    "questions": [
     {
      "id": "a1-21-q1",
      "type": "write",
      "prompt": "اكتب في الماضي: امبارح أنا اتعلمت ألماني ولعبت كورة.",
      "answer": "Gestern habe ich Deutsch gelernt und Fußball gespielt.",
      "accept": [
       "Ich habe gestern Deutsch gelernt und Fußball gespielt."
      ],
      "why": "habe في المكان التاني وgelernt/gespielt في الآخر."
     },
     {
      "id": "a1-21-q2",
      "type": "correct",
      "prompt": "صحح: Er hat gestern gemacht seine Hausaufgaben.",
      "answer": "Er hat gestern seine Hausaufgaben gemacht.",
      "accept": [],
      "why": "Partizip II لازم في آخر الجملة."
     },
     {
      "id": "a1-21-q3",
      "type": "write",
      "prompt": "اكتب سؤال وجواب في الماضي: إنت اشتريت إيه؟ اشتريت كتاب وشنطة.",
      "answer": "Was hast du gekauft? Ich habe ein Buch und eine Tasche gekauft.",
      "accept": [],
      "why": "kaufen → gekauft."
     },
     {
      "id": "a1-21-q4",
      "type": "write",
      "prompt": "اكتب: هي درست في برلين واتكلمت في التليفون مع أمها. (studieren, telefonieren)",
      "answer": "Sie hat in Berlin studiert und mit ihrer Mutter telefoniert.",
      "accept": [],
      "why": "أفعال -ieren من غير ge."
     },
     {
      "id": "a1-21-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Wir ___ gestern ___ (einkaufen) und ___ (kochen).",
      "answer": "Wir haben gestern eingekauft und gekocht.",
      "accept": [],
      "why": "einkaufen → eingekauft، وkochen → gekocht."
     },
     {
      "id": "a1-21-q6",
      "type": "write",
      "prompt": "اكتب: إنتو اشتغلتوا امبارح؟ لأ، إحنا لعبنا مع الأطفال.",
      "answer": "Habt ihr gestern gearbeitet? Nein, wir haben mit den Kindern gespielt.",
      "accept": [],
      "why": "habt ihr gearbeitet وwir haben gespielt."
     }
    ]
   },
   {
    "id": "a1-22",
    "level": "A1",
    "order": 22,
    "source": "Nicos Weg A1 – Perfekt mit sein",
    "title": "الماضي Perfekt مع sein وأفعال شاذة",
    "explanation": "أفعال الحركة من مكان لمكان وتغيّر الحالة بتاخد sein: gehen → gegangen، kommen → gekommen، fahren → gefahren، aufstehen → aufgestanden، bleiben → geblieben، werden → geworden. وأفعال شاذة مهمة مع haben: essen → gegessen، trinken → getrunken، lesen → gelesen، sprechen → gesprochen، sehen → gesehen، schreiben → geschrieben، helfen → geholfen.",
    "examples": [
     {
      "de": "Ich bin gestern nach Berlin gefahren.",
      "ar": "أنا سافرت برلين امبارح."
     },
     {
      "de": "Sie hat einen Kaffee getrunken und ein Buch gelesen.",
      "ar": "هي شربت قهوة وقرات كتاب."
     }
    ],
    "questions": [
     {
      "id": "a1-22-q1",
      "type": "write",
      "prompt": "اكتب في الماضي: امبارح أنا رحت المدرسة ورجعت البيت بدري. (gehen, kommen)",
      "answer": "Gestern bin ich in die Schule gegangen und früh nach Hause gekommen.",
      "accept": [
       "Ich bin gestern in die Schule gegangen und früh nach Hause gekommen."
      ],
      "why": "gehen/kommen أفعال حركة بتاخد sein."
     },
     {
      "id": "a1-22-q2",
      "type": "correct",
      "prompt": "صحح: Er hat nach Hause gegangen und sie hat früh aufgestanden.",
      "answer": "Er ist nach Hause gegangen und sie ist früh aufgestanden.",
      "accept": [],
      "why": "gegangen/aufgestanden بياخدوا sein."
     },
     {
      "id": "a1-22-q3",
      "type": "write",
      "prompt": "اكتب: إحنا أكلنا رز وشربنا شاي واتكلمنا ألماني.",
      "answer": "Wir haben Reis gegessen, Tee getrunken und Deutsch gesprochen.",
      "accept": [],
      "why": "gegessen, getrunken, gesprochen مع haben."
     },
     {
      "id": "a1-22-q4",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: إنت سافرت فين في الإجازة؟ سافرت مصر.",
      "answer": "Wohin bist du im Urlaub gefahren? Ich bin nach Ägypten gefahren.",
      "accept": [],
      "why": "fahren بياخد sein وPartizip gefahren."
     },
     {
      "id": "a1-22-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Sie ___ gestern zu Hause ___ (bleiben) und einen Film ___ (sehen).",
      "answer": "Sie ist gestern zu Hause geblieben und hat einen Film gesehen.",
      "accept": [],
      "why": "bleiben مع sein، وsehen مع haben."
     },
     {
      "id": "a1-22-q6",
      "type": "write",
      "prompt": "اكتب: هو كتب إيميل وساعد أخوه وبعدين نام؟ لا، راح ينام. (استخدم gehen)",
      "answer": "Er hat eine E-Mail geschrieben, seinem Bruder geholfen und ist dann schlafen gegangen.",
      "accept": [],
      "why": "geschrieben/geholfen مع haben، وschlafen gegangen مع sein."
     }
    ]
   },
   {
    "id": "a1-23",
    "level": "A1",
    "order": 23,
    "source": "Nicos Weg A1 – war und hatte",
    "title": "الماضي البسيط war / hatte",
    "explanation": "sein وhaben في الماضي غالبًا بنستخدم Präteritum حتى في الكلام: sein → ich war, du warst, er war, wir waren, ihr wart, sie waren. وhaben → ich hatte, du hattest, er hatte, wir hatten, ihr hattet, sie hatten. بنقول: Gestern war ich krank. Ich hatte keine Zeit.",
    "examples": [
     {
      "de": "Gestern war ich zu Hause und hatte viel Zeit.",
      "ar": "امبارح كنت في البيت وكان عندي وقت كتير."
     },
     {
      "de": "Wart ihr gestern in der Schule?",
      "ar": "إنتو كنتو في المدرسة امبارح؟"
     }
    ],
    "questions": [
     {
      "id": "a1-23-q1",
      "type": "write",
      "prompt": "اكتب: امبارح كنت تعبان ومعنديش وقت.",
      "answer": "Gestern war ich müde und ich hatte keine Zeit.",
      "accept": [
       "Gestern war ich müde und hatte keine Zeit."
      ],
      "why": "war لـ sein وhatte لـ haben في الماضي."
     },
     {
      "id": "a1-23-q2",
      "type": "correct",
      "prompt": "صحح: Du war gestern hier und er hattest ein Auto.",
      "answer": "Du warst gestern hier und er hatte ein Auto.",
      "accept": [],
      "why": "du warst وer hatte."
     },
     {
      "id": "a1-23-q3",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: إنتو كنتو فين امبارح؟ كنا في البيت.",
      "answer": "Wo wart ihr gestern? Wir waren zu Hause.",
      "accept": [],
      "why": "ihr wart وwir waren."
     },
     {
      "id": "a1-23-q4",
      "type": "write",
      "prompt": "اكتب: هي كان عندها عربية، بس العربية كانت قديمة.",
      "answer": "Sie hatte ein Auto, aber das Auto war alt.",
      "accept": [],
      "why": "hatte للملكية وwar للوصف."
     },
     {
      "id": "a1-23-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: ___ du gestern krank? Ja, ich ___ Fieber.",
      "answer": "Warst du gestern krank? Ja, ich hatte Fieber.",
      "accept": [],
      "why": "warst du وich hatte."
     },
     {
      "id": "a1-23-q6",
      "type": "write",
      "prompt": "اكتب: إحنا كان عندنا درس امبارح والمدرس كان لطيف.",
      "answer": "Wir hatten gestern Unterricht und der Lehrer war nett.",
      "accept": [],
      "why": "wir hatten وder Lehrer war."
     }
    ]
   },
   {
    "id": "a1-24",
    "level": "A1",
    "order": 24,
    "source": "Nicos Weg A1 – Gern und Hobbys",
    "title": "gern / lieber / am liebsten",
    "explanation": "gern بعد الفعل يعني بحب أعمل كده: Ich lerne gern Deutsch. وnicht gern يعني مش بحب. المقارنة: gern → lieber (أفضل) → am liebsten (الأفضل خالص). مثال: Ich trinke gern Tee, aber lieber Kaffee. Am liebsten trinke ich Wasser. خلي بالك ترتيب الجملة لو بدأنا بـ am liebsten الفعل ييجي تاني.",
    "examples": [
     {
      "de": "Ich spiele gern Fußball, aber ich schwimme lieber.",
      "ar": "أنا بحب ألعب كورة، بس بفضل العوم."
     },
     {
      "de": "Am liebsten lerne ich am Morgen.",
      "ar": "أكتر وقت بحب أتعلم فيه هو الصبح."
     }
    ],
    "questions": [
     {
      "id": "a1-24-q1",
      "type": "write",
      "prompt": "اكتب: أنا بحب أتعلم ألماني، بس مش بحب أشتغل بالليل.",
      "answer": "Ich lerne gern Deutsch, aber ich arbeite nicht gern in der Nacht.",
      "accept": [
       "Ich lerne gern Deutsch, aber ich arbeite nachts nicht gern."
      ],
      "why": "gern بعد الفعل، وnicht gern للنفي."
     },
     {
      "id": "a1-24-q2",
      "type": "correct",
      "prompt": "صحح: Ich gern trinke Kaffee und lieber ich trinke Tee.",
      "answer": "Ich trinke gern Kaffee und ich trinke lieber Tee.",
      "accept": [
       "Ich trinke gern Kaffee, aber lieber trinke ich Tee."
      ],
      "why": "gern/lieber بعد الفعل، والفعل في المكان التاني."
     },
     {
      "id": "a1-24-q3",
      "type": "write",
      "prompt": "اكتب: هي بتحب تقرا، بس بتفضل تتفرج على أفلام.",
      "answer": "Sie liest gern, aber sie sieht lieber Filme.",
      "accept": [],
      "why": "lieber يعني بتفضل أكتر."
     },
     {
      "id": "a1-24-q4",
      "type": "write",
      "prompt": "اكتب: أكتر حاجة بحبها أشرب قهوة الصبح.",
      "answer": "Am liebsten trinke ich am Morgen Kaffee.",
      "accept": [
       "Ich trinke am liebsten am Morgen Kaffee."
      ],
      "why": "am liebsten للأفضل خالص."
     },
     {
      "id": "a1-24-q5",
      "type": "order",
      "prompt": "رتّب: lieber / ich / fahre / mit dem Bus",
      "answer": "Ich fahre lieber mit dem Bus.",
      "accept": [
       "Lieber fahre ich mit dem Bus."
      ],
      "why": "lieber بعد الفعل أو في الأول مع الفعل تاني."
     },
     {
      "id": "a1-24-q6",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: إنت بتحب تلعب كورة؟ أيوه، بس بفضل العوم.",
      "answer": "Spielst du gern Fußball? Ja, aber ich schwimme lieber.",
      "accept": [],
      "why": "gern في السؤال وlieber في المقارنة."
     }
    ]
   },
   {
    "id": "a1-25",
    "level": "A1",
    "order": 25,
    "source": "Nicos Weg A1 – Vergleichen",
    "title": "المقارنة: größer als / am größten",
    "explanation": "المقارنة بنضيف er للصفة + als: groß → größer als، klein → kleiner als، alt → älter als، jung → jünger als. والتفضيل am + sten مع Umlaut غالبًا: am größten, am ältesten. صفات شاذة: gut → besser → am besten، viel → mehr → am meisten، gern → lieber → am liebsten. المساواة: so ... wie: Er ist so groß wie ich.",
    "examples": [
     {
      "de": "Berlin ist größer als München.",
      "ar": "برلين أكبر من ميونخ."
     },
     {
      "de": "Mein Bruder ist älter als ich, aber meine Schwester ist am ältesten.",
      "ar": "أخويا أكبر مني، بس أختي هي الأكبر."
     }
    ],
    "questions": [
     {
      "id": "a1-25-q1",
      "type": "write",
      "prompt": "اكتب: بيتي أصغر من بيتك، بس شقتي أجدد من شقتك.",
      "answer": "Mein Haus ist kleiner als dein Haus, aber meine Wohnung ist neuer als deine Wohnung.",
      "accept": [],
      "why": "kleiner als وneuer als."
     },
     {
      "id": "a1-25-q2",
      "type": "correct",
      "prompt": "صحح: Er ist mehr groß wie ich und sie ist die am größten.",
      "answer": "Er ist größer als ich und sie ist am größten.",
      "accept": [],
      "why": "größer als للمقارنة وam größten للتفضيل."
     },
     {
      "id": "a1-25-q3",
      "type": "write",
      "prompt": "اكتب: الألماني أصعب من الإنجليزي؟ لأ، الألماني أسهل بالنسبالي.",
      "answer": "Ist Deutsch schwerer als Englisch? Nein, Deutsch ist für mich leichter.",
      "accept": [],
      "why": "schwerer als وleichter."
     },
     {
      "id": "a1-25-q4",
      "type": "write",
      "prompt": "اكتب: هي بتتكلم ألماني أحسن مني، وهو بيتكلم أحسن واحد فينا.",
      "answer": "Sie spricht besser Deutsch als ich und er spricht am besten von uns.",
      "accept": [
       "Sie spricht besser Deutsch als ich, und er spricht von uns am besten."
      ],
      "why": "gut → besser → am besten."
     },
     {
      "id": "a1-25-q5",
      "type": "fill",
      "prompt": "املأ وكتب الجملة كاملة: Heute ist es ___ (kalt) als gestern und morgen ist es ___ (kalt).",
      "answer": "Heute ist es kälter als gestern und morgen ist es am kältesten.",
      "accept": [],
      "why": "kalt → kälter → am kältesten."
     },
     {
      "id": "a1-25-q6",
      "type": "write",
      "prompt": "اكتب: أنا طويل زي أخويا، بس هو أقوى مني.",
      "answer": "Ich bin so groß wie mein Bruder, aber er ist stärker als ich.",
      "accept": [],
      "why": "so groß wie للمساواة وstärker als للمقارنة."
     }
    ]
   },
   {
    "id": "a1-26",
    "level": "A1",
    "order": 26,
    "source": "Nicos Weg A1 – Es gibt und Wiederholung",
    "title": "es gibt ومراجعة شاملة A1",
    "explanation": "es gibt + Akkusativ يعني فيه/يوجد: Es gibt einen Park in der Stadt. Es gibt keine Zeit. بنستخدمها للوجود العام، وغير ist/sind لحاجة معروفة ومحددة. دي مراجعة بتجمع أهم A1: أدوات، مفعول، نفي، أفعال ناقصة ومنفصلة، وماضي.",
    "examples": [
     {
      "de": "In meiner Stadt gibt es einen großen Park und viele Cafés.",
      "ar": "في مدينتي فيه جنينة كبيرة وكافيهات كتير."
     },
     {
      "de": "Es gibt heute keinen Unterricht.",
      "ar": "مفيش درس النهاردة."
     }
    ],
    "questions": [
     {
      "id": "a1-26-q1",
      "type": "write",
      "prompt": "اكتب: في الحي بتاعي فيه سوبر ماركت ومدرسة وجنينة. (in meinem Viertel)",
      "answer": "In meinem Viertel gibt es einen Supermarkt, eine Schule und einen Park.",
      "accept": [],
      "why": "es gibt + Akkusativ: einen, eine, einen."
     },
     {
      "id": "a1-26-q2",
      "type": "correct",
      "prompt": "صحح: Es gibt ein Mann hier und es gibt kein Zeit.",
      "answer": "Es gibt einen Mann hier und es gibt keine Zeit.",
      "accept": [],
      "why": "einen Mann مذكر مفعول، وkeine Zeit مؤنثة."
     },
     {
      "id": "a1-26-q3",
      "type": "write",
      "prompt": "اكتب جملة شاملة: امبارح كنت في البيت عشان كان لازم أتعلم ألماني.",
      "answer": "Gestern war ich zu Hause, denn ich musste Deutsch lernen.",
      "accept": [
       "Gestern war ich zu Hause, weil ich Deutsch lernen musste."
      ],
      "why": "war للماضي، وdenn بتربط جملتين والفعل musste في المكان التاني بعدها."
     },
     {
      "id": "a1-26-q4",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: فيه محطة قريبة؟ أيوه، المحطة جنب المدرسة.",
      "answer": "Gibt es einen Bahnhof in der Nähe? Ja, der Bahnhof ist neben der Schule.",
      "accept": [],
      "why": "einen Bahnhof بعد es gibt، وneben der Schule مكان ثابت."
     },
     {
      "id": "a1-26-q5",
      "type": "write",
      "prompt": "اكتب: أنا بقوم بدري، بروح الشغل بالأوتوبيس، وبالليل بتعلم ألماني.",
      "answer": "Ich stehe früh auf, ich fahre mit dem Bus zur Arbeit und am Abend lerne ich Deutsch.",
      "accept": [
       "Ich stehe früh auf, fahre mit dem Bus zur Arbeit und lerne am Abend Deutsch."
      ],
      "why": "auf منفصلة، وmit dem Bus، وam Abend مع الفعل تاني."
     },
     {
      "id": "a1-26-q6",
      "type": "write",
      "prompt": "اكتب في الماضي: إحنا اشترينا أكل، طبخنا مع بعض، وبعدين اتفرجنا على فيلم.",
      "answer": "Wir haben Essen gekauft, zusammen gekocht und dann einen Film gesehen.",
      "accept": [],
      "why": "Perfekt مع haben والـPartizip في آخر كل جزء."
     }
    ]
   }
  ],
  "A2": [
   {
    "id": "a2-01",
    "level": "A2",
    "order": 1,
    "source": "Nicos Weg A2 – Damals / الماضي البسيط",
    "title": "Präteritum: sein وhaben والأفعال المساعدة الناقصة (Modalverben)",
    "explanation": "في الكلام اليومي الماضي غالبًا Perfekt، لكن sein وhaben والـModalverben بنستخدمهم كتير في Präteritum حتى في الكلام. sein: ich war, du warst, er/sie war, wir waren, ihr wart, sie waren. haben: ich hatte, du hattest, er hatte, wir hatten, ihr hattet, sie hatten. الـModal بيخسر الـUmlaut غالبًا وياخد -te: können→konnte، müssen→musste، dürfen→durfte، wollen→wollte، sollen→sollte، mögen→mochte. الفعل الأساسي بيروح آخر الجملة في المصدر: Ich konnte gestern nicht kommen. خد بالك: möchte دي Konjunktiv II مش Präteritum.",
    "examples": [
     {
      "de": "Als Kind durfte ich nicht lange fernsehen, aber ich wollte immer wach bleiben.",
      "ar": "وأنا طفل ماكانش مسموح لي أتفرج على التلفزيون كتير، بس كنت دايمًا عايز أفضل صاحي."
     },
     {
      "de": "Gestern war ich krank und musste zu Hause bleiben.",
      "ar": "إمبارح كنت تعبان واضطريت أقعد في البيت."
     }
    ],
    "questions": [
     {
      "id": "a2-01-q1",
      "type": "write",
      "prompt": "اكتب بالألماني: إمبارح ماقدرناش نيجي لأن القطر كان متأخر.",
      "answer": "Gestern konnten wir nicht kommen, weil der Zug Verspätung hatte.",
      "accept": [
       "Wir konnten gestern nicht kommen, weil der Zug Verspätung hatte."
      ],
      "why": "konnten ماضي können، وhatte ماضي haben، والفعل kommen في الآخر."
     },
     {
      "id": "a2-01-q2",
      "type": "write",
      "prompt": "اكتب: لما كنت صغير، كان لازم أروح المدرسة مشي.",
      "answer": "Als ich klein war, musste ich zu Fuß zur Schule gehen.",
      "accept": [
       "Als ich ein Kind war, musste ich zu Fuß zur Schule gehen."
      ],
      "why": "war من sein وmusste من müssen، وgehen مصدر في الآخر."
     },
     {
      "id": "a2-01-q3",
      "type": "correct",
      "prompt": "صحّح الجملة: Ich könnte gestern nicht arbeiten, weil ich krank war.",
      "answer": "Ich konnte gestern nicht arbeiten, weil ich krank war.",
      "accept": [],
      "why": "للماضي الحقيقي بنقول konnte، أما könnte فهي احتمال/أدب."
     },
     {
      "id": "a2-01-q4",
      "type": "write",
      "prompt": "اكتب: هي كان عندها وقت، بس ماكانتش عايزة تساعدنا.",
      "answer": "Sie hatte Zeit, aber sie wollte uns nicht helfen.",
      "accept": [],
      "why": "hatte وwollte في الماضي، وhelfen مصدر آخر الجملة."
     },
     {
      "id": "a2-01-q5",
      "type": "order",
      "prompt": "رتّب: durften / wir / im Garten / als Kinder / spielen / nicht",
      "answer": "Als Kinder durften wir nicht im Garten spielen.",
      "accept": [
       "Wir durften als Kinder nicht im Garten spielen."
      ],
      "why": "durften في المكان التاني، وspielen في الآخر."
     },
     {
      "id": "a2-01-q6",
      "type": "write",
      "prompt": "اكتب سؤال مهذب في الماضي: هل كان مسموح لك تسوق العربية لوحدك؟",
      "answer": "Durftest du das Auto allein fahren?",
      "accept": [
       "Durftest du allein Auto fahren?"
      ],
      "why": "سؤال بـdurftest والفعل fahren في الآخر."
     }
    ]
   },
   {
    "id": "a2-02",
    "level": "A2",
    "order": 2,
    "source": "Nicos Weg A2 – Damals / حكاية اللي حصل",
    "title": "Perfekt: تكوين Partizip II بأنواعه",
    "explanation": "الـPerfekt = haben/sein في المكان التاني + Partizip II آخر الجملة. الفعل المنتظم: ge- + الجذر + -t زي gemacht, gelernt، ولو الجذر بينتهي بـ-d/t بنزود -et: gearbeitet, gewartet. الأفعال القوية بتتغير وغالبًا تنتهي بـ-en: sehen→gesehen، schreiben→geschrieben، geben→gegeben، دي تتحفظ مع الفعل. الفعل المنفصل: ge بتدخل في النص: aufstehen→aufgestanden، einkaufen→eingekauft. الفعل اللي بيبدأ بـbe-, er-, ver-, ent- أو بينتهي بـ-ieren مابياخدش ge: besucht, erklärt, verloren, studiert.",
    "examples": [
     {
      "de": "Ich habe gestern meine Eltern besucht und wir haben zusammen gekocht.",
      "ar": "زرت أهلي إمبارح وطبخنا مع بعض."
     },
     {
      "de": "Sie hat den Brief geschrieben, aber sie hat ihn nicht abgeschickt.",
      "ar": "هي كتبت الجواب، بس مابعتتهوش."
     }
    ],
    "questions": [
     {
      "id": "a2-02-q1",
      "type": "write",
      "prompt": "اكتب في Perfekt: أنا صحيت بدري، فطرت، وبعدين اشتريت خضار.",
      "answer": "Ich bin früh aufgestanden, habe gefrühstückt und dann Gemüse eingekauft.",
      "accept": [
       "Ich bin früh aufgestanden, habe gefrühstückt und habe dann Gemüse eingekauft."
      ],
      "why": "aufgestanden وeingekauft أفعال منفصلة، وgefrühstückt منتظم."
     },
     {
      "id": "a2-02-q2",
      "type": "write",
      "prompt": "اكتب: هو شرح الدرس، بس إحنا مافهمناش كل حاجة.",
      "answer": "Er hat die Lektion erklärt, aber wir haben nicht alles verstanden.",
      "accept": [],
      "why": "erklärt وverstanden من غير ge لأنهم بيبدأوا بـer-/ver-."
     },
     {
      "id": "a2-02-q3",
      "type": "correct",
      "prompt": "صحّح: Ich habe gestern meinen Freund geholfen und lange gewartet.",
      "answer": "Ich habe gestern meinem Freund geholfen und lange gewartet.",
      "accept": [],
      "why": "helfen بياخد Dativ: meinem Freund، وgewartet بـ-et."
     },
     {
      "id": "a2-02-q4",
      "type": "write",
      "prompt": "اكتب: هل قرأت الكتاب اللي اديتهولك؟",
      "answer": "Hast du das Buch gelesen, das ich dir gegeben habe?",
      "accept": [],
      "why": "gelesen وgegeben أفعال قوية بتنتهي بـ-en."
     },
     {
      "id": "a2-02-q5",
      "type": "fill",
      "prompt": "كمّل بـPartizip II: Sie hat den ganzen Tag ___ (arbeiten) und abends noch Deutsch ___ (studieren).",
      "answer": "Sie hat den ganzen Tag gearbeitet und abends noch Deutsch studiert.",
      "accept": [],
      "why": "gearbeitet بـ-et، وstudiert من غير ge عشان -ieren."
     },
     {
      "id": "a2-02-q6",
      "type": "write",
      "prompt": "اكتب: إحنا فقدنا المفتاح، فاتصلنا بصاحب الشقة.",
      "answer": "Wir haben den Schlüssel verloren, deshalb haben wir den Vermieter angerufen.",
      "accept": [
       "Wir haben den Schlüssel verloren und deshalb den Vermieter angerufen."
      ],
      "why": "verloren من غير ge، وangerufen فعل منفصل."
     }
    ]
   },
   {
    "id": "a2-03",
    "level": "A2",
    "order": 3,
    "source": "Nicos Weg A2 – Unterwegs / Bahnreisen",
    "title": "Perfekt مع sein ولا haben؟",
    "explanation": "أغلب الأفعال بتاخد haben. بنستخدم sein مع أفعال الحركة من مكان لمكان (gehen, fahren, kommen, fliegen, laufen) وأفعال تغيّر الحالة (aufwachen, einschlafen, sterben, werden) وكمان sein, bleiben, passieren. لو الفعل له مفعول مباشر غالبًا haben حتى لو فيه حركة: Ich habe das Auto gefahren (سقت العربية بنفسي كشيء)، لكن Ich bin nach Berlin gefahren (سافرت لبرلين). ولو الحركة من غير وجهة/هدف واضح ممكن haben في سياقات زي Ich habe den ganzen Tag getanzt.",
    "examples": [
     {
      "de": "Wir sind gestern spät nach Hause gekommen, weil der Bus langsam gefahren ist.",
      "ar": "رجعنا البيت متأخر إمبارح لأن الأتوبيس كان ماشي ببطء."
     },
     {
      "de": "Er ist auf dem Sofa eingeschlafen und erst am Morgen aufgewacht.",
      "ar": "هو نام على الكنبة وصحي الصبح بس."
     }
    ],
    "questions": [
     {
      "id": "a2-03-q1",
      "type": "write",
      "prompt": "اكتب: سافرنا بالقطار لميونخ ووصلنا الساعة تسعة.",
      "answer": "Wir sind mit dem Zug nach München gefahren und um neun Uhr angekommen.",
      "accept": [
       "Wir sind mit dem Zug nach München gefahren und sind um neun Uhr angekommen."
      ],
      "why": "fahren وankommen حركة لوجهة، فبياخدوا sein."
     },
     {
      "id": "a2-03-q2",
      "type": "write",
      "prompt": "اكتب: هي بقيت في البيت لأنها تعبت فجأة.",
      "answer": "Sie ist zu Hause geblieben, weil sie plötzlich krank geworden ist.",
      "accept": [],
      "why": "bleiben وwerden بياخدوا sein."
     },
     {
      "id": "a2-03-q3",
      "type": "correct",
      "prompt": "صحّح: Ich habe gestern nach Köln geflogen.",
      "answer": "Ich bin gestern nach Köln geflogen.",
      "accept": [],
      "why": "fliegen لوجهة بياخد sein."
     },
     {
      "id": "a2-03-q4",
      "type": "write",
      "prompt": "اكتب: هو ساق العربية الجديدة، وبعدين راح الشغل مشي.",
      "answer": "Er hat das neue Auto gefahren und ist dann zu Fuß zur Arbeit gegangen.",
      "accept": [],
      "why": "الأولى مفعول مباشر فـhaben، والتانية حركة لوجهة فـsein."
     },
     {
      "id": "a2-03-q5",
      "type": "order",
      "prompt": "رتّب: ist / was / gestern / passiert / hier",
      "answer": "Was ist gestern hier passiert?",
      "accept": [],
      "why": "passieren بياخد sein: ist passiert."
     },
     {
      "id": "a2-03-q6",
      "type": "write",
      "prompt": "اكتب: نمت بسرعة لأني كنت تعبان جدًا.",
      "answer": "Ich bin schnell eingeschlafen, weil ich sehr müde war.",
      "accept": [],
      "why": "einschlafen تغيّر حالة فبياخد sein."
     }
    ]
   },
   {
    "id": "a2-04",
    "level": "A2",
    "order": 4,
    "source": "Nicos Weg A2 – Das Leben heute und damals",
    "title": "als وwenn: لما في الماضي ولما في الحاضر/المستقبل",
    "explanation": "als لحدث واحد حصل مرة في الماضي: Als ich in Ägypten war, ... أما wenn فهي لحدث متكرر في الماضي (كل ما) أو شرط في الحاضر/المستقبل: Wenn ich Zeit habe, lerne ich Deutsch. الاتنين جمل فرعية، الفعل المتصرف بيروح الآخر، ولو الجملة الفرعية بدأت الكلام، الفعل في الجملة الرئيسية بييجي مباشرة بعد الفاصلة: Wenn es regnet, bleibe ich zu Hause. ماتخلطش als بتاعة المقارنة (größer als) مع als بتاعة الوقت.",
    "examples": [
     {
      "de": "Als ich ein Kind war, habe ich oft auf der Straße gespielt.",
      "ar": "لما كنت طفل، كنت بلعب كتير في الشارع."
     },
     {
      "de": "Wenn ich müde bin, trinke ich einen Kaffee und mache eine Pause.",
      "ar": "لما بكون تعبان، بشرب قهوة وآخد استراحة."
     }
    ],
    "questions": [
     {
      "id": "a2-04-q1",
      "type": "write",
      "prompt": "اكتب: لما وصلت ألمانيا أول مرة، ماكنتش أعرف حد.",
      "answer": "Als ich zum ersten Mal in Deutschland angekommen bin, kannte ich niemanden.",
      "accept": [
       "Als ich zum ersten Mal nach Deutschland gekommen bin, kannte ich niemanden."
      ],
      "why": "حدث ماضي واحد بـals، والفعل angekommen bin آخر الجملة الفرعية."
     },
     {
      "id": "a2-04-q2",
      "type": "write",
      "prompt": "اكتب: كل ما كان بيبقى عندي وقت زمان، كنت بزور جدتي.",
      "answer": "Wenn ich früher Zeit hatte, habe ich meine Großmutter besucht.",
      "accept": [],
      "why": "تكرار في الماضي بـwenn مش als."
     },
     {
      "id": "a2-04-q3",
      "type": "correct",
      "prompt": "صحّح: Als ich morgen Zeit habe, rufe ich dich an.",
      "answer": "Wenn ich morgen Zeit habe, rufe ich dich an.",
      "accept": [],
      "why": "المستقبل/الشرط بـwenn."
     },
     {
      "id": "a2-04-q4",
      "type": "write",
      "prompt": "اكتب: لما يخلص الشغل، هنروح نشتري أكل.",
      "answer": "Wenn die Arbeit fertig ist, gehen wir Essen einkaufen.",
      "accept": [
       "Wenn wir mit der Arbeit fertig sind, gehen wir Essen einkaufen."
      ],
      "why": "بعد جملة wenn الفعل gehen بييجي مباشرة."
     },
     {
      "id": "a2-04-q5",
      "type": "order",
      "prompt": "رتّب: als / er / den Brief / gelesen hat / war / er / traurig",
      "answer": "Als er den Brief gelesen hat, war er traurig.",
      "accept": [],
      "why": "في جملة als الـPerfekt بيبقى gelesen hat في الآخر."
     },
     {
      "id": "a2-04-q6",
      "type": "write",
      "prompt": "اكتب: لما كنت عايش في مصر، كنت بشتغل مع أخويا.",
      "answer": "Als ich in Ägypten gelebt habe, habe ich mit meinem Bruder gearbeitet.",
      "accept": [
       "Als ich in Ägypten wohnte, habe ich mit meinem Bruder gearbeitet."
      ],
      "why": "فترة ماضية محددة بـals."
     }
    ]
   },
   {
    "id": "a2-05",
    "level": "A2",
    "order": 5,
    "source": "Nicos Weg A2 – Der Umzug / Im Hotel",
    "title": "حروف الجر الثنائية Wechselpräpositionen: Wo؟ وWohin؟",
    "explanation": "تسع حروف: an, auf, hinter, in, neben, über, unter, vor, zwischen. لو بنجاوب على Wo؟ (مكان ثابت) بنستخدم Dativ: Das Buch liegt auf dem Tisch. لو بنجاوب على Wohin؟ (اتجاه/حركة لهدف) بنستخدم Akkusativ: Ich lege das Buch auf den Tisch. اختصارات مهمة: in dem=im، in das=ins، an dem=am، an das=ans. السؤال نفسه بيحدد الحالة، مش الفعل لوحده.",
    "examples": [
     {
      "de": "Die Lampe steht neben dem Bett, aber ich stelle sie ans Fenster.",
      "ar": "اللمبة جنب السرير، بس أنا بحطها عند الشباك."
     },
     {
      "de": "Wir hängen das Bild über das Sofa, weil es dort besser aussieht.",
      "ar": "بنعلّق الصورة فوق الكنبة لأن شكلها هناك أحلى."
     }
    ],
    "questions": [
     {
      "id": "a2-05-q1",
      "type": "write",
      "prompt": "اكتب جملتين: الكرسي ورا الباب. حرّك الكرسي ورا الباب (أمر بصيغة du).",
      "answer": "Der Stuhl steht hinter der Tür. Stell den Stuhl hinter die Tür!",
      "accept": [],
      "why": "مكان ثابت Dativ: hinter der، واتجاه Akkusativ: hinter die."
     },
     {
      "id": "a2-05-q2",
      "type": "write",
      "prompt": "اكتب: حطيت المفاتيح في الشنطة، ودلوقتي هي في الشنطة.",
      "answer": "Ich habe die Schlüssel in die Tasche gelegt, und jetzt sind sie in der Tasche.",
      "accept": [],
      "why": "in die للاتجاه، وin der للمكان."
     },
     {
      "id": "a2-05-q3",
      "type": "correct",
      "prompt": "صحّح: Ich lege das Handy auf dem Tisch.",
      "answer": "Ich lege das Handy auf den Tisch.",
      "accept": [],
      "why": "legen اتجاه فـAkkusativ: auf den."
     },
     {
      "id": "a2-05-q4",
      "type": "write",
      "prompt": "اكتب: القطة نايمة تحت السرير، بس من شوية جريت تحت السرير.",
      "answer": "Die Katze schläft unter dem Bett, aber vorhin ist sie unter das Bett gelaufen.",
      "accept": [],
      "why": "schlafen مكان Dativ، وlaufen لهدف Akkusativ."
     },
     {
      "id": "a2-05-q5",
      "type": "fill",
      "prompt": "كمّل: Das Bild hängt an ___ Wand (die). Häng es bitte an ___ andere Wand!",
      "answer": "Das Bild hängt an der Wand. Häng es bitte an die andere Wand!",
      "accept": [],
      "why": "hängen ثابت Dativ، وhängen بمعنى علّق اتجاه Akkusativ."
     },
     {
      "id": "a2-05-q6",
      "type": "write",
      "prompt": "اكتب: قعدنا بين الشباك والباب لأن المكان كان فاضي.",
      "answer": "Wir haben uns zwischen das Fenster und die Tür gesetzt, weil der Platz frei war.",
      "accept": [],
      "why": "sich setzen اتجاه فـAkkusativ بعد zwischen."
     }
    ]
   },
   {
    "id": "a2-06",
    "level": "A2",
    "order": 6,
    "source": "Nicos Weg A2 – Stadt oder Land? / Anders als ihr",
    "title": "المقارنة والتفضيل Komparativ وSuperlativ",
    "explanation": "المقارنة: صفة + -er + als: größer als, schneller als. التفضيل قبل الاسم: der/die/das + صفة + -ste + نهاية صفة: der größte Mann، وبعد فعل sein بنقول am + -sten: Er ist am größten. صفات قصيرة كتير بتاخد Umlaut: alt→älter→am ältesten، groß→größer، jung→jünger. شاذة مهمة: gut→besser→am besten، viel→mehr→am meisten، gern→lieber→am liebsten. المساواة: genauso/so + صفة + wie. ماتقولش mehr gut ولا wie بعد المقارنة.",
    "examples": [
     {
      "de": "Das Leben auf dem Land ist ruhiger als in der Stadt, aber die Stadt ist interessanter.",
      "ar": "الحياة في الريف أهدى من المدينة، بس المدينة أكثر إثارة."
     },
     {
      "de": "Von allen Kollegen arbeitet Ahmed am schnellsten und am genauesten.",
      "ar": "من بين كل الزملاء، أحمد بيشتغل أسرع وأدق واحد."
     }
    ],
    "questions": [
     {
      "id": "a2-06-q1",
      "type": "write",
      "prompt": "اكتب: أخويا أكبر مني بسنتين، بس أنا أطول منه.",
      "answer": "Mein Bruder ist zwei Jahre älter als ich, aber ich bin größer als er.",
      "accept": [],
      "why": "älter وgrößer بـUmlaut وبعدهم als."
     },
     {
      "id": "a2-06-q2",
      "type": "write",
      "prompt": "اكتب: ده أرخص موبايل في المحل، بس مش الأحسن.",
      "answer": "Das ist das billigste Handy im Geschäft, aber nicht das beste.",
      "accept": [],
      "why": "التفضيل قبل الاسم: das billigste / das beste."
     },
     {
      "id": "a2-06-q3",
      "type": "correct",
      "prompt": "صحّح: Deutsch ist mehr schwer wie Englisch.",
      "answer": "Deutsch ist schwerer als Englisch.",
      "accept": [],
      "why": "المقارنة بـ-er وبعدها als."
     },
     {
      "id": "a2-06-q4",
      "type": "write",
      "prompt": "اكتب: أنا بحب الشاي أكتر من القهوة، وبحب العصير أكتر حاجة.",
      "answer": "Ich trinke lieber Tee als Kaffee, und am liebsten trinke ich Saft.",
      "accept": [],
      "why": "gern→lieber→am liebsten."
     },
     {
      "id": "a2-06-q5",
      "type": "order",
      "prompt": "رتّب: genauso / ist / meine Wohnung / groß / wie / deine",
      "answer": "Meine Wohnung ist genauso groß wie deine.",
      "accept": [],
      "why": "المساواة بـgenauso ... wie."
     },
     {
      "id": "a2-06-q6",
      "type": "write",
      "prompt": "اكتب: كل ما أذاكر أكتر، كل ما أفهم أسرع. (je ... desto)",
      "answer": "Je mehr ich lerne, desto schneller verstehe ich.",
      "accept": [],
      "why": "je + مقارنة في الفرعية، وdesto + مقارنة والفعل في المكان التاني."
     }
    ]
   },
   {
    "id": "a2-07",
    "level": "A2",
    "order": 7,
    "source": "Nicos Weg A2 – Ich bin neu hier",
    "title": "Konjunktiv II للأدب والطلب: würde, könnte, hätte gern",
    "explanation": "للطلب المهذب والرغبة بنستخدم صيغ Konjunktiv II: ich hätte gern (عايز/أود)، Könnten Sie mir helfen? (ممكن تساعدني؟)، Würden Sie das bitte wiederholen? التركيب العام: würde + مصدر آخر الجملة: Ich würde gern in Deutschland arbeiten. وكمان wäre (يكون) وhätte (يكون عنده) للتمني والافتراض: Wenn ich Zeit hätte, würde ich mehr lernen. الفرق بين möchte وhätte gern بسيط؛ الاتنين مهذبين، وhätte gern شائعة في الطلب والأكل.",
    "examples": [
     {
      "de": "Entschuldigung, könnten Sie mir bitte sagen, wo der Bahnhof ist?",
      "ar": "معذرة، ممكن تقولي المحطة فين؟"
     },
     {
      "de": "Ich hätte gern einen Termin am Montag, wenn das möglich wäre.",
      "ar": "أود آخد معاد يوم الاتنين لو ده ممكن."
     }
    ],
    "questions": [
     {
      "id": "a2-07-q1",
      "type": "write",
      "prompt": "اكتب طلب مهذب: ممكن تفتح الشباك؟ الجو حر هنا.",
      "answer": "Könnten Sie bitte das Fenster öffnen? Es ist heiß hier.",
      "accept": [
       "Würden Sie bitte das Fenster öffnen? Es ist heiß hier."
      ],
      "why": "Könnten Sie أرقى من Können Sie في الطلب."
     },
     {
      "id": "a2-07-q2",
      "type": "write",
      "prompt": "اكتب: لو كان عندي فلوس أكتر، كنت سافرت لأهلي كل شهر.",
      "answer": "Wenn ich mehr Geld hätte, würde ich jeden Monat zu meiner Familie reisen.",
      "accept": [],
      "why": "hätte في الشرط وwürde + مصدر في النتيجة."
     },
     {
      "id": "a2-07-q3",
      "type": "correct",
      "prompt": "صحّح: Ich würde gern einen Kaffee habe.",
      "answer": "Ich hätte gern einen Kaffee.",
      "accept": [
       "Ich würde gern einen Kaffee haben."
      ],
      "why": "مع الطلب المباشر hätte gern، ولو würde يبقى المصدر haben."
     },
     {
      "id": "a2-07-q4",
      "type": "write",
      "prompt": "اكتب: هل تود تشرب حاجة؟ عندنا شاي وقهوة.",
      "answer": "Möchten Sie etwas trinken? Wir haben Tee und Kaffee.",
      "accept": [
       "Hätten Sie gern etwas zu trinken? Wir haben Tee und Kaffee."
      ],
      "why": "Möchten Sie عرض مهذب."
     },
     {
      "id": "a2-07-q5",
      "type": "order",
      "prompt": "رتّب: würde / ich / an deiner Stelle / mehr / Deutsch / üben",
      "answer": "An deiner Stelle würde ich mehr Deutsch üben.",
      "accept": [
       "Ich würde an deiner Stelle mehr Deutsch üben."
      ],
      "why": "würde في المكان التاني والمصدر üben في الآخر."
     },
     {
      "id": "a2-07-q6",
      "type": "write",
      "prompt": "اكتب: هيكون جميل لو تقدر تيجي بدري شوية.",
      "answer": "Es wäre schön, wenn du etwas früher kommen könntest.",
      "accept": [],
      "why": "wäre وkönntest صيغ Konjunktiv II."
     }
    ]
   },
   {
    "id": "a2-08",
    "level": "A2",
    "order": 8,
    "source": "Nicos Weg A2 – Essen gehen / Was darf es sein?",
    "title": "الجمل الوصفية Relativsätze: Nominativ وAkkusativ وDativ",
    "explanation": "الضمير الوصفي بياخد النوع والعدد من الاسم اللي قبله، لكن حالته الإعرابية من وظيفته جوه الجملة الوصفية: der Mann, der dort steht (فاعل) / den ich kenne (مفعول) / dem ich helfe (Dativ). المؤنث die/die/der، المحايد das/das/dem، الجمع die/die/denen. الفعل المتصرف بيروح آخر الجملة الوصفية، ولازم فواصل. مع حرف جر: die Frau, mit der ich spreche. خد بالك الجمع في Dativ هو denen مش den.",
    "examples": [
     {
      "de": "Das ist der Kollege, dem ich gestern geholfen habe.",
      "ar": "ده الزميل اللي ساعدته إمبارح."
     },
     {
      "de": "Ich suche ein Restaurant, in dem man gut und günstig essen kann.",
      "ar": "بدوّر على مطعم الواحد يقدر ياكل فيه كويس ورخيص."
     }
    ],
    "questions": [
     {
      "id": "a2-08-q1",
      "type": "write",
      "prompt": "اكتب جملة واحدة: ده الكتاب. أنا قرأته إمبارح واشتريته من برلين.",
      "answer": "Das ist das Buch, das ich gestern gelesen und in Berlin gekauft habe.",
      "accept": [],
      "why": "das Buch محايد، والضمير das مفعول في الجملة الوصفية."
     },
     {
      "id": "a2-08-q2",
      "type": "write",
      "prompt": "اكتب: الست اللي بتكلم معاها هي مديرتي.",
      "answer": "Die Frau, mit der ich spreche, ist meine Chefin.",
      "accept": [],
      "why": "mit بتاخد Dativ، والمؤنث في Dativ هو der."
     },
     {
      "id": "a2-08-q3",
      "type": "correct",
      "prompt": "صحّح: Die Leute, die ich geholfen habe, waren sehr nett.",
      "answer": "Die Leute, denen ich geholfen habe, waren sehr nett.",
      "accept": [],
      "why": "helfen بياخد Dativ، وجمع Dativ الوصفي denen."
     },
     {
      "id": "a2-08-q4",
      "type": "write",
      "prompt": "اكتب: هل تعرف الراجل اللي عربيته واقفة قدام البيت؟ (استخدم dessen)",
      "answer": "Kennst du den Mann, dessen Auto vor dem Haus steht?",
      "accept": [],
      "why": "dessen للملكية مع المذكر/المحايد."
     },
     {
      "id": "a2-08-q5",
      "type": "order",
      "prompt": "رتّب: ist / das / die Stadt / in der / ich / geboren bin",
      "answer": "Das ist die Stadt, in der ich geboren bin.",
      "accept": [],
      "why": "in der لأن المدينة مؤنثة والمكان Dativ."
     },
     {
      "id": "a2-08-q6",
      "type": "write",
      "prompt": "اكتب: الأطفال اللي بلعب معاهم جيراني.",
      "answer": "Die Kinder, mit denen ich spiele, sind meine Nachbarn.",
      "accept": [],
      "why": "mit + جمع Dativ وصفي = mit denen."
     }
    ]
   },
   {
    "id": "a2-09",
    "level": "A2",
    "order": 9,
    "source": "Nicos Weg A2 – Alltag und Freizeit",
    "title": "الأفعال الانعكاسية Reflexive Verben في Akkusativ",
    "explanation": "الفعل الانعكاسي بييجي مع ضمير بيرجع للفاعل: sich freuen, sich ärgern, sich erinnern, sich beeilen, sich setzen. الضمائر: mich, dich, sich, uns, euch, sich. ترتيبها غالبًا بعد الفعل المتصرف مباشرة: Ich freue mich auf das Wochenende. في الجملة الفرعية الضمير بييجي بعد الفاعل غالبًا والفعل آخر الجملة: ..., weil ich mich beeilen muss. بعض الأفعال انعكاسية دايمًا في الألماني حتى لو في العربي مش باينة: sich erholen (يستريح)، sich bedanken (يشكر).",
    "examples": [
     {
      "de": "Ich muss mich beeilen, weil mein Zug in zehn Minuten fährt.",
      "ar": "لازم أستعجل لأن قطري هيتحرك بعد عشر دقايق."
     },
     {
      "de": "Wir haben uns sehr über deinen Besuch gefreut.",
      "ar": "انبسطنا جدًا بزيارتك."
     }
    ],
    "questions": [
     {
      "id": "a2-09-q1",
      "type": "write",
      "prompt": "اكتب: هي اتعصبت لأن أخوها اتأخر تاني.",
      "answer": "Sie hat sich geärgert, weil ihr Bruder wieder zu spät gekommen ist.",
      "accept": [],
      "why": "sich ärgern über/لسبب، والضمير sich مع sie."
     },
     {
      "id": "a2-09-q2",
      "type": "write",
      "prompt": "اكتب: هل فاكر الراجل ده؟ أنا مش فاكره خالص.",
      "answer": "Erinnerst du dich an diesen Mann? Ich erinnere mich überhaupt nicht an ihn.",
      "accept": [],
      "why": "sich erinnern an + Akkusativ."
     },
     {
      "id": "a2-09-q3",
      "type": "correct",
      "prompt": "صحّح: Ich freue mich auf dem Wochenende.",
      "answer": "Ich freue mich auf das Wochenende.",
      "accept": [],
      "why": "sich freuen auf + Akkusativ للمستقبل المنتظر."
     },
     {
      "id": "a2-09-q4",
      "type": "write",
      "prompt": "اكتب: بعد الشغل لازم أستريح شوية قبل ما أذاكر.",
      "answer": "Nach der Arbeit muss ich mich ein bisschen erholen, bevor ich lerne.",
      "accept": [],
      "why": "sich erholen، والضمير mich بعد muss ich."
     },
     {
      "id": "a2-09-q5",
      "type": "order",
      "prompt": "رتّب: uns / wir / morgen / treffen / um acht / vor dem Kino",
      "answer": "Wir treffen uns morgen um acht vor dem Kino.",
      "accept": [],
      "why": "sich treffen ضميره uns مع wir."
     },
     {
      "id": "a2-09-q6",
      "type": "write",
      "prompt": "اكتب: هو شكر المدير وقعد على الكرسي.",
      "answer": "Er hat sich bei dem Chef bedankt und sich auf den Stuhl gesetzt.",
      "accept": [
       "Er hat sich beim Chef bedankt und sich auf den Stuhl gesetzt."
      ],
      "why": "sich bedanken bei + Dativ، وsich setzen على اتجاه Akkusativ."
     }
    ]
   },
   {
    "id": "a2-10",
    "level": "A2",
    "order": 10,
    "source": "Nicos Weg A2 – Das macht mir Sorgen!",
    "title": "الانعكاسي في Dativ: sich etwas merken / vorstellen / wünschen",
    "explanation": "لما يكون فيه مفعول تاني في Akkusativ، الضمير الانعكاسي بيبقى Dativ: Ich wasche mir die Hände (بغسل إيديا)، Ich merke mir die Wörter (بحفظ الكلمات). ضمائر Dativ الانعكاسية: mir, dir, sich, uns, euch, sich. أفعال مهمة: sich etwas vorstellen (يتخيل)، sich etwas wünschen (يتمنى)، sich etwas ansehen (يتفرج على)، sich Sorgen machen (يقلق). الفرق: Ich wasche mich (بغسل نفسي) لكن Ich wasche mir das Gesicht (بغسل وشي).",
    "examples": [
     {
      "de": "Ich kann mir diese Adresse nicht merken, kannst du sie aufschreiben?",
      "ar": "مش قادر أحفظ العنوان ده، ممكن تكتبه؟"
     },
     {
      "de": "Sie wünscht sich zum Geburtstag ein neues Fahrrad.",
      "ar": "هي بتتمنى عجلة جديدة في عيد ميلادها."
     }
    ],
    "questions": [
     {
      "id": "a2-10-q1",
      "type": "write",
      "prompt": "اكتب: أنا بتفرج على الفيلم ده للمرة التانية.",
      "answer": "Ich sehe mir diesen Film zum zweiten Mal an.",
      "accept": [],
      "why": "sich etwas ansehen: mir + diesen Film."
     },
     {
      "id": "a2-10-q2",
      "type": "write",
      "prompt": "اكتب: هل تقدر تتخيل حياتك في ألمانيا؟",
      "answer": "Kannst du dir dein Leben in Deutschland vorstellen?",
      "accept": [],
      "why": "sich etwas vorstellen بياخد dir مع du."
     },
     {
      "id": "a2-10-q3",
      "type": "correct",
      "prompt": "صحّح: Ich wasche mich die Hände vor dem Essen.",
      "answer": "Ich wasche mir die Hände vor dem Essen.",
      "accept": [],
      "why": "فيه مفعول die Hände فالضمير Dativ: mir."
     },
     {
      "id": "a2-10-q4",
      "type": "write",
      "prompt": "اكتب: إحنا قلقانين على أهلنا لأننا بعيد عنهم.",
      "answer": "Wir machen uns Sorgen um unsere Familie, weil wir weit weg von ihnen sind.",
      "accept": [],
      "why": "sich Sorgen machen um + Akkusativ."
     },
     {
      "id": "a2-10-q5",
      "type": "fill",
      "prompt": "كمّل بالضمير الصح: Er kauft ___ (sich) eine neue Jacke, und sie kauft ___ (sich) neue Schuhe.",
      "answer": "Er kauft sich eine neue Jacke, und sie kauft sich neue Schuhe.",
      "accept": [],
      "why": "مع er/sie الضمير sich في Dativ وAkkusativ شكله واحد."
     },
     {
      "id": "a2-10-q6",
      "type": "write",
      "prompt": "اكتب: اكتب الكلمات دي عشان تحفظها أسرع. (أمر du مع sich merken)",
      "answer": "Schreib dir diese Wörter auf, damit du sie dir schneller merken kannst.",
      "accept": [
       "Schreib diese Wörter auf, damit du sie dir schneller merken kannst."
      ],
      "why": "dir انعكاسي Dativ لأن فيه مفعول Wörter."
     }
    ]
   },
   {
    "id": "a2-11",
    "level": "A2",
    "order": 11,
    "source": "Nicos Weg A2 – Das macht mir Spaß!",
    "title": "أفعال بتاخد Dativ وضمائر Dativ",
    "explanation": "أفعال كتير مفعولها Dativ مش Akkusativ: helfen, danken, gefallen, gehören, glauben, gratulieren, zuhören, folgen, begegnen. ضمائر Dativ: mir, dir, ihm/ihr/ihm, uns, euch, ihnen/Ihnen. ترتيب المفاعيل: لو الاتنين أسماء، Dativ قبل Akkusativ: Ich gebe dem Mann das Buch. لو الاتنين ضمائر، Akkusativ قبل Dativ: Ich gebe es ihm. ولو واحد ضمير وواحد اسم، الضمير بييجي الأول غالبًا: Ich gebe ihm das Buch / Ich gebe es dem Mann.",
    "examples": [
     {
      "de": "Das neue Handy gefällt mir sehr, aber es gehört meinem Bruder.",
      "ar": "الموبايل الجديد عاجبني جدًا، بس هو بتاع أخويا."
     },
     {
      "de": "Kannst du mir bitte helfen? Ich glaube dir, aber ich verstehe die Aufgabe nicht.",
      "ar": "ممكن تساعدني؟ أنا مصدقك، بس مش فاهم التمرين."
     }
    ],
    "questions": [
     {
      "id": "a2-11-q1",
      "type": "write",
      "prompt": "اكتب: أنا اديتها الكتاب إمبارح، وهي شكرتني.",
      "answer": "Ich habe ihr gestern das Buch gegeben, und sie hat mir gedankt.",
      "accept": [],
      "why": "ihr وmir ضمائر Dativ، وdanken بياخد Dativ."
     },
     {
      "id": "a2-11-q2",
      "type": "write",
      "prompt": "اكتب: هل عجبك الفيلم؟ أنا ماعجبنيش خالص.",
      "answer": "Hat dir der Film gefallen? Mir hat er überhaupt nicht gefallen.",
      "accept": [],
      "why": "gefallen: الشيء فاعل والشخص Dativ."
     },
     {
      "id": "a2-11-q3",
      "type": "correct",
      "prompt": "صحّح: Ich helfe meinen Vater im Garten.",
      "answer": "Ich helfe meinem Vater im Garten.",
      "accept": [],
      "why": "helfen + Dativ: meinem Vater."
     },
     {
      "id": "a2-11-q4",
      "type": "write",
      "prompt": "اكتب بضمائر بس: أنا بوريه الصورة (هو + الصورة).",
      "answer": "Ich zeige sie ihm.",
      "accept": [],
      "why": "ضميرين: Akkusativ sie قبل Dativ ihm."
     },
     {
      "id": "a2-11-q5",
      "type": "order",
      "prompt": "رتّب: gratuliert / sie / ihrer Freundin / zum Geburtstag",
      "answer": "Sie gratuliert ihrer Freundin zum Geburtstag.",
      "accept": [],
      "why": "gratulieren + Dativ للشخص."
     },
     {
      "id": "a2-11-q6",
      "type": "write",
      "prompt": "اكتب: اسمعني كويس، العربية دي مش بتاعتي.",
      "answer": "Hör mir gut zu, dieses Auto gehört mir nicht.",
      "accept": [
       "Hör mir gut zu! Dieses Auto gehört mir nicht."
      ],
      "why": "zuhören وgehören بياخدوا Dativ."
     }
    ]
   },
   {
    "id": "a2-12",
    "level": "A2",
    "order": 12,
    "source": "Nicos Weg A2 – Nachbarschaft / Familiengeschichten",
    "title": "Dativ مع حروف الجر والملكية: mit, nach, von, zu, bei, aus, seit, vor",
    "explanation": "حروف جر بتاخد Dativ دايمًا: aus, bei, mit, nach, seit, von, zu, gegenüber. أدوات Dativ: dem (مذكر/محايد)، der (مؤنث)، den + -n في الجمع غالبًا: mit den Kindern. اختصارات: zu dem=zum، zu der=zur، bei dem=beim، von dem=vom. الملكية في Dativ: meinem, meiner, meinem, meinen. seit + Dativ لمدة لسه مستمرة لحد دلوقتي مع حاضر: Ich wohne seit zwei Jahren hier. أما vor + Dativ فهي من مدة فاتت وخلصت: vor zwei Jahren.",
    "examples": [
     {
      "de": "Seit einem Jahr arbeite ich bei dieser Firma und fahre mit dem Bus zur Arbeit.",
      "ar": "بقالي سنة بشتغل في الشركة دي وبروح الشغل بالأوتوبيس."
     },
     {
      "de": "Nach dem Essen gehen wir zu unseren Nachbarn und sprechen mit ihnen.",
      "ar": "بعد الأكل بنروح لجيراننا ونتكلم معاهم."
     }
    ],
    "questions": [
     {
      "id": "a2-12-q1",
      "type": "write",
      "prompt": "اكتب: أنا عايش في السعودية من سنتين، وقبل كده كنت عايش مع أهلي.",
      "answer": "Ich lebe seit zwei Jahren in Saudi-Arabien, und davor habe ich bei meiner Familie gelebt.",
      "accept": [],
      "why": "seit + Dativ لمدة مستمرة، وbei + Dativ."
     },
     {
      "id": "a2-12-q2",
      "type": "write",
      "prompt": "اكتب: هي جاية من مصر وبتسافر لأخوها في برلين.",
      "answer": "Sie kommt aus Ägypten und fährt zu ihrem Bruder nach Berlin.",
      "accept": [],
      "why": "aus + Dativ، وzu ihrem Bruder، وnach Berlin للمدينة."
     },
     {
      "id": "a2-12-q3",
      "type": "correct",
      "prompt": "صحّح: Ich fahre mit den Zug zu der Arbeit.",
      "answer": "Ich fahre mit dem Zug zur Arbeit.",
      "accept": [],
      "why": "mit dem Zug وzur Arbeit اختصار zu der."
     },
     {
      "id": "a2-12-q4",
      "type": "write",
      "prompt": "اكتب: من أسبوع قابلت صديق قديم قدام المحطة.",
      "answer": "Vor einer Woche habe ich einen alten Freund vor dem Bahnhof getroffen.",
      "accept": [],
      "why": "vor einer Woche للزمن اللي فات، وvor dem Bahnhof مكان Dativ."
     },
     {
      "id": "a2-12-q5",
      "type": "fill",
      "prompt": "كمّل: Er wohnt bei ___ Eltern (seine) und arbeitet seit ___ Monat (ein) in einer Fabrik.",
      "answer": "Er wohnt bei seinen Eltern und arbeitet seit einem Monat in einer Fabrik.",
      "accept": [],
      "why": "bei seinen Eltern جمع Dativ، وseit einem Monat مذكر Dativ."
     },
     {
      "id": "a2-12-q6",
      "type": "write",
      "prompt": "اكتب: بعد الدرس روحت البيت مع زميلي وتكلمنا عن الشغل.",
      "answer": "Nach dem Unterricht bin ich mit meinem Kollegen nach Hause gegangen und wir haben über die Arbeit gesprochen.",
      "accept": [],
      "why": "nach dem وmit meinem في Dativ."
     }
    ]
   },
   {
    "id": "a2-13",
    "level": "A2",
    "order": 13,
    "source": "Nicos Weg A2 – Das hört sich gut an!",
    "title": "فعل + حرف جر ثابت Verb mit Präposition",
    "explanation": "أفعال ألمانية كتير مربوطة بحرف جر وحالة ثابتة لازم تتحفظ كوحدة واحدة: warten auf + Akk، denken an + Akk، sich freuen auf + Akk (منتظر) / über + Akk (حاصل فعلًا)، träumen von + Dat، sprechen mit + Dat / über + Akk، sich interessieren für + Akk، Angst haben vor + Dat، sich kümmern um + Akk. ماتترجمش حرف الجر من العربي؛ احفظ الفعل بحرفه وحالته ومثال من حياتك.",
    "examples": [
     {
      "de": "Ich warte auf den Bus und denke an meine Familie in Ägypten.",
      "ar": "أنا مستني الأتوبيس وبفكر في أهلي في مصر."
     },
     {
      "de": "Sie interessiert sich für Musik und träumt von einer Reise nach Europa.",
      "ar": "هي مهتمة بالموسيقى وبتحلم برحلة لأوروبا."
     }
    ],
    "questions": [
     {
      "id": "a2-13-q1",
      "type": "write",
      "prompt": "اكتب: أنا مستني ردك وفرحان بالهدية اللي بعتها.",
      "answer": "Ich warte auf deine Antwort und freue mich über das Geschenk, das du geschickt hast.",
      "accept": [],
      "why": "warten auf + Akk، وsich freuen über + Akk لحاجة حصلت."
     },
     {
      "id": "a2-13-q2",
      "type": "write",
      "prompt": "اكتب: هو بيخاف من الامتحان، بس بيهتم بمذاكرته كل يوم.",
      "answer": "Er hat Angst vor der Prüfung, aber er kümmert sich jeden Tag um sein Lernen.",
      "accept": [
       "Er hat Angst vor der Prüfung, aber er kümmert sich jeden Tag ums Lernen."
      ],
      "why": "Angst vor + Dat، وsich kümmern um + Akk."
     },
     {
      "id": "a2-13-q3",
      "type": "correct",
      "prompt": "صحّح: Ich denke über meine Zukunft jeden Tag.",
      "answer": "Ich denke jeden Tag an meine Zukunft.",
      "accept": [],
      "why": "denken an + Akk لما تفكر في شخص/شيء."
     },
     {
      "id": "a2-13-q4",
      "type": "write",
      "prompt": "اكتب: هل اتكلمت مع المدير عن المشكلة؟",
      "answer": "Hast du mit dem Chef über das Problem gesprochen?",
      "accept": [],
      "why": "sprechen mit + Dat وüber + Akk."
     },
     {
      "id": "a2-13-q5",
      "type": "order",
      "prompt": "رتّب: freue / ich / mich / auf / das Wochenende / mit meiner Familie",
      "answer": "Ich freue mich auf das Wochenende mit meiner Familie.",
      "accept": [],
      "why": "sich freuen auf + Akk لحاجة جاية."
     },
     {
      "id": "a2-13-q6",
      "type": "write",
      "prompt": "اكتب: هي بتحلم بشغل أحسن وبتدور على كورس ألماني.",
      "answer": "Sie träumt von einem besseren Job und sucht nach einem Deutschkurs.",
      "accept": [],
      "why": "träumen von + Dat وsuchen nach + Dat."
     }
    ]
   },
   {
    "id": "a2-14",
    "level": "A2",
    "order": 14,
    "source": "Nicos Weg A2 – Im Hotel / Der Umzug",
    "title": "أفعال الوضع والحركة: stehen/stellen, liegen/legen, sitzen/setzen, hängen",
    "explanation": "أفعال الوضع الثابت بتاخد sein في Perfekt وDativ للمكان: stehen (واقف)، liegen (نايم/محطوط أفقي)، sitzen (قاعد)، hängen (متعلق). أفعال التحريك بتاخد haben وAkkusativ للاتجاه: stellen (يوقف شيء)، legen (يحط أفقي)، setzen (يقعد شخص/نفسه)، hängen (يعلق). اسأل نفسك: الشيء ثابت ولا أنا بحركه لهدف؟ Die Flasche steht auf dem Tisch / Ich stelle die Flasche auf den Tisch.",
    "examples": [
     {
      "de": "Das Buch liegt auf dem Stuhl, aber ich lege es ins Regal.",
      "ar": "الكتاب على الكرسي، بس أنا بحطه في الرف."
     },
     {
      "de": "Er hat sich ans Fenster gesetzt und lange dort gesessen.",
      "ar": "هو قعد عند الشباك وفضل قاعد هناك وقت طويل."
     }
    ],
    "questions": [
     {
      "id": "a2-14-q1",
      "type": "write",
      "prompt": "اكتب: حطيت الشنطة جنب الباب، ودلوقتي هي واقفة جنب الباب.",
      "answer": "Ich habe die Tasche neben die Tür gestellt, und jetzt steht sie neben der Tür.",
      "accept": [],
      "why": "stellen اتجاه Akk، وstehen مكان Dativ."
     },
     {
      "id": "a2-14-q2",
      "type": "write",
      "prompt": "اكتب: علّقنا الصورة فوق الكنبة، ودلوقتي هي متعلقة فوق الكنبة.",
      "answer": "Wir haben das Bild über das Sofa gehängt, und jetzt hängt es über dem Sofa.",
      "accept": [],
      "why": "hängen تحريك بـhaben وAkk، وثبات بـhängt وDativ."
     },
     {
      "id": "a2-14-q3",
      "type": "correct",
      "prompt": "صحّح: Ich liege das Handy auf den Tisch.",
      "answer": "Ich lege das Handy auf den Tisch.",
      "accept": [],
      "why": "أنا بحرك الموبايل فالفعل legen مش liegen."
     },
     {
      "id": "a2-14-q4",
      "type": "write",
      "prompt": "اكتب: الأطفال قعدوا على الأرض ولعبوا هناك ساعة.",
      "answer": "Die Kinder haben sich auf den Boden gesetzt und dort eine Stunde gespielt.",
      "accept": [],
      "why": "sich setzen اتجاه فـauf den Boden."
     },
     {
      "id": "a2-14-q5",
      "type": "fill",
      "prompt": "كمّل بالفعل الصح: Der Schlüssel ___ (liegen) im Auto. ___ (legen, du) ihn bitte in die Tasche!",
      "answer": "Der Schlüssel liegt im Auto. Leg ihn bitte in die Tasche!",
      "accept": [],
      "why": "liegen للثبات وlegen للأمر بالتحريك."
     },
     {
      "id": "a2-14-q6",
      "type": "write",
      "prompt": "اكتب: هي وقفت العربية قدام البيت ونزلت منها.",
      "answer": "Sie hat das Auto vor das Haus gestellt und ist ausgestiegen.",
      "accept": [],
      "why": "stellen لاتجاه، وaussteigen بـsein."
     }
    ]
   },
   {
    "id": "a2-15",
    "level": "A2",
    "order": 15,
    "source": "Nicos Weg A2 – Unterwegs / Angekommen",
    "title": "روابط الجمل الرئيسية: aber, denn, deshalb, trotzdem, sondern, zwar...aber",
    "explanation": "aber, denn, oder, und, sondern روابط مابتغيرش ترتيب الفعل: الفعل يفضل في المكان التاني في الجملة اللي بعدها. denn بتقول السبب زي weil لكن بترتيب رئيسي: Ich bleibe zu Hause, denn ich bin krank. أما deshalb (عشان كده) وtrotzdem (رغم كده) فهي ظروف: لو بدأت بيها الجملة، الفعل بييجي بعدها مباشرة: Es regnet, trotzdem gehe ich spazieren. sondern بعد نفي لتصحيح: nicht heute, sondern morgen. zwar...aber: صحيح إن... لكن...",
    "examples": [
     {
      "de": "Ich wollte kommen, aber ich musste arbeiten, deshalb habe ich dich angerufen.",
      "ar": "كنت عايز آجي، بس كان لازم أشتغل، عشان كده اتصلت بيك."
     },
     {
      "de": "Das Zimmer ist zwar klein, aber es ist hell und ruhig.",
      "ar": "الأوضة صحيح صغيرة، لكنها منورة وهادية."
     }
    ],
    "questions": [
     {
      "id": "a2-15-q1",
      "type": "write",
      "prompt": "اكتب: أنا تعبان، رغم كده هذاكر ساعة.",
      "answer": "Ich bin müde, trotzdem lerne ich eine Stunde.",
      "accept": [
       "Ich bin müde, aber trotzdem lerne ich eine Stunde."
      ],
      "why": "بعد trotzdem الفعل lerne بييجي مباشرة."
     },
     {
      "id": "a2-15-q2",
      "type": "write",
      "prompt": "اكتب: هو ماجاش، لأنه كان مريض (استخدم denn).",
      "answer": "Er ist nicht gekommen, denn er war krank.",
      "accept": [],
      "why": "denn مابتوديش الفعل للآخر."
     },
     {
      "id": "a2-15-q3",
      "type": "correct",
      "prompt": "صحّح: Es ist kalt, deshalb ich bleibe zu Hause.",
      "answer": "Es ist kalt, deshalb bleibe ich zu Hause.",
      "accept": [],
      "why": "deshalb في الأول يبقى الفعل بعدها مباشرة."
     },
     {
      "id": "a2-15-q4",
      "type": "write",
      "prompt": "اكتب: أنا مش بشرب قهوة، لكن بشرب شاي.",
      "answer": "Ich trinke keinen Kaffee, sondern Tee.",
      "accept": [
       "Ich trinke nicht Kaffee, sondern Tee."
      ],
      "why": "sondern لتصحيح بعد نفي."
     },
     {
      "id": "a2-15-q5",
      "type": "order",
      "prompt": "رتّب: zwar / der Kurs / ist / teuer / aber / sehr / gut",
      "answer": "Der Kurs ist zwar teuer, aber sehr gut.",
      "accept": [],
      "why": "zwar...aber للمفاضلة والاعتراف ثم الاعتراض."
     },
     {
      "id": "a2-15-q6",
      "type": "write",
      "prompt": "اكتب: القطر اتأخر، عشان كده وصلت الشغل متأخر.",
      "answer": "Der Zug hatte Verspätung, deshalb bin ich zu spät zur Arbeit gekommen.",
      "accept": [],
      "why": "deshalb + فعل في المكان التاني bin."
     }
    ]
   },
   {
    "id": "a2-16",
    "level": "A2",
    "order": 16,
    "source": "Nicos Weg A2 – Wohngemeinschaft / Lebenslinien",
    "title": "التواريخ والأعداد الترتيبية Ordinalzahlen وseit/vor",
    "explanation": "الأعداد الترتيبية: erste, zweite, dritte, vierte... لحد 19 بنزود -te غالبًا، ومن 20 -ste: zwanzigste. التاريخ بنقوله: am ersten Mai، وHeut ist der dritte Mai. في الكتابة: am 3. Mai. السنة بنقولها im Jahr 2024. seit + Dativ لمدة مستمرة: seit drei Monaten. vor + Dativ من مدة: vor drei Monaten. وab + Dativ من وقت جاي: ab morgen / ab dem ersten Juni.",
    "examples": [
     {
      "de": "Mein Geburtstag ist am vierundzwanzigsten Dezember.",
      "ar": "عيد ميلادي يوم 24 ديسمبر."
     },
     {
      "de": "Seit dem ersten Januar lerne ich jeden Tag Deutsch.",
      "ar": "من أول يناير وأنا بتعلم ألماني كل يوم."
     }
    ],
    "questions": [
     {
      "id": "a2-16-q1",
      "type": "write",
      "prompt": "اكتب: امتحاني يوم 15 مارس، وأنا بذاكر من شهرين.",
      "answer": "Meine Prüfung ist am fünfzehnten März, und ich lerne seit zwei Monaten.",
      "accept": [],
      "why": "am fünfzehnten وseit zwei Monaten."
     },
     {
      "id": "a2-16-q2",
      "type": "write",
      "prompt": "اكتب: اتولدت سنة 1996 واتجوزت من خمس سنين.",
      "answer": "Ich bin im Jahr 1996 geboren und habe vor fünf Jahren geheiratet.",
      "accept": [
       "Ich wurde 1996 geboren und habe vor fünf Jahren geheiratet."
      ],
      "why": "im Jahr للسنة وvor fünf Jahren للماضي."
     },
     {
      "id": "a2-16-q3",
      "type": "correct",
      "prompt": "صحّح: Heute ist der drei Mai.",
      "answer": "Heute ist der dritte Mai.",
      "accept": [],
      "why": "العدد الترتيبي dritte مش drei."
     },
     {
      "id": "a2-16-q4",
      "type": "write",
      "prompt": "اكتب: من أول الشهر الجاي هشتغل في مكان جديد.",
      "answer": "Ab dem ersten des nächsten Monats arbeite ich an einem neuen Ort.",
      "accept": [
       "Ab dem ersten Tag des nächsten Monats arbeite ich an einem neuen Ort."
      ],
      "why": "ab dem ersten + Dativ لبداية مستقبلية."
     },
     {
      "id": "a2-16-q5",
      "type": "fill",
      "prompt": "كمّل: Wir treffen uns am ___ (21.) Juni um acht Uhr.",
      "answer": "Wir treffen uns am einundzwanzigsten Juni um acht Uhr.",
      "accept": [],
      "why": "من 20 وطالع النهاية -sten في Dativ بعد am."
     },
     {
      "id": "a2-16-q6",
      "type": "write",
      "prompt": "اكتب: ده تالت كتاب أقراه الشهر ده.",
      "answer": "Das ist das dritte Buch, das ich in diesem Monat lese.",
      "accept": [],
      "why": "das dritte Buch عدد ترتيبي مع نهاية صفة."
     }
    ]
   },
   {
    "id": "a2-17",
    "level": "A2",
    "order": 17,
    "source": "Nicos Weg A2 – Personen beschreiben",
    "title": "نهايات الصفات Adjektivendungen في Nominativ وAkkusativ",
    "explanation": "الصفة قبل الاسم لازم تاخد نهاية. بعد der/die/das النهاية غالبًا -e في Nominativ وAkkusativ المؤنث/المحايد/الجمع، و-en في Akkusativ المذكر والجمع: der große Mann, den großen Mann, die großen Kinder. بعد ein/kein/ملكية: لو الأداة مش موضحة النوع بنحط علامة قوية على الصفة: ein großer Mann, ein großes Kind, eine große Frau؛ وفي Akkusativ المذكر einen großen Mann. القاعدة العملية: علامة الحالة والنوع لازم تبان مرة واحدة على الأقل، يا في الأداة يا في الصفة.",
    "examples": [
     {
      "de": "Ich habe einen neuen Job und eine nette Chefin.",
      "ar": "عندي شغل جديد ومديرة لطيفة."
     },
     {
      "de": "Das kleine Kind spielt mit dem großen Hund.",
      "ar": "الطفل الصغير بيلعب مع الكلب الكبير."
     }
    ],
    "questions": [
     {
      "id": "a2-17-q1",
      "type": "write",
      "prompt": "اكتب: اشتريت عربية حمرا صغيرة وموبايل جديد غالي.",
      "answer": "Ich habe ein kleines rotes Auto und ein neues teures Handy gekauft.",
      "accept": [],
      "why": "محايد بعد ein في Akkusativ النهاية -es على الصفات."
     },
     {
      "id": "a2-17-q2",
      "type": "write",
      "prompt": "اكتب: الراجل الطويل ده أخويا، وأنا أعرف الست الشابة دي.",
      "answer": "Dieser große Mann ist mein Bruder, und ich kenne diese junge Frau.",
      "accept": [],
      "why": "بعد dieser/diese النهاية -e."
     },
     {
      "id": "a2-17-q3",
      "type": "correct",
      "prompt": "صحّح: Ich sehe einen groß Mann mit einer schwarz Tasche.",
      "answer": "Ich sehe einen großen Mann mit einer schwarzen Tasche.",
      "accept": [],
      "why": "Akkusativ مذكر -en، وDativ مؤنث بعد einer برضه -en."
     },
     {
      "id": "a2-17-q4",
      "type": "write",
      "prompt": "اكتب: ماعندناش وقت فاضي النهاردة، بس عندنا قهوة كويسة.",
      "answer": "Wir haben heute keine freie Zeit, aber wir haben guten Kaffee.",
      "accept": [],
      "why": "keine freie Zeit، وguten Kaffee من غير أداة مذكر Akkusativ."
     },
     {
      "id": "a2-17-q5",
      "type": "fill",
      "prompt": "كمّل: Das ist ein ___ (interessant) Buch und eine ___ (spannend) Geschichte.",
      "answer": "Das ist ein interessantes Buch und eine spannende Geschichte.",
      "accept": [],
      "why": "ein + محايد -es، وeine + مؤنث -e."
     },
     {
      "id": "a2-17-q6",
      "type": "write",
      "prompt": "اكتب: الأطفال الصغيرين بيحبوا اللعب الكبيرة الملونة.",
      "answer": "Die kleinen Kinder lieben große bunte Spiele.",
      "accept": [
       "Die kleinen Kinder lieben die großen bunten Spiele."
      ],
      "why": "جمع بعد die النهاية -en، ومن غير أداة في Akkusativ جمع -e."
     }
    ]
   },
   {
    "id": "a2-18",
    "level": "A2",
    "order": 18,
    "source": "Nicos Weg A2 – Personen beschreiben / Familiengeschichten",
    "title": "نهايات الصفات في Dativ وبعد حروف الجر",
    "explanation": "في Dativ النهاية سهلة: الصفة بتاخد -en دايمًا تقريبًا بعد أداة معرفة أو نكرة أو ملكية: mit dem großen Mann, mit einer netten Frau, mit meinen kleinen Kindern. وحتى من غير أداة غالبًا -em/-er/-en حسب النوع: mit großem Interesse، لكن في الاستخدام اليومي ركّز على -en بعد الأدوات. نفس الكلام بعد حروف Dativ: nach dem langen Tag, bei meiner alten Freundin, von einem guten Lehrer.",
    "examples": [
     {
      "de": "Nach einem langen Arbeitstag trinke ich gern Tee mit meiner lieben Familie.",
      "ar": "بعد يوم شغل طويل بحب أشرب شاي مع أهلي الحبايب."
     },
     {
      "de": "Er hilft dem alten Mann und spricht mit der jungen Frau.",
      "ar": "هو بيساعد الراجل الكبير وبيتكلم مع الست الشابة."
     }
    ],
    "questions": [
     {
      "id": "a2-18-q1",
      "type": "write",
      "prompt": "اكتب: سافرت مع صديقي القديم لمدينة صغيرة جميلة.",
      "answer": "Ich bin mit meinem alten Freund in eine kleine schöne Stadt gefahren.",
      "accept": [],
      "why": "mit meinem alten في Dativ -en، وin eine kleine schöne اتجاه Akkusativ."
     },
     {
      "id": "a2-18-q2",
      "type": "write",
      "prompt": "اكتب: بعد الامتحان الصعب رحت لبيت أهلي.",
      "answer": "Nach der schwierigen Prüfung bin ich zu meinen Eltern nach Hause gegangen.",
      "accept": [
       "Nach der schwierigen Prüfung bin ich nach Hause zu meinen Eltern gegangen."
      ],
      "why": "nach der schwierigen Dativ مؤنث -en."
     },
     {
      "id": "a2-18-q3",
      "type": "correct",
      "prompt": "صحّح: Ich spreche mit einem gut Lehrer über meine Pläne.",
      "answer": "Ich spreche mit einem guten Lehrer über meine Pläne.",
      "accept": [],
      "why": "Dativ بعد einem النهاية -en: guten."
     },
     {
      "id": "a2-18-q4",
      "type": "write",
      "prompt": "اكتب: هي عايشة في شقة صغيرة هادية مع جيران لطفاء.",
      "answer": "Sie wohnt in einer kleinen ruhigen Wohnung mit netten Nachbarn.",
      "accept": [],
      "why": "in einer kleinen ruhigen مكان Dativ، وmit netten Nachbarn جمع Dativ."
     },
     {
      "id": "a2-18-q5",
      "type": "order",
      "prompt": "رتّب: dem / ich / kleinen / Kind / ein Buch / gebe",
      "answer": "Ich gebe dem kleinen Kind ein Buch.",
      "accept": [],
      "why": "dem kleinen Kind Dativ والنهاية -en."
     },
     {
      "id": "a2-18-q6",
      "type": "write",
      "prompt": "اكتب: من غير مساعدة كبيرة ماكنتش هقدر أخلص الشغل.",
      "answer": "Ohne große Hilfe hätte ich die Arbeit nicht schaffen können.",
      "accept": [
       "Ohne große Hilfe hätte ich die Arbeit nicht beenden können."
      ],
      "why": "ohne + Akkusativ: große Hilfe."
     }
    ]
   },
   {
    "id": "a2-19",
    "level": "A2",
    "order": 19,
    "source": "Nicos Weg A2 – Personen beschreiben",
    "title": "مقدمة Genitiv: الملكية وwegen / trotz / während",
    "explanation": "الـGenitiv بيعبّر عن الملكية: das Auto des Mannes، die Tasche der Frau، die Bücher der Kinder. المذكر والمحايد بياخدوا des وغالبًا الاسم يزيد -s/-es: des Kindes, des Lehrers. المؤنث والجمع der من غير زيادة على الاسم غالبًا. حروف بتاخد Genitiv في الرسمي: wegen des Regens، trotz des Wetters، während der Arbeit. في الكلام اليومي الناس بتقول wegen dem Regen أحيانًا، لكن في الامتحان والكتابة الصح Genitiv. بديل شائع للملكية: von + Dativ: das Auto von meinem Bruder.",
    "examples": [
     {
      "de": "Wegen des schlechten Wetters bleiben wir heute zu Hause.",
      "ar": "بسبب الجو الوحش هنقعد في البيت النهاردة."
     },
     {
      "de": "Das ist die Wohnung meiner Schwester und das Fahrrad ihres Mannes.",
      "ar": "دي شقة أختي وعجلة جوزها."
     }
    ],
    "questions": [
     {
      "id": "a2-19-q1",
      "type": "write",
      "prompt": "اكتب: عربية المدير واقفة قدام باب الشركة.",
      "answer": "Das Auto des Chefs steht vor der Tür der Firma.",
      "accept": [],
      "why": "des Chefs ملكية مذكر، وder Firma مؤنث Genitiv."
     },
     {
      "id": "a2-19-q2",
      "type": "write",
      "prompt": "اكتب: رغم التعب كملت مذاكرة ساعة.",
      "answer": "Trotz der Müdigkeit habe ich noch eine Stunde gelernt.",
      "accept": [],
      "why": "trotz + Genitiv: der Müdigkeit."
     },
     {
      "id": "a2-19-q3",
      "type": "correct",
      "prompt": "صحّح رسميًا: Wegen dem Stau bin ich zu spät gekommen.",
      "answer": "Wegen des Staus bin ich zu spät gekommen.",
      "accept": [],
      "why": "wegen بتاخد Genitiv في الصح: des Staus."
     },
     {
      "id": "a2-19-q4",
      "type": "write",
      "prompt": "اكتب: أثناء الدرس مابستخدمش الموبايل.",
      "answer": "Während des Unterrichts benutze ich mein Handy nicht.",
      "accept": [],
      "why": "während + Genitiv: des Unterrichts."
     },
     {
      "id": "a2-19-q5",
      "type": "fill",
      "prompt": "كمّل: Die Farbe ___ Kleides (das) gefällt mir, aber der Preis ___ Jacke (die) ist zu hoch.",
      "answer": "Die Farbe des Kleides gefällt mir, aber der Preis der Jacke ist zu hoch.",
      "accept": [],
      "why": "محايد des Kleides ومؤنث der Jacke."
     },
     {
      "id": "a2-19-q6",
      "type": "write",
      "prompt": "اكتب: كتب الأطفال على الترابيزة، وشنطة الأم جنب الباب.",
      "answer": "Die Bücher der Kinder liegen auf dem Tisch, und die Tasche der Mutter steht neben der Tür.",
      "accept": [],
      "why": "جمع ومؤنث في Genitiv أداتهم der."
     }
    ]
   },
   {
    "id": "a2-20",
    "level": "A2",
    "order": 20,
    "source": "Nicos Weg A2 – Geld ist für mich …",
    "title": "جمل weil: السبب والفعل في الآخر",
    "explanation": "weil بتجاوب على Warum؟ وبتودي الفعل المتصرف لآخر الجملة الفرعية: Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte. لو فيه Modal أو Perfekt، الترتيب في الآخر: ..., weil ich gestern lange arbeiten musste / ..., weil ich gestern lange gearbeitet habe. الفاصلة قبل weil إجبارية. قارن denn: نفس المعنى لكن ترتيب رئيسي. ولو بدأت بـweil، الجملة الرئيسية فعلها بييجي بعد الفاصلة مباشرة.",
    "examples": [
     {
      "de": "Ich spare Geld, weil ich meine Familie bald besuchen möchte.",
      "ar": "بحوّش فلوس لأني عايز أزور أهلي قريب."
     },
     {
      "de": "Weil der Zug Verspätung hatte, bin ich zu spät zur Arbeit gekommen.",
      "ar": "لأن القطر كان متأخر، وصلت الشغل متأخر."
     }
    ],
    "questions": [
     {
      "id": "a2-20-q1",
      "type": "write",
      "prompt": "اكتب: أنا بتعلم ألماني لأني عايز أعمل Ausbildung في ألمانيا.",
      "answer": "Ich lerne Deutsch, weil ich eine Ausbildung in Deutschland machen möchte.",
      "accept": [],
      "why": "möchte آخر جملة weil."
     },
     {
      "id": "a2-20-q2",
      "type": "write",
      "prompt": "اكتب: هي ماجتش امبارح لأنها كان لازم تعتني ببنتها.",
      "answer": "Sie ist gestern nicht gekommen, weil sie sich um ihre Tochter kümmern musste.",
      "accept": [],
      "why": "musste آخر الجملة الفرعية بعد المصدر kümmern."
     },
     {
      "id": "a2-20-q3",
      "type": "correct",
      "prompt": "صحّح: Ich bleibe zu Hause, weil ich bin krank.",
      "answer": "Ich bleibe zu Hause, weil ich krank bin.",
      "accept": [],
      "why": "bin بتروح آخر جملة weil."
     },
     {
      "id": "a2-20-q4",
      "type": "write",
      "prompt": "اكتب بادئ بـweil: لأن الجو كان وحش، قعدنا في البيت.",
      "answer": "Weil das Wetter schlecht war, sind wir zu Hause geblieben.",
      "accept": [],
      "why": "بعد جملة weil الفعل sind بييجي مباشرة."
     },
     {
      "id": "a2-20-q5",
      "type": "order",
      "prompt": "رتّب: weil / er / gestern / nicht / geschlafen hat / müde / ist / er",
      "answer": "Er ist müde, weil er gestern nicht geschlafen hat.",
      "accept": [],
      "why": "في Perfekt الفرعي geschlafen hat في الآخر."
     },
     {
      "id": "a2-20-q6",
      "type": "write",
      "prompt": "اكتب: هو فرحان لأنه نجح في الامتحان ولقى شغل.",
      "answer": "Er ist glücklich, weil er die Prüfung bestanden und einen Job gefunden hat.",
      "accept": [],
      "why": "فعلين في Perfekt بيشاركوا hat في الآخر."
     }
    ]
   },
   {
    "id": "a2-21",
    "level": "A2",
    "order": 21,
    "source": "Nicos Weg A2 – Pläne machen / Alten- und Pflegeheim",
    "title": "جمل dass: أعتقد إن / أتمنى إن / مهم إن",
    "explanation": "dass بتربط جملة فرعية بعد أفعال زي glauben, denken, hoffen, wissen, sagen وبعد تعبيرات es ist wichtig / ich finde es gut. الفعل المتصرف بيروح الآخر: Ich hoffe, dass du bald kommst. ماتخلطش dass (إنّ) مع das (أداة/ضمير). لو الجملة الفرعية فيها Modal: ..., dass ich morgen arbeiten muss. ولو بدأت الجملة بـdass نادرًا، الفعل الرئيسي بييجي بعد الفاصلة.",
    "examples": [
     {
      "de": "Ich hoffe, dass meine Familie gesund bleibt und wir uns bald sehen.",
      "ar": "أتمنى أهلي يفضلوا بصحة ونتقابل قريب."
     },
     {
      "de": "Es ist wichtig, dass du jeden Tag ein bisschen Deutsch sprichst.",
      "ar": "مهم إنك تتكلم ألماني كل يوم شوية."
     }
    ],
    "questions": [
     {
      "id": "a2-21-q1",
      "type": "write",
      "prompt": "اكتب: أعتقد إن الألماني صعب، بس أنا متأكد إني هتعلمه.",
      "answer": "Ich glaube, dass Deutsch schwer ist, aber ich bin sicher, dass ich es lernen werde.",
      "accept": [
       "Ich denke, dass Deutsch schwer ist, aber ich bin sicher, dass ich es lernen werde."
      ],
      "why": "ist وwerde آخر جمل dass."
     },
     {
      "id": "a2-21-q2",
      "type": "write",
      "prompt": "اكتب: هي قالت إنها مش هتقدر تيجي بكره.",
      "answer": "Sie hat gesagt, dass sie morgen nicht kommen kann.",
      "accept": [],
      "why": "kann آخر الجملة الفرعية."
     },
     {
      "id": "a2-21-q3",
      "type": "correct",
      "prompt": "صحّح: Ich weiß, das er heute arbeitet.",
      "answer": "Ich weiß, dass er heute arbeitet.",
      "accept": [],
      "why": "إنّ بتتكتب dass بـss."
     },
     {
      "id": "a2-21-q4",
      "type": "write",
      "prompt": "اكتب: من الجيد إنك بتكتب الكلمات الجديدة كل يوم.",
      "answer": "Es ist gut, dass du die neuen Wörter jeden Tag aufschreibst.",
      "accept": [],
      "why": "الفعل المنفصل aufschreibst بيبقى كلمة واحدة آخر الفرعية."
     },
     {
      "id": "a2-21-q5",
      "type": "order",
      "prompt": "رتّب: dass / ich / hoffe / wir / bald / uns / sehen",
      "answer": "Ich hoffe, dass wir uns bald sehen.",
      "accept": [],
      "why": "sehen آخر جملة dass والضمير uns بعد wir."
     },
     {
      "id": "a2-21-q6",
      "type": "write",
      "prompt": "اكتب: هو نسي يقول لنا إنه سافر امبارح.",
      "answer": "Er hat vergessen, uns zu sagen, dass er gestern abgereist ist.",
      "accept": [],
      "why": "ist آخر جملة dass مع Perfekt abgereist."
     }
    ]
   },
   {
    "id": "a2-22",
    "level": "A2",
    "order": 22,
    "source": "Nicos Weg A2 – Sprichst du Deutsch?",
    "title": "الأسئلة غير المباشرة Indirekte Fragen: ob وW-Fragen",
    "explanation": "السؤال غير المباشر بيبقى جملة فرعية والفعل في الآخر. لو السؤال الأصلي إجابته أيوه/لا بنستخدم ob: Weißt du, ob er kommt؟ لو سؤال بـW بنستخدم نفس كلمة السؤال: Kannst du mir sagen, wo der Bahnhof ist؟ مفيش قلب فاعل وفعل جوه السؤال غير المباشر، وعلامة الاستفهام بتكون للجملة كلها لو بدأت بسؤال. عبارات مفيدة: Ich möchte wissen, ... / Wissen Sie, ...؟",
    "examples": [
     {
      "de": "Können Sie mir sagen, wann der nächste Zug nach Berlin fährt?",
      "ar": "ممكن تقولي القطر الجاي لبرلين بيتحرك إمتى؟"
     },
     {
      "de": "Ich weiß nicht, ob ich morgen Zeit habe.",
      "ar": "مش عارف إذا كان عندي وقت بكره ولا لا."
     }
    ],
    "questions": [
     {
      "id": "a2-22-q1",
      "type": "write",
      "prompt": "اكتب سؤال غير مباشر مهذب: ممكن تقولي الامتحان هيبدأ إمتى؟",
      "answer": "Können Sie mir sagen, wann die Prüfung beginnt?",
      "accept": [],
      "why": "beginnt آخر السؤال غير المباشر."
     },
     {
      "id": "a2-22-q2",
      "type": "write",
      "prompt": "اكتب: هل تعرف إذا كانت هي ساكنة هنا ولا لا؟",
      "answer": "Weißt du, ob sie hier wohnt?",
      "accept": [],
      "why": "سؤال أيوه/لا بيتحول لـob."
     },
     {
      "id": "a2-22-q3",
      "type": "correct",
      "prompt": "صحّح: Wissen Sie, wo ist die Toilette?",
      "answer": "Wissen Sie, wo die Toilette ist?",
      "accept": [],
      "why": "الفعل ist بيروح الآخر في السؤال غير المباشر."
     },
     {
      "id": "a2-22-q4",
      "type": "write",
      "prompt": "اكتب: عايز أعرف ليه القطر اتأخر وإمتى هيوصل.",
      "answer": "Ich möchte wissen, warum der Zug Verspätung hat und wann er ankommt.",
      "accept": [],
      "why": "hat وankommt آخر كل سؤال فرعي."
     },
     {
      "id": "a2-22-q5",
      "type": "order",
      "prompt": "رتّب: ob / du / weißt / er / heute / kommen kann",
      "answer": "Weißt du, ob er heute kommen kann?",
      "accept": [],
      "why": "kann آخر الجملة بعد kommen."
     },
     {
      "id": "a2-22-q6",
      "type": "write",
      "prompt": "اكتب: اسألها إذا كانت تقدر تساعدك بكره. (جملة أمر + سؤال غير مباشر)",
      "answer": "Frag sie, ob sie dir morgen helfen kann.",
      "accept": [],
      "why": "ob + فاعل + ... + helfen kann في الآخر."
     }
    ]
   },
   {
    "id": "a2-23",
    "level": "A2",
    "order": 23,
    "source": "Nicos Weg A2 – Angekommen",
    "title": "obwohl: رغم إن، والفرق بينها وبين trotzdem",
    "explanation": "obwohl رابط فرعي بمعنى رغم إن، والفعل بيروح الآخر: Obwohl ich müde bin, lerne ich weiter. أما trotzdem فهي ظرف في جملة رئيسية والفعل بعدها مباشرة لو بدأت بيها: Ich bin müde, trotzdem lerne ich weiter. المعنى قريب لكن التركيب مختلف. روابط فرعية تانية بنفس المنطق: während (بينما/أثناء ما)، bevor (قبل ما)، nachdem (بعد ما، وغالبًا زمنها أقدم خطوة).",
    "examples": [
     {
      "de": "Obwohl Deutsch schwer ist, macht es mir Spaß.",
      "ar": "رغم إن الألماني صعب، أنا مستمتع بيه."
     },
     {
      "de": "Bevor ich schlafen gehe, wiederhole ich die neuen Wörter.",
      "ar": "قبل ما أنام، براجع الكلمات الجديدة."
     }
    ],
    "questions": [
     {
      "id": "a2-23-q1",
      "type": "write",
      "prompt": "اكتب: رغم إن الجو برد، هنتمشى شوية.",
      "answer": "Obwohl es kalt ist, gehen wir ein bisschen spazieren.",
      "accept": [],
      "why": "ist آخر جملة obwohl، وgehen بعد الفاصلة مباشرة."
     },
     {
      "id": "a2-23-q2",
      "type": "write",
      "prompt": "اكتب بنفس المعنى بـtrotzdem: هو مريض، رغم كده راح الشغل.",
      "answer": "Er ist krank, trotzdem ist er zur Arbeit gegangen.",
      "accept": [],
      "why": "trotzdem + ist في المكان التاني."
     },
     {
      "id": "a2-23-q3",
      "type": "correct",
      "prompt": "صحّح: Obwohl ich habe keine Zeit, helfe ich dir.",
      "answer": "Obwohl ich keine Zeit habe, helfe ich dir.",
      "accept": [],
      "why": "habe آخر جملة obwohl."
     },
     {
      "id": "a2-23-q4",
      "type": "write",
      "prompt": "اكتب: بينما أنا بطبخ، الأطفال بيلعبوا في الأوضة.",
      "answer": "Während ich koche, spielen die Kinder im Zimmer.",
      "accept": [],
      "why": "während فرعية وفعلها koche في الآخر."
     },
     {
      "id": "a2-23-q5",
      "type": "order",
      "prompt": "رتّب: nachdem / wir / gegessen hatten / sind / wir / spazieren gegangen",
      "answer": "Nachdem wir gegessen hatten, sind wir spazieren gegangen.",
      "accept": [],
      "why": "nachdem غالبًا Plusquamperfekt: gegessen hatten."
     },
     {
      "id": "a2-23-q6",
      "type": "write",
      "prompt": "اكتب: قبل ما تسافر، لازم تحجز التذكرة وتجهز الشنطة.",
      "answer": "Bevor du reist, musst du das Ticket buchen und die Tasche packen.",
      "accept": [],
      "why": "bevor فرعية، والجملة الرئيسية تبدأ بفعل musst بعد الفاصلة."
     }
    ]
   },
   {
    "id": "a2-24",
    "level": "A2",
    "order": 24,
    "source": "Nicos Weg A2 – Pläne machen / Bahnreisen",
    "title": "المستقبل Futur I بـwerden + مصدر، وخطط بالحاضر",
    "explanation": "المستقبل الرسمي/المؤكد: werden متصرفة في المكان التاني + مصدر آخر الجملة: Ich werde nächstes Jahr eine Ausbildung machen. تصريف werden: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden. في الكلام اليومي الحاضر مع ظرف زمني بيعبّر عن المستقبل كتير: Morgen fahre ich nach Berlin. werden كمان للتوقع والوعد: Das wird schon klappen (هتظبط إن شاء الله). ماتخلطش werden المستقبل مع werden المبني للمجهول اللي بييجي مع Partizip II.",
    "examples": [
     {
      "de": "Nächstes Jahr werde ich besser Deutsch sprechen und eine Ausbildung suchen.",
      "ar": "السنة الجاية هتكلم ألماني أحسن وهدوّر على Ausbildung."
     },
     {
      "de": "Keine Sorge, wir werden dich am Bahnhof abholen.",
      "ar": "ماتقلقش، هنقابلك/ناخدك من المحطة."
     }
    ],
    "questions": [
     {
      "id": "a2-24-q1",
      "type": "write",
      "prompt": "اكتب: بكره هتصل بيك بعد الشغل وهقولك الخطة.",
      "answer": "Morgen werde ich dich nach der Arbeit anrufen und dir den Plan sagen.",
      "accept": [
       "Ich werde dich morgen nach der Arbeit anrufen und dir den Plan sagen."
      ],
      "why": "werde + anrufen/sagen في الآخر."
     },
     {
      "id": "a2-24-q2",
      "type": "write",
      "prompt": "اكتب: هي هتسافر لأهلها في الصيف وتقعد شهر.",
      "answer": "Sie wird im Sommer zu ihrer Familie reisen und einen Monat bleiben.",
      "accept": [],
      "why": "reisen وbleiben مصادر آخر الجملة."
     },
     {
      "id": "a2-24-q3",
      "type": "correct",
      "prompt": "صحّح: Ich werde morgen nach Berlin gefahren.",
      "answer": "Ich werde morgen nach Berlin fahren.",
      "accept": [],
      "why": "المستقبل مصدر fahren مش Partizip gefahren."
     },
     {
      "id": "a2-24-q4",
      "type": "write",
      "prompt": "اكتب وعد: هساعدك أكيد، ماتقلقش.",
      "answer": "Ich werde dir auf jeden Fall helfen, keine Sorge.",
      "accept": [
       "Keine Sorge, ich werde dir auf jeden Fall helfen."
      ],
      "why": "werden للوعد، وhelfen بياخد Dativ dir."
     },
     {
      "id": "a2-24-q5",
      "type": "order",
      "prompt": "رتّب: wirst / du / nächstes Jahr / in Deutschland / arbeiten",
      "answer": "Wirst du nächstes Jahr in Deutschland arbeiten?",
      "accept": [],
      "why": "سؤال مستقبل: wirst في الأول والمصدر arbeiten في الآخر."
     },
     {
      "id": "a2-24-q6",
      "type": "write",
      "prompt": "اكتب: أعتقد إن الامتحان هيكون صعب، بس هنجح.",
      "answer": "Ich glaube, dass die Prüfung schwer sein wird, aber ich werde bestehen.",
      "accept": [],
      "why": "في dass الفعل wird آخر الجملة بعد sein."
     }
    ]
   },
   {
    "id": "a2-25",
    "level": "A2",
    "order": 25,
    "source": "Nicos Weg A2 – Pläne machen / امتداد تطبيقي",
    "title": "المصدر مع zu: versuchen, vergessen, Lust haben, es ist wichtig",
    "explanation": "بعد أفعال وتعبيرات كتير بنستخدم zu + مصدر آخر الجملة: Ich versuche, jeden Tag Deutsch zu sprechen. الفعل المنفصل zu بتدخل في النص: aufzustehen, einzukaufen. تعبيرات مهمة: Lust haben zu، Zeit haben zu، es ist wichtig/leicht/schwer zu، vergessen zu، anfangen zu، aufhören zu. خد بالك Modalverben مابتاخدش zu: Ich muss gehen مش zu gehen. ولو الفاعل مختلف غالبًا بنحتاج dass.",
    "examples": [
     {
      "de": "Ich habe vergessen, meine Mutter anzurufen, aber ich versuche es heute Abend.",
      "ar": "نسيت أتصل بأمي، بس هحاول النهاردة بالليل."
     },
     {
      "de": "Es ist nicht leicht, früh aufzustehen, aber es ist wichtig, pünktlich zu sein.",
      "ar": "مش سهل تصحى بدري، بس مهم تكون في معادك."
     }
    ],
    "questions": [
     {
      "id": "a2-25-q1",
      "type": "write",
      "prompt": "اكتب: بحاول أتكلم ألماني كل يوم ومش عايز أبطل أتعلم.",
      "answer": "Ich versuche, jeden Tag Deutsch zu sprechen, und ich möchte nicht aufhören zu lernen.",
      "accept": [],
      "why": "zu sprechen وaufhören zu lernen، وModal möchte من غير zu قبله."
     },
     {
      "id": "a2-25-q2",
      "type": "write",
      "prompt": "اكتب: هي نسيت تشتري عيش، فكان لازم ترجع المحل.",
      "answer": "Sie hat vergessen, Brot einzukaufen, deshalb musste sie zum Geschäft zurückgehen.",
      "accept": [],
      "why": "einkaufen منفصل فـeinzukaufen."
     },
     {
      "id": "a2-25-q3",
      "type": "correct",
      "prompt": "صحّح: Ich muss heute früher zu aufstehen.",
      "answer": "Ich muss heute früher aufstehen.",
      "accept": [],
      "why": "بعد muss المصدر من غير zu."
     },
     {
      "id": "a2-25-q4",
      "type": "write",
      "prompt": "اكتب: عندك وقت تساعدني النهاردة؟",
      "answer": "Hast du Zeit, mir heute zu helfen?",
      "accept": [],
      "why": "Zeit haben + zu helfen، وhelfen بياخد mir."
     },
     {
      "id": "a2-25-q5",
      "type": "order",
      "prompt": "رتّب: wichtig / es / ist / die Wörter / jeden Tag / zu wiederholen",
      "answer": "Es ist wichtig, die Wörter jeden Tag zu wiederholen.",
      "accept": [],
      "why": "es ist wichtig + zu + مصدر في الآخر."
     },
     {
      "id": "a2-25-q6",
      "type": "write",
      "prompt": "اكتب: بدأت أذاكر ألماني من سنة ولسه عندي رغبة أكمل.",
      "answer": "Ich habe vor einem Jahr angefangen, Deutsch zu lernen, und ich habe immer noch Lust, weiterzulernen.",
      "accept": [
       "Ich habe vor einem Jahr angefangen, Deutsch zu lernen, und ich habe immer noch Lust weiterzulernen."
      ],
      "why": "angefangen zu lernen وweiterzulernen فعل منفصل."
     }
    ]
   },
   {
    "id": "a2-26",
    "level": "A2",
    "order": 26,
    "source": "Nicos Weg A2 – امتداد تطبيقي بعد Pläne machen",
    "title": "الهدف: um...zu وdamit، والفرق بينهم",
    "explanation": "um...zu للتعبير عن الهدف لما الفاعل واحد: Ich lerne Deutsch, um in Deutschland zu arbeiten. الفعل في صورة zu + مصدر آخر الجملة، ومفيش فاعل مذكور جوه um...zu. لو الفاعل مختلف بنستخدم damit + جملة فرعية فعلها في الآخر: Ich spreche langsam, damit du mich verstehst. كمان ohne...zu (من غير ما) وstatt...zu (بدل ما) بنفس منطق الفاعل الواحد.",
    "examples": [
     {
      "de": "Er spart Geld, um seine Familie in Ägypten zu besuchen.",
      "ar": "هو بيحوّش فلوس عشان يزور أهله في مصر."
     },
     {
      "de": "Ich schreibe die Wörter auf, damit ich sie nicht vergesse.",
      "ar": "بكتب الكلمات عشان مانساهاش."
     }
    ],
    "questions": [
     {
      "id": "a2-26-q1",
      "type": "write",
      "prompt": "اكتب: بذاكر كل يوم عشان أنجح في الامتحان.",
      "answer": "Ich lerne jeden Tag, um die Prüfung zu bestehen.",
      "accept": [],
      "why": "الفاعل واحد فـum...zu bestehen."
     },
     {
      "id": "a2-26-q2",
      "type": "write",
      "prompt": "اكتب: بتكلم ببطء عشان تفهمني كويس.",
      "answer": "Ich spreche langsam, damit du mich gut verstehst.",
      "accept": [],
      "why": "الفاعل مختلف (أنا/إنت) فـdamit وفعلها verstehst في الآخر."
     },
     {
      "id": "a2-26-q3",
      "type": "correct",
      "prompt": "صحّح: Ich gehe zum Arzt, um ich gesund werde.",
      "answer": "Ich gehe zum Arzt, um gesund zu werden.",
      "accept": [],
      "why": "um...zu من غير فاعل جوهها."
     },
     {
      "id": "a2-26-q4",
      "type": "write",
      "prompt": "اكتب: هي سافرت من غير ما تقول لحد.",
      "answer": "Sie ist abgereist, ohne jemandem etwas zu sagen.",
      "accept": [],
      "why": "ohne...zu sagen، وjemandem Dativ."
     },
     {
      "id": "a2-26-q5",
      "type": "order",
      "prompt": "رتّب: um / er / früher / aufzustehen / geht / er / früher / schlafen",
      "answer": "Er geht früher schlafen, um früher aufzustehen.",
      "accept": [],
      "why": "aufzustehen فعل منفصل مع zu في النص."
     },
     {
      "id": "a2-26-q6",
      "type": "write",
      "prompt": "اكتب: بدل ما تتفرج على التلفزيون، ذاكر نص ساعة.",
      "answer": "Statt fernzusehen, lern eine halbe Stunde.",
      "accept": [
       "Statt fernzusehen, solltest du eine halbe Stunde lernen."
      ],
      "why": "statt...zu مع فعل منفصل fernzusehen."
     }
    ]
   },
   {
    "id": "a2-27",
    "level": "A2",
    "order": 27,
    "source": "Nicos Weg A2 – امتداد تطبيقي: أخبار وإعلانات",
    "title": "مقدمة المبني للمجهول Passiv: werden + Partizip II",
    "explanation": "المبني للمجهول بيركّز على الحدث مش مين عمله: Das Zimmer wird jeden Tag geputzt (الأوضة بتتنضف كل يوم). التركيب: werden متصرفة + Partizip II آخر الجملة. الماضي البسيط: wurde + Partizip II: Das Haus wurde 2020 gebaut. لو عايز تذكر الفاعل بنستخدم von + Dativ: Der Brief wurde von meiner Schwester geschrieben. ماتخلطش مع sein + Partizip اللي بيوصف حالة ناتجة: Die Tür ist geschlossen (الباب مقفول دلوقتي).",
    "examples": [
     {
      "de": "In dieser Fabrik werden Autos produziert und in viele Länder verkauft.",
      "ar": "في المصنع ده العربيات بتتصنع وتتباع لبلاد كتير."
     },
     {
      "de": "Die Prüfung wurde gestern von vielen Schülern geschrieben.",
      "ar": "الامتحان اتكتب إمبارح من طلبة كتير."
     }
    ],
    "questions": [
     {
      "id": "a2-27-q1",
      "type": "write",
      "prompt": "اكتب في المبني للمجهول: الأوضة بتتنضف كل يوم والشبابيك بتتفتح الصبح.",
      "answer": "Das Zimmer wird jeden Tag geputzt und die Fenster werden morgens geöffnet.",
      "accept": [],
      "why": "wird مع المفرد وwerden مع الجمع + Partizip."
     },
     {
      "id": "a2-27-q2",
      "type": "write",
      "prompt": "اكتب: الجواب اتبعت امبارح من أخويا.",
      "answer": "Der Brief wurde gestern von meinem Bruder geschickt.",
      "accept": [],
      "why": "wurde للماضي وvon meinem Bruder للفاعل."
     },
     {
      "id": "a2-27-q3",
      "type": "correct",
      "prompt": "صحّح: Das Essen wird von dem Koch gekochen.",
      "answer": "Das Essen wird von dem Koch gekocht.",
      "accept": [
       "Das Essen wird vom Koch gekocht."
      ],
      "why": "المبني للمجهول Partizip gekocht مش مصدر kochen."
     },
     {
      "id": "a2-27-q4",
      "type": "write",
      "prompt": "اكتب: هنا ممنوع التدخين. (استخدم Passiv مع dürfen)",
      "answer": "Hier darf nicht geraucht werden.",
      "accept": [],
      "why": "Modal + Partizip + werden في الآخر."
     },
     {
      "id": "a2-27-q5",
      "type": "order",
      "prompt": "رتّب: wurde / das neue Krankenhaus / letztes Jahr / eröffnet",
      "answer": "Das neue Krankenhaus wurde letztes Jahr eröffnet.",
      "accept": [],
      "why": "wurde في المكان التاني وeröffnet في الآخر."
     },
     {
      "id": "a2-27-q6",
      "type": "write",
      "prompt": "اكتب الفرق: الباب بيتم قفله الساعة عشرة، ودلوقتي هو مقفول.",
      "answer": "Die Tür wird um zehn Uhr geschlossen, und jetzt ist sie geschlossen.",
      "accept": [],
      "why": "wird geschlossen حدث، وist geschlossen حالة."
     }
    ]
   },
   {
    "id": "a2-28",
    "level": "A2",
    "order": 28,
    "source": "Nicos Weg A2 – Das hört sich gut an! / امتداد",
    "title": "da-compounds وwo-compounds مع فعل + حرف جر",
    "explanation": "لما المفعول بتاع حرف الجر يكون شيء مش شخص، بنستخدم da + حرف الجر: darauf, damit, davon, dafür, darüber. مثال: Ich warte auf den Bus. → Ich warte darauf. لو حرف الجر بيبدأ بحرف متحرك بنزود r: darauf, darüber, daran. للسؤال عن شيء: Worauf wartest du؟ أما الشخص فبنستخدم حرف الجر + ضمير: Auf wen wartest du? / Ich warte auf ihn. وda-compound ممكن يفتح جملة فرعية: Ich freue mich darauf, dich zu sehen.",
    "examples": [
     {
      "de": "Ich träume davon, eines Tages mit meiner Familie in Deutschland zu leben.",
      "ar": "بحلم إني أعيش في يوم من الأيام مع أهلي في ألمانيا."
     },
     {
      "de": "Worüber sprecht ihr? Wir sprechen über unsere Pläne.",
      "ar": "بتتكلموا عن إيه؟ بنتكلم عن خططنا."
     }
    ],
    "questions": [
     {
      "id": "a2-28-q1",
      "type": "write",
      "prompt": "اكتب رد بضمير da: هل أنت مستني الأتوبيس؟ أيوه، أنا مستنيه.",
      "answer": "Wartest du auf den Bus? Ja, ich warte darauf.",
      "accept": [],
      "why": "شيء مع auf يبقى darauf."
     },
     {
      "id": "a2-28-q2",
      "type": "write",
      "prompt": "اكتب سؤال وجواب: عن إيه بتفكر؟ بفكر في الامتحان.",
      "answer": "Woran denkst du? Ich denke an die Prüfung.",
      "accept": [
       "Woran denkst du? Ich denke daran."
      ],
      "why": "denken an + شيء: woran/daran."
     },
     {
      "id": "a2-28-q3",
      "type": "correct",
      "prompt": "صحّح: Ich warte auf ihn. (المقصود الأتوبيس der Bus)",
      "answer": "Ich warte darauf.",
      "accept": [],
      "why": "الأتوبيس شيء فبنستخدم darauf مش auf ihn."
     },
     {
      "id": "a2-28-q4",
      "type": "write",
      "prompt": "اكتب: أنا فرحان إني هشوفك بكره. (sich freuen auf + zu)",
      "answer": "Ich freue mich darauf, dich morgen zu sehen.",
      "accept": [],
      "why": "darauf بتفتح مصدر zu بعدها."
     },
     {
      "id": "a2-28-q5",
      "type": "order",
      "prompt": "رتّب: davon / er / träumt / ein eigenes Geschäft / zu öffnen",
      "answer": "Er träumt davon, ein eigenes Geschäft zu öffnen.",
      "accept": [],
      "why": "träumen von + شيء/حدث: davon zu öffnen."
     },
     {
      "id": "a2-28-q6",
      "type": "write",
      "prompt": "اكتب سؤال عن شخص وجوابه: على مين مستني؟ مستني أخويا.",
      "answer": "Auf wen wartest du? Ich warte auf meinen Bruder.",
      "accept": [
       "Auf wen wartest du? Ich warte auf ihn."
      ],
      "why": "الشخص ماينفعش معاه wo-compound، بنقول auf wen."
     }
    ]
   },
   {
    "id": "a2-29",
    "level": "A2",
    "order": 29,
    "source": "Nicos Weg A2 – Bahnreisen",
    "title": "الأفعال المنفصلة Trennbare Verben في كل الأزمنة والجمل الفرعية",
    "explanation": "الفعل المنفصل جزؤه الأول بيروح آخر الجملة الرئيسية في الحاضر والماضي البسيط: Der Zug kommt um acht an. مع Modal المصدر بيبقى كلمة واحدة آخر الجملة: Ich muss früh aufstehen. في Perfekt الـge بتدخل بين الجزئين: aufgestanden, angekommen, eingekauft. في الجملة الفرعية الفعل بيتلزق تاني وبيروح الآخر: ..., weil ich früh aufstehe / ..., weil ich früh aufgestanden bin. أفعال مهمة: ankommen, abfahren, aufstehen, einkaufen, anrufen, mitkommen, zurückkommen.",
    "examples": [
     {
      "de": "Der Zug fährt um sechs ab, deshalb stehe ich um fünf auf.",
      "ar": "القطر بيتحرك الساعة ستة، عشان كده بصحى الساعة خمسة."
     },
     {
      "de": "Kannst du mich morgen anrufen, wenn du zu Hause ankommst?",
      "ar": "ممكن تتصل بيا بكره لما توصل البيت؟"
     }
    ],
    "questions": [
     {
      "id": "a2-29-q1",
      "type": "write",
      "prompt": "اكتب: صحيت بدري، اشتريت أكل، وبعدين اتصلت بأمي.",
      "answer": "Ich bin früh aufgestanden, habe Essen eingekauft und dann meine Mutter angerufen.",
      "accept": [],
      "why": "aufgestanden وeingekauft وangerufen في Perfekt."
     },
     {
      "id": "a2-29-q2",
      "type": "write",
      "prompt": "اكتب: لو القطر وصل متأخر، هرجع البيت متأخر.",
      "answer": "Wenn der Zug zu spät ankommt, komme ich spät nach Hause zurück.",
      "accept": [],
      "why": "في wenn الفعل ankommt ملزوق في الآخر، وفي الرئيسية zurück في الآخر."
     },
     {
      "id": "a2-29-q3",
      "type": "correct",
      "prompt": "صحّح: Ich rufe dich morgen an, weil ich komme heute spät zurück.",
      "answer": "Ich rufe dich morgen an, weil ich heute spät zurückkomme.",
      "accept": [],
      "why": "في weil الفعل المنفصل zurückkomme بيبقى كلمة واحدة في الآخر."
     },
     {
      "id": "a2-29-q4",
      "type": "write",
      "prompt": "اكتب: هل هتيجي معانا ولا هتفضل في البيت؟",
      "answer": "Kommst du mit oder bleibst du zu Hause?",
      "accept": [
       "Kommst du mit uns mit oder bleibst du zu Hause?"
      ],
      "why": "mitkommen: Kommst du ... mit؟"
     },
     {
      "id": "a2-29-q5",
      "type": "order",
      "prompt": "رتّب: ab / der Bus / um sieben / fährt / vom Bahnhof",
      "answer": "Der Bus fährt um sieben vom Bahnhof ab.",
      "accept": [],
      "why": "ab آخر الجملة الرئيسية."
     },
     {
      "id": "a2-29-q6",
      "type": "write",
      "prompt": "اكتب: لازم أصحى بدري بكره لأني مسافر لأهلي.",
      "answer": "Ich muss morgen früh aufstehen, weil ich zu meiner Familie reise.",
      "accept": [],
      "why": "مع muss المصدر aufstehen كلمة واحدة في الآخر."
     }
    ]
   }
  ],
  "B1": [
   {
    "id": "b1-01",
    "level": "B1",
    "order": 1,
    "source": "Nicos Weg B1 – Wohnen / Adjektivdeklination",
    "title": "نهايات الصفات: Nominativ وAkkusativ",
    "explanation": "نهاية الصفة بتتغير حسب الأداة والحالة والجنس والعدد. بعد der/die/das في Nominativ وAkkusativ غالبًا -e، وفي جمع Akkusativ و مذكر Akkusativ -en. بعد ein في Nominativ مذكر ومحايد -er/-es، وبعد kein/الملكية في الجمع -en. من غير أداة الصفة نفسها بتشيل علامة الأداة: guter Wein, kaltes Wasser.",
    "examples": [
     {
      "de": "Der kleine Balkon ist sonnig.",
      "ar": "البلكونة الصغيرة مشمسة."
     },
     {
      "de": "Ich suche eine ruhige Wohnung und einen großen Balkon.",
      "ar": "بدوّر على شقة هادية وبلكونة كبيرة."
     }
    ],
    "questions": [
     {
      "id": "b1-01-q1",
      "type": "write",
      "prompt": "اكتب بالألماني: أشتري قميصًا أبيض جديدًا.",
      "answer": "Ich kaufe ein neues weißes Hemd.",
      "accept": [],
      "why": "Hemd محايد Akkusativ بعد ein، فالنهاية -es."
     },
     {
      "id": "b1-01-q2",
      "type": "write",
      "prompt": "اكتب: الأطفال الصغار يلعبون في الحديقة الكبيرة. (حديقة = der Garten، في = in + Dativ هنا للثبات)",
      "answer": "Die kleinen Kinder spielen in dem großen Garten.",
      "accept": [
       "Die kleinen Kinder spielen im großen Garten."
      ],
      "why": "جمع بعد die النهاية -en، وDativ مذكر بعد dem النهاية -en."
     },
     {
      "id": "b1-01-q3",
      "type": "correct",
      "prompt": "صحّح: Ich sehe der alte Mann.",
      "answer": "Ich sehe den alten Mann.",
      "accept": [],
      "why": "sehen بياخد Akkusativ: den alten Mann."
     },
     {
      "id": "b1-01-q4",
      "type": "write",
      "prompt": "اكتب من غير أداة: أحتاج ماءً باردًا وخبزًا طازجًا.",
      "answer": "Ich brauche kaltes Wasser und frisches Brot.",
      "accept": [],
      "why": "من غير أداة في Akkusativ المحايد النهاية -es."
     },
     {
      "id": "b1-01-q5",
      "type": "order",
      "prompt": "رتّب: Wohnung / eine / helle / sucht / meine Schwester",
      "answer": "Meine Schwester sucht eine helle Wohnung.",
      "accept": [],
      "why": "فاعل + فعل + مفعول، والصفة قبل الاسم."
     },
     {
      "id": "b1-01-q6",
      "type": "write",
      "prompt": "اكتب: هذه سيارة ألمانية سريعة. (استخدم das Auto)",
      "answer": "Das ist ein schnelles deutsches Auto.",
      "accept": [],
      "why": "بعد ein في Nominativ المحايد -es للصفتين."
     }
    ]
   },
   {
    "id": "b1-02",
    "level": "B1",
    "order": 2,
    "source": "Nicos Weg B1 – Arbeit und Alltag / Adjektivdeklination im Dativ und Genitiv",
    "title": "نهايات الصفات: Dativ وGenitiv",
    "explanation": "في Dativ بعد أداة معرفة أو ein/kein/ملكية النهاية دايمًا -en في كل الأجناس والجمع. في Genitiv بعد الأداة النهاية -en غالبًا. من غير أداة: Dativ مذكر/محايد -em ومؤنث -er وجمع -en، وGenitiv مذكر/محايد -en ومؤنث/جمع -er. ركّز: Dativ هو أسهل حالة لأن -en بتكسب تقريبًا دايمًا.",
    "examples": [
     {
      "de": "Mit einem alten Freund spreche ich oft.",
      "ar": "بتكلم كتير مع صديق قديم."
     },
     {
      "de": "Die Farbe des neuen Autos gefällt mir.",
      "ar": "لون العربية الجديدة عاجبني."
     }
    ],
    "questions": [
     {
      "id": "b1-02-q1",
      "type": "write",
      "prompt": "اكتب: أسكن مع أختي الصغيرة في شقة هادئة.",
      "answer": "Ich wohne mit meiner kleinen Schwester in einer ruhigen Wohnung.",
      "accept": [],
      "why": "mit وin للثبات Dativ، النهاية -en."
     },
     {
      "id": "b1-02-q2",
      "type": "write",
      "prompt": "اكتب: بسبب الطقس السيئ بقينا في البيت. (wegen + Genitiv)",
      "answer": "Wegen des schlechten Wetters blieben wir zu Hause.",
      "accept": [],
      "why": "Genitiv محايد بعد des والصفة -en."
     },
     {
      "id": "b1-02-q3",
      "type": "correct",
      "prompt": "صحّح: Ich helfe dem junger Mann.",
      "answer": "Ich helfe dem jungen Mann.",
      "accept": [],
      "why": "helfen + Dativ، وبعد dem النهاية -en."
     },
     {
      "id": "b1-02-q4",
      "type": "write",
      "prompt": "اكتب من غير أداة: أشرب قهوة بحليب ساخن.",
      "answer": "Ich trinke Kaffee mit heißer Milch.",
      "accept": [],
      "why": "mit + Dativ مؤنث من غير أداة: -er."
     },
     {
      "id": "b1-02-q5",
      "type": "order",
      "prompt": "رتّب: den / kleinen / Kindern / gibt / sie / Bücher",
      "answer": "Sie gibt den kleinen Kindern Bücher.",
      "accept": [],
      "why": "Dativ جمع den kleinen Kindern قبل المفعول."
     },
     {
      "id": "b1-02-q6",
      "type": "write",
      "prompt": "اكتب: عنوان الشركة الجديدة موجود على الموقع.",
      "answer": "Die Adresse der neuen Firma steht auf der Website.",
      "accept": [],
      "why": "Genitiv مؤنث der neuen Firma."
     }
    ]
   },
   {
    "id": "b1-03",
    "level": "B1",
    "order": 3,
    "source": "Nicos Weg B1 – Menschen und Beziehungen / Relativsätze",
    "title": "جمل الوصل Relativsätze: Nominativ وAkkusativ",
    "explanation": "ضمير الوصل بياخد جنس وعدد الاسم اللي قبله، لكن حالته من وظيفته جوه جملة الوصل. الفعل بيروح آخر جملة الوصل. في Nominativ: der/die/das/die، وفي Akkusativ المذكر بس بيبقى den. دي أهم نقطة: متنسخش حالة الاسم اللي برّه.",
    "examples": [
     {
      "de": "Der Mann, der dort steht, ist mein Chef.",
      "ar": "الراجل اللي واقف هناك مديري."
     },
     {
      "de": "Die Frau, die ich gestern gesehen habe, arbeitet hier.",
      "ar": "الست اللي شفتها امبارح بتشتغل هنا."
     }
    ],
    "questions": [
     {
      "id": "b1-03-q1",
      "type": "write",
      "prompt": "ادمج بجملة وصل: Das ist der Lehrer. Er hilft mir immer.",
      "answer": "Das ist der Lehrer, der mir immer hilft.",
      "accept": [],
      "why": "الضمير فاعل Nominativ مذكر der، والفعل آخر الجملة."
     },
     {
      "id": "b1-03-q2",
      "type": "write",
      "prompt": "ادمج: Ich kenne das Mädchen. Du hast es angerufen.",
      "answer": "Ich kenne das Mädchen, das du angerufen hast.",
      "accept": [],
      "why": "الضمير مفعول محايد das."
     },
     {
      "id": "b1-03-q3",
      "type": "correct",
      "prompt": "صحّح: Der Film, der ich gesehen habe, war lang.",
      "answer": "Der Film, den ich gesehen habe, war lang.",
      "accept": [],
      "why": "Film مفعول جوه جملة الوصل، فـden."
     },
     {
      "id": "b1-03-q4",
      "type": "write",
      "prompt": "اكتب: الكتاب الذي أقرأه الآن ممتع.",
      "answer": "Das Buch, das ich jetzt lese, ist interessant.",
      "accept": [],
      "why": "Buch محايد ومفعول: das."
     },
     {
      "id": "b1-03-q5",
      "type": "order",
      "prompt": "رتّب: die / Kinder, / spielen / die / draußen / sind / laut",
      "answer": "Die Kinder, die draußen spielen, sind laut.",
      "accept": [],
      "why": "جمع Nominativ die والفعل spielen في الآخر."
     },
     {
      "id": "b1-03-q6",
      "type": "write",
      "prompt": "اكتب: أبحث عن الشقة التي رأيناها أمس.",
      "answer": "Ich suche die Wohnung, die wir gestern gesehen haben.",
      "accept": [],
      "why": "Wohnung مؤنث ومفعول: die."
     }
    ]
   },
   {
    "id": "b1-04",
    "level": "B1",
    "order": 4,
    "source": "Nicos Weg B1 – Alltag / Relativsätze mit Dativ und Präpositionen",
    "title": "جمل الوصل: Dativ وحروف الجر",
    "explanation": "في Dativ ضمائر الوصل: dem/der/dem/denen، والجمع بيضيف -n للاسم لو مش منتهي بـn أو s. لو فيه حرف جر، بييجي قبل ضمير الوصل وبيحدد الحالة: mit dem, für die, auf dem. حرف الجر مبيتأخرش لآخر الجملة زي الإنجليزي.",
    "examples": [
     {
      "de": "Die Kollegin, mit der ich arbeite, ist sehr nett.",
      "ar": "الزميلة اللي بشتغل معاها لطيفة جدًا."
     },
     {
      "de": "Das ist der Freund, dem ich geholfen habe.",
      "ar": "ده الصديق اللي ساعدته."
     }
    ],
    "questions": [
     {
      "id": "b1-04-q1",
      "type": "write",
      "prompt": "ادمج: Das ist die Frau. Ich spreche oft mit ihr.",
      "answer": "Das ist die Frau, mit der ich oft spreche.",
      "accept": [],
      "why": "mit + Dativ مؤنث: mit der."
     },
     {
      "id": "b1-04-q2",
      "type": "write",
      "prompt": "اكتب: الأطفال الذين أعطيتهم الكتب سعداء.",
      "answer": "Die Kinder, denen ich die Bücher gegeben habe, sind glücklich.",
      "accept": [],
      "why": "جمع Dativ: denen."
     },
     {
      "id": "b1-04-q3",
      "type": "correct",
      "prompt": "صحّح: Der Stuhl, auf den ich sitze, ist kaputt.",
      "answer": "Der Stuhl, auf dem ich sitze, ist kaputt.",
      "accept": [],
      "why": "sitzen على حاجة ثابتة: auf + Dativ."
     },
     {
      "id": "b1-04-q4",
      "type": "write",
      "prompt": "اكتب: الشركة التي أعمل لديها كبيرة. (bei)",
      "answer": "Die Firma, bei der ich arbeite, ist groß.",
      "accept": [],
      "why": "bei + Dativ مؤنث der."
     },
     {
      "id": "b1-04-q5",
      "type": "order",
      "prompt": "رتّب: dem / Mann, / ich / vertraue / dem / ist / ehrlich",
      "answer": "Der Mann, dem ich vertraue, ist ehrlich.",
      "accept": [],
      "why": "vertrauen + Dativ."
     },
     {
      "id": "b1-04-q6",
      "type": "write",
      "prompt": "اكتب: المدينة التي أسكن فيها هادئة.",
      "answer": "Die Stadt, in der ich wohne, ist ruhig.",
      "accept": [],
      "why": "in للثبات + Dativ مؤنث."
     }
    ]
   },
   {
    "id": "b1-05",
    "level": "B1",
    "order": 5,
    "source": "Nicos Weg B1 – Familie / Relativsätze im Genitiv",
    "title": "جمل الوصل في Genitiv: dessen وderen",
    "explanation": "dessen للمذكر والمحايد، وderen للمؤنث والجمع، ومعناهم «اللي ... بتاعه/بتاعها/بتاعهم». الاسم اللي بعدها بييجي من غير أداة غالبًا: der Mann, dessen Auto... ومتخلطش بين deren وdenen: denen Dativ جمع، وderen ملكية.",
    "examples": [
     {
      "de": "Die Frau, deren Kind krank ist, bleibt zu Hause.",
      "ar": "الست اللي طفلها تعبان قاعدة في البيت."
     },
     {
      "de": "Der Student, dessen Fahrrad kaputt ist, kommt zu Fuß.",
      "ar": "الطالب اللي عجلته بايظة جاي ماشي."
     }
    ],
    "questions": [
     {
      "id": "b1-05-q1",
      "type": "write",
      "prompt": "ادمج: Das ist der Arzt. Seine Praxis ist in der Nähe.",
      "answer": "Das ist der Arzt, dessen Praxis in der Nähe ist.",
      "accept": [],
      "why": "مذكر ملكية: dessen."
     },
     {
      "id": "b1-05-q2",
      "type": "write",
      "prompt": "اكتب: الجيران الذين حديقتهم كبيرة لطفاء.",
      "answer": "Die Nachbarn, deren Garten groß ist, sind nett.",
      "accept": [],
      "why": "جمع ملكية: deren."
     },
     {
      "id": "b1-05-q3",
      "type": "correct",
      "prompt": "صحّح: Die Lehrerin, dessen Unterricht gut ist, ist krank.",
      "answer": "Die Lehrerin, deren Unterricht gut ist, ist krank.",
      "accept": [],
      "why": "Lehrerin مؤنث: deren."
     },
     {
      "id": "b1-05-q4",
      "type": "write",
      "prompt": "اكتب: البيت الذي سقفه قديم رخيص.",
      "answer": "Das Haus, dessen Dach alt ist, ist günstig.",
      "accept": [],
      "why": "Haus محايد: dessen."
     },
     {
      "id": "b1-05-q5",
      "type": "order",
      "prompt": "رتّب: deren / die / Mutter / arbeitet / Kinder, / viel / spielen / allein",
      "answer": "Die Kinder, deren Mutter viel arbeitet, spielen allein.",
      "accept": [],
      "why": "deren + فاعل Mutter + فعل آخر الجملة."
     },
     {
      "id": "b1-05-q6",
      "type": "write",
      "prompt": "اكتب: الشركة التي منتجاتها معروفة تبحث عن موظفين.",
      "answer": "Die Firma, deren Produkte bekannt sind, sucht Mitarbeiter.",
      "accept": [],
      "why": "Firma مؤنث: deren Produkte."
     }
    ]
   },
   {
    "id": "b1-06",
    "level": "B1",
    "order": 6,
    "source": "Nicos Weg B1 – Medien und Arbeit / Passiv",
    "title": "المبني للمجهول Passiv: الحاضر والماضي التام",
    "explanation": "Passiv الحاضر: werden مصرّف + Partizip II في الآخر. الماضي التام: ist/sind + Partizip II + worden (مش geworden). الفاعل لو مهم بييجي بـvon + Dativ للشخص، وdurch + Akkusativ للوسيلة/السبب. بنستخدمه لما الحدث أهم من مين عمله.",
    "examples": [
     {
      "de": "Das Paket wird heute geliefert.",
      "ar": "الطرد هيتوصل النهاردة."
     },
     {
      "de": "Die E-Mail ist gestern geschickt worden.",
      "ar": "الإيميل اتبعت امبارح."
     }
    ],
    "questions": [
     {
      "id": "b1-06-q1",
      "type": "write",
      "prompt": "حوّل للمبني للمجهول حاضر: Man repariert das Auto.",
      "answer": "Das Auto wird repariert.",
      "accept": [],
      "why": "werden + Partizip II."
     },
     {
      "id": "b1-06-q2",
      "type": "write",
      "prompt": "حوّل للماضي التام المبني للمجهول: Man hat die Wohnung verkauft.",
      "answer": "Die Wohnung ist verkauft worden.",
      "accept": [],
      "why": "ist + verkauft + worden."
     },
     {
      "id": "b1-06-q3",
      "type": "correct",
      "prompt": "صحّح: Das Fenster ist geöffnet geworden.",
      "answer": "Das Fenster ist geöffnet worden.",
      "accept": [],
      "why": "في Passiv بنقول worden مش geworden."
     },
     {
      "id": "b1-06-q4",
      "type": "write",
      "prompt": "اكتب: تُبنى مدرسة جديدة هنا.",
      "answer": "Hier wird eine neue Schule gebaut.",
      "accept": [],
      "why": "فاعل نحوي مؤنث مفرد: wird."
     },
     {
      "id": "b1-06-q5",
      "type": "order",
      "prompt": "رتّب: worden / die / gestern / Briefe / geschickt / sind",
      "answer": "Die Briefe sind gestern geschickt worden.",
      "accept": [],
      "why": "جمع sind + Partizip + worden."
     },
     {
      "id": "b1-06-q6",
      "type": "write",
      "prompt": "اكتب: كُتب التقرير بواسطة المديرة. (ماضٍ تام مبني للمجهول)",
      "answer": "Der Bericht ist von der Chefin geschrieben worden.",
      "accept": [],
      "why": "von + Dativ للفاعل الشخص."
     }
    ]
   },
   {
    "id": "b1-07",
    "level": "B1",
    "order": 7,
    "source": "Nicos Weg B1 – Regeln und Arbeit / Passiv in der Vergangenheit und mit Modalverben",
    "title": "Passiv: Präteritum ومع أفعال المودال",
    "explanation": "Passiv في Präteritum: wurde/wurden + Partizip II، وده شائع في الكتابة والأخبار. مع المودال: modal مصرّف + Partizip II + werden في الآخر: Das muss gemacht werden. في الماضي مع مودال: musste gemacht werden. رتّب الآخر صح: Partizip قبل werden.",
    "examples": [
     {
      "de": "Die Brücke wurde 1990 gebaut.",
      "ar": "الكوبري اتبنى سنة 1990."
     },
     {
      "de": "Die Rechnung muss heute bezahlt werden.",
      "ar": "الفاتورة لازم تتدفع النهاردة."
     }
    ],
    "questions": [
     {
      "id": "b1-07-q1",
      "type": "write",
      "prompt": "اكتب بـPräteritum Passiv: بُني البيت قبل مئة عام.",
      "answer": "Das Haus wurde vor hundert Jahren gebaut.",
      "accept": [],
      "why": "wurde + gebaut."
     },
     {
      "id": "b1-07-q2",
      "type": "write",
      "prompt": "اكتب: يجب إصلاح السيارة غدًا.",
      "answer": "Das Auto muss morgen repariert werden.",
      "accept": [],
      "why": "muss + repariert + werden."
     },
     {
      "id": "b1-07-q3",
      "type": "correct",
      "prompt": "صحّح: Die Tür kann geöffnet wird.",
      "answer": "Die Tür kann geöffnet werden.",
      "accept": [],
      "why": "بعد المودال werden مصدر في الآخر."
     },
     {
      "id": "b1-07-q4",
      "type": "write",
      "prompt": "اكتب: لم يكن مسموحًا بتدخين هنا. (dürfen ماضٍ + Passiv، فعل rauchen)",
      "answer": "Hier durfte nicht geraucht werden.",
      "accept": [],
      "why": "durfte + geraucht + werden."
     },
     {
      "id": "b1-07-q5",
      "type": "order",
      "prompt": "رتّب: werden / die / sollen / Aufgaben / heute / erledigt",
      "answer": "Die Aufgaben sollen heute erledigt werden.",
      "accept": [],
      "why": "sollen + erledigt + werden."
     },
     {
      "id": "b1-07-q6",
      "type": "write",
      "prompt": "اكتب بـPräteritum: أُغلقت المحلات يوم الأحد.",
      "answer": "Die Geschäfte wurden am Sonntag geschlossen.",
      "accept": [],
      "why": "جمع wurden."
     }
    ]
   },
   {
    "id": "b1-08",
    "level": "B1",
    "order": 8,
    "source": "Nicos Weg B1 – Wünsche und Pläne / Konjunktiv II der Vergangenheit",
    "title": "Konjunktiv II في الماضي: hätte / wäre + Partizip II",
    "explanation": "للكلام عن حاجة محصلتش في الماضي والندم: hätte + Partizip II لمعظم الأفعال، وwäre + Partizip II لأفعال الحركة وتغيّر الحالة وsein/bleiben. الجملة الشرطية: Wenn ich Zeit gehabt hätte, wäre ich gekommen. في الكلام اليومي hätte/wäre أسهل وأوضح من صيغ نادرة.",
    "examples": [
     {
      "de": "Wenn ich früher aufgestanden wäre, hätte ich den Zug erreicht.",
      "ar": "لو كنت صحيت بدري كنت لحقت القطر."
     },
     {
      "de": "Ich hätte dir gern geholfen.",
      "ar": "كنت حابب أساعدك."
     }
    ],
    "questions": [
     {
      "id": "b1-08-q1",
      "type": "write",
      "prompt": "اكتب: لو كنت ذاكرت أكثر، لكنت نجحت في الامتحان.",
      "answer": "Wenn ich mehr gelernt hätte, hätte ich die Prüfung bestanden.",
      "accept": [],
      "why": "hätte + gelernt / bestanden."
     },
     {
      "id": "b1-08-q2",
      "type": "write",
      "prompt": "اكتب: كان المفروض أتصل بيك امبارح. (hätte ... sollen)",
      "answer": "Ich hätte dich gestern anrufen sollen.",
      "accept": [],
      "why": "مودال في الماضي الافتراضي: hätte + مصدر + sollen."
     },
     {
      "id": "b1-08-q3",
      "type": "correct",
      "prompt": "صحّح: Wenn ich reich gewesen hätte, wäre ich gereist.",
      "answer": "Wenn ich reich gewesen wäre, wäre ich gereist.",
      "accept": [],
      "why": "sein بياخد wäre gewesen."
     },
     {
      "id": "b1-08-q4",
      "type": "write",
      "prompt": "اكتب: لو لم تمطر، لكنا ذهبنا إلى الحديقة.",
      "answer": "Wenn es nicht geregnet hätte, wären wir in den Park gegangen.",
      "accept": [],
      "why": "gehen بياخد wäre gegangen."
     },
     {
      "id": "b1-08-q5",
      "type": "order",
      "prompt": "رتّب: gekommen / wäre / ich / wenn / eingeladen / hättest / du / mich",
      "answer": "Ich wäre gekommen, wenn du mich eingeladen hättest.",
      "accept": [],
      "why": "النتيجة الأول وبعدها wenn بفعلها في الآخر."
     },
     {
      "id": "b1-08-q6",
      "type": "write",
      "prompt": "اكتب: كنت سأشتري السيارة لو كانت أرخص.",
      "answer": "Ich hätte das Auto gekauft, wenn es günstiger gewesen wäre.",
      "accept": [],
      "why": "hätte gekauft + gewesen wäre."
     }
    ]
   },
   {
    "id": "b1-09",
    "level": "B1",
    "order": 9,
    "source": "Nicos Weg B1 – Ratschläge / Konjunktiv II mit Modalverben",
    "title": "Konjunktiv II: النصيحة والافتراض مع المودال",
    "explanation": "hätte/wäre + مصدر + مودال مصدر: Du hättest früher gehen sollen يعني كان المفروض تمشي بدري. hätte ... können يعني كان ممكن، وhätte ... müssen يعني كان لازم. ترتيب الآخر ثابت: مصدر الفعل الأساسي قبل مصدر المودال. للنصيحة الحاضرة: Du solltest... / An deiner Stelle würde ich...",
    "examples": [
     {
      "de": "Du hättest mich anrufen sollen.",
      "ar": "كان المفروض تتصل بيا."
     },
     {
      "de": "An deiner Stelle würde ich mit dem Chef sprechen.",
      "ar": "لو مكانك كنت كلمت المدير."
     }
    ],
    "questions": [
     {
      "id": "b1-09-q1",
      "type": "write",
      "prompt": "اكتب: كان بإمكانك مساعدتي أمس.",
      "answer": "Du hättest mir gestern helfen können.",
      "accept": [],
      "why": "hättest + helfen + können."
     },
     {
      "id": "b1-09-q2",
      "type": "write",
      "prompt": "اكتب: كان يجب علينا حجز الفندق مبكرًا.",
      "answer": "Wir hätten das Hotel früher buchen sollen.",
      "accept": [],
      "why": "hätten + buchen + sollen."
     },
     {
      "id": "b1-09-q3",
      "type": "correct",
      "prompt": "صحّح: Ich hätte früher sollen gehen.",
      "answer": "Ich hätte früher gehen sollen.",
      "accept": [],
      "why": "المصدر الأساسي قبل sollen."
     },
     {
      "id": "b1-09-q4",
      "type": "write",
      "prompt": "اكتب نصيحة: لو مكانك، لتعلمت الألمانية كل يوم.",
      "answer": "An deiner Stelle würde ich jeden Tag Deutsch lernen.",
      "accept": [],
      "why": "würde + مصدر."
     },
     {
      "id": "b1-09-q5",
      "type": "order",
      "prompt": "رتّب: müssen / er / hätte / warten / länger",
      "answer": "Er hätte länger warten müssen.",
      "accept": [],
      "why": "hätte + warten + müssen."
     },
     {
      "id": "b1-09-q6",
      "type": "write",
      "prompt": "اكتب: لم يكن يجب أن تدفع كل شيء وحدك. (hättest ... müssen منفية)",
      "answer": "Du hättest nicht alles allein bezahlen müssen.",
      "accept": [],
      "why": "النفي قبل المفعول، والآخر bezahlen müssen."
     }
    ]
   },
   {
    "id": "b1-10",
    "level": "B1",
    "order": 10,
    "source": "Nicos Weg B1 – Erlebnisse / Plusquamperfekt",
    "title": "Plusquamperfekt: الماضي الأسبق",
    "explanation": "Plusquamperfekt بيعبّر عن حدث حصل قبل حدث ماضٍ تاني: hatte/war + Partizip II. بنفس قاعدة haben/sein في Perfekt. بيظهر كتير مع nachdem: Nachdem ich gegessen hatte, ging ich spazieren. الحدث الأقدم Plusquamperfekt، واللي بعده Präteritum أو Perfekt.",
    "examples": [
     {
      "de": "Nachdem er die Arbeit beendet hatte, fuhr er nach Hause.",
      "ar": "بعد ما خلّص الشغل روح البيت."
     },
     {
      "de": "Sie war schon gegangen, als ich ankam.",
      "ar": "هي كانت مشيت أصلًا لما وصلت."
     }
    ],
    "questions": [
     {
      "id": "b1-10-q1",
      "type": "write",
      "prompt": "اكتب: بعد أن اشتريت التذكرة، ذهبت إلى المحطة.",
      "answer": "Nachdem ich die Fahrkarte gekauft hatte, ging ich zum Bahnhof.",
      "accept": [],
      "why": "الأقدم hatte gekauft."
     },
     {
      "id": "b1-10-q2",
      "type": "write",
      "prompt": "اكتب: عندما وصلنا، كان الفيلم قد بدأ.",
      "answer": "Als wir ankamen, hatte der Film schon begonnen.",
      "accept": [],
      "why": "beginnen مع haben."
     },
     {
      "id": "b1-10-q3",
      "type": "correct",
      "prompt": "صحّح: Nachdem ich aufgestanden hatte, ich frühstückte.",
      "answer": "Nachdem ich aufgestanden war, frühstückte ich.",
      "accept": [],
      "why": "aufstehen مع sein، والجملة الرئيسية فعلها تاني موضع."
     },
     {
      "id": "b1-10-q4",
      "type": "write",
      "prompt": "اكتب: كانت قد سافرت قبل أن أتصل بها.",
      "answer": "Sie war schon abgereist, bevor ich sie anrief.",
      "accept": [],
      "why": "abreisen مع sein: war abgereist."
     },
     {
      "id": "b1-10-q5",
      "type": "order",
      "prompt": "رتّب: hatte / er / nachdem / angerufen / mich / kam / er / vorbei",
      "answer": "Nachdem er mich angerufen hatte, kam er vorbei.",
      "accept": [],
      "why": "بعد جملة nachdem الفعل في أول الرئيسية."
     },
     {
      "id": "b1-10-q6",
      "type": "write",
      "prompt": "اكتب: لم أكن قد رأيت المدينة من قبل عندما زرتها.",
      "answer": "Ich hatte die Stadt noch nie gesehen, als ich sie besuchte.",
      "accept": [],
      "why": "hatte gesehen للأقدم."
     }
    ]
   },
   {
    "id": "b1-11",
    "level": "B1",
    "order": 11,
    "source": "Nicos Weg B1 – Zeit und Alltag / Temporale Nebensätze",
    "title": "الجمل الزمنية: als, wenn, während, bevor, nachdem, seitdem, bis",
    "explanation": "als لحدث واحد في الماضي، وwenn للحاضر/المستقبل أو التكرار في الماضي. während = أثناء ما، bevor = قبل ما، nachdem = بعد ما وغالبًا زمن أقدم، seitdem = منذ أن، bis = حتى. كلها جمل فرعية والفعل في الآخر. متخلطش wenn الشرطية بالزمنية؛ السياق بيفرّق.",
    "examples": [
     {
      "de": "Als ich Kind war, wohnte ich in Kairo.",
      "ar": "لما كنت طفل كنت ساكن في القاهرة."
     },
     {
      "de": "Während ich koche, hört er Musik.",
      "ar": "بينما أنا بطبخ هو بيسمع مزيكا."
     }
    ],
    "questions": [
     {
      "id": "b1-11-q1",
      "type": "write",
      "prompt": "اكتب: عندما كنت في مصر، زرت أسرتي كل أسبوع. (حدث متكرر في الماضي)",
      "answer": "Wenn ich in Ägypten war, besuchte ich meine Familie jede Woche.",
      "accept": [],
      "why": "التكرار في الماضي بياخد wenn."
     },
     {
      "id": "b1-11-q2",
      "type": "write",
      "prompt": "اكتب: قبل أن أنام، أقرأ قليلًا.",
      "answer": "Bevor ich schlafe, lese ich ein bisschen.",
      "accept": [],
      "why": "bevor + فعل آخر الجملة."
     },
     {
      "id": "b1-11-q3",
      "type": "correct",
      "prompt": "صحّح: Als ich morgen Zeit habe, rufe ich dich an.",
      "answer": "Wenn ich morgen Zeit habe, rufe ich dich an.",
      "accept": [],
      "why": "المستقبل بياخد wenn مش als."
     },
     {
      "id": "b1-11-q4",
      "type": "write",
      "prompt": "اكتب: منذ أن أسكن هنا، أعرف المدينة جيدًا.",
      "answer": "Seitdem ich hier wohne, kenne ich die Stadt gut.",
      "accept": [],
      "why": "seitdem + فعل أخير."
     },
     {
      "id": "b1-11-q5",
      "type": "order",
      "prompt": "رتّب: bis / warte / der / kommt / Bus / ich / hier",
      "answer": "Ich warte hier, bis der Bus kommt.",
      "accept": [],
      "why": "bis جملة فرعية فعلها أخير."
     },
     {
      "id": "b1-11-q6",
      "type": "write",
      "prompt": "اكتب: بينما كان يذاكر، كنت أعمل.",
      "answer": "Während er lernte, arbeitete ich.",
      "accept": [],
      "why": "حدثان متوازيان في الماضي."
     }
    ]
   },
   {
    "id": "b1-12",
    "level": "B1",
    "order": 12,
    "source": "Nicos Weg B1 – Gründe / Präpositionen mit Genitiv",
    "title": "حروف جر مع Genitiv: wegen, trotz, während, statt, innerhalb, außerhalb",
    "explanation": "wegen = بسبب، trotz = رغم، während = أثناء (حرف جر)، statt/anstatt = بدلًا من، innerhalb = داخل/خلال، außerhalb = خارج. كلها رسميًا مع Genitiv: wegen des Wetters, trotz der Kälte. في الكلام اليومي هتسمع wegen dem أحيانًا، لكن في الامتحان والكتابة Genitiv هو الصح.",
    "examples": [
     {
      "de": "Trotz des Regens gehen wir spazieren.",
      "ar": "رغم المطر هنتمشى."
     },
     {
      "de": "Während der Arbeit darf ich nicht telefonieren.",
      "ar": "أثناء الشغل ممنوع أتكلم في التليفون."
     }
    ],
    "questions": [
     {
      "id": "b1-12-q1",
      "type": "write",
      "prompt": "اكتب: بسبب المرض بقيت في البيت.",
      "answer": "Wegen der Krankheit blieb ich zu Hause.",
      "accept": [],
      "why": "wegen + Genitiv مؤنث der."
     },
     {
      "id": "b1-12-q2",
      "type": "write",
      "prompt": "اكتب: رغم التعب واصل العمل.",
      "answer": "Trotz der Müdigkeit arbeitete er weiter.",
      "accept": [],
      "why": "trotz + Genitiv."
     },
     {
      "id": "b1-12-q3",
      "type": "correct",
      "prompt": "صحّح: Wegen dem Stau kam ich zu spät.",
      "answer": "Wegen des Staus kam ich zu spät.",
      "accept": [],
      "why": "الصيغة الصحيحة wegen des Staus."
     },
     {
      "id": "b1-12-q4",
      "type": "write",
      "prompt": "اكتب: بدلًا من القهوة أشرب شايًا.",
      "answer": "Statt des Kaffees trinke ich Tee.",
      "accept": [],
      "why": "statt + Genitiv مذكر des Kaffees."
     },
     {
      "id": "b1-12-q5",
      "type": "order",
      "prompt": "رتّب: des / innerhalb / Monats / antworten / wir / eines",
      "answer": "Wir antworten innerhalb eines Monats.",
      "accept": [],
      "why": "innerhalb + Genitiv."
     },
     {
      "id": "b1-12-q6",
      "type": "write",
      "prompt": "اكتب: خارج المدينة الهواء أنظف.",
      "answer": "Außerhalb der Stadt ist die Luft sauberer.",
      "accept": [],
      "why": "außerhalb + Genitiv مؤنث."
     }
    ]
   },
   {
    "id": "b1-13",
    "level": "B1",
    "order": 13,
    "source": "Nicos Weg B1 – Ziele / Infinitivkonstruktionen",
    "title": "جمل المصدر: um...zu, ohne...zu, statt...zu وzu + Infinitiv",
    "explanation": "um...zu = عشان/لأجل هدف، وفاعلها هو فاعل الجملة الرئيسية. ohne...zu = من غير ما، statt...zu = بدل ما. مع أفعال وتعبيرات كتير بنستخدم zu + مصدر: versuchen zu, vergessen zu, es ist wichtig zu. الأفعال المنفصلة zu بتدخل في النص: aufzustehen, einzukaufen.",
    "examples": [
     {
      "de": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
      "ar": "بتعلم ألماني عشان أشتغل في ألمانيا."
     },
     {
      "de": "Er ging, ohne ein Wort zu sagen.",
      "ar": "مشي من غير ما يقول كلمة."
     }
    ],
    "questions": [
     {
      "id": "b1-13-q1",
      "type": "write",
      "prompt": "اكتب: أذاكر كل يوم لكي أنجح في الامتحان.",
      "answer": "Ich lerne jeden Tag, um die Prüfung zu bestehen.",
      "accept": [],
      "why": "um...zu للهدف."
     },
     {
      "id": "b1-13-q2",
      "type": "write",
      "prompt": "اكتب: بدلًا من النوم، شاهد التلفاز.",
      "answer": "Statt zu schlafen, sah er fern.",
      "accept": [],
      "why": "statt...zu."
     },
     {
      "id": "b1-13-q3",
      "type": "correct",
      "prompt": "صحّح: Ich habe vergessen, dich an zu rufen.",
      "answer": "Ich habe vergessen, dich anzurufen.",
      "accept": [],
      "why": "zu جوه الفعل المنفصل: anzurufen."
     },
     {
      "id": "b1-13-q4",
      "type": "write",
      "prompt": "اكتب: من المهم أن تتكلم كثيرًا.",
      "answer": "Es ist wichtig, viel zu sprechen.",
      "accept": [],
      "why": "es ist wichtig + zu."
     },
     {
      "id": "b1-13-q5",
      "type": "order",
      "prompt": "رتّب: zu / ohne / er / gehen / grüßen",
      "answer": "Er ging, ohne zu grüßen.",
      "accept": [],
      "why": "ohne...zu والفعل الأساسي ging."
     },
     {
      "id": "b1-13-q6",
      "type": "write",
      "prompt": "اكتب: حاولت أن أفتح الباب.",
      "answer": "Ich habe versucht, die Tür zu öffnen.",
      "accept": [],
      "why": "versuchen + zu."
     }
    ]
   },
   {
    "id": "b1-14",
    "level": "B1",
    "order": 14,
    "source": "Nicos Weg B1 – Beruf und Studium / Nominalisierung",
    "title": "تحويل الأفعال والصفات لأسماء Nominalisierung",
    "explanation": "المصدر بيبقى اسم محايد das + مصدر بحرف كبير: das Lernen, das Arbeiten. الصفة بتبقى اسم وبتتصرف زي الصفة: etwas Gutes, nichts Neues, das Beste. التحويل ده شائع في الكتابة الرسمية: بعد وصوله = nach seiner Ankunft، وبسبب مرضه = wegen seiner Krankheit. راقب الحرف الكبير دايمًا.",
    "examples": [
     {
      "de": "Das Lernen macht mir Spaß.",
      "ar": "المذاكرة ممتعة بالنسبة لي."
     },
     {
      "de": "Ich wünsche dir alles Gute.",
      "ar": "بتمنالك كل خير."
     }
    ],
    "questions": [
     {
      "id": "b1-14-q1",
      "type": "write",
      "prompt": "حوّل لاسم: أريد شيئًا جديدًا.",
      "answer": "Ich möchte etwas Neues.",
      "accept": [],
      "why": "etwas + صفة محوّلة بحرف كبير ونهاية -es."
     },
     {
      "id": "b1-14-q2",
      "type": "write",
      "prompt": "اكتب: القراءة مهمة لتعلم اللغة. (استخدم das Lesen)",
      "answer": "Das Lesen ist wichtig für das Sprachenlernen.",
      "accept": [],
      "why": "المصدر اسم محايد."
     },
     {
      "id": "b1-14-q3",
      "type": "correct",
      "prompt": "صحّح: Ich habe nichts neues gehört.",
      "answer": "Ich habe nichts Neues gehört.",
      "accept": [],
      "why": "Neues اسم محوّل بحرف كبير."
     },
     {
      "id": "b1-14-q4",
      "type": "write",
      "prompt": "اكتب رسميًا: بعد وصوله اتصل بنا. (die Ankunft)",
      "answer": "Nach seiner Ankunft rief er uns an.",
      "accept": [],
      "why": "nach + Dativ مؤنث."
     },
     {
      "id": "b1-14-q5",
      "type": "order",
      "prompt": "رتّب: Beste / das / für / dich / nur / ich / wünsche",
      "answer": "Ich wünsche nur das Beste für dich.",
      "accept": [],
      "why": "das Beste اسم محوّل."
     },
     {
      "id": "b1-14-q6",
      "type": "write",
      "prompt": "اكتب: العمل ليلًا متعب. (das Arbeiten)",
      "answer": "Das Arbeiten in der Nacht ist anstrengend.",
      "accept": [],
      "why": "مصدر محوّل فاعل."
     }
    ]
   },
   {
    "id": "b1-15",
    "level": "B1",
    "order": 15,
    "source": "Nicos Weg B1 – Beschreibungen / Partizipien als Adjektive",
    "title": "اسم الفاعل والمفعول كصفات: Partizip I وII",
    "explanation": "Partizip I = مصدر + d ويدل على حدث بيحصل دلوقتي: das schlafende Kind = الطفل النايم. Partizip II كصفة يدل على نتيجة منتهية: das geöffnete Fenster = الشباك المفتوح. الاتنين بياخدوا نهايات الصفات عادي حسب الأداة والحالة.",
    "examples": [
     {
      "de": "Das weinende Kind sucht seine Mutter.",
      "ar": "الطفل اللي بيعيط بيدور على أمه."
     },
     {
      "de": "Die gekochten Eier stehen auf dem Tisch.",
      "ar": "البيض المسلوق على الترابيزة."
     }
    ],
    "questions": [
     {
      "id": "b1-15-q1",
      "type": "write",
      "prompt": "اكتب: المرأة الضاحكة هي أختي.",
      "answer": "Die lachende Frau ist meine Schwester.",
      "accept": [],
      "why": "Partizip I من lachen: lachend + نهاية -e."
     },
     {
      "id": "b1-15-q2",
      "type": "write",
      "prompt": "اكتب: استلمنا السيارة المُصلَحة أمس.",
      "answer": "Wir haben das reparierte Auto gestern abgeholt.",
      "accept": [],
      "why": "Partizip II repariert + نهاية محايد -e بعد das."
     },
     {
      "id": "b1-15-q3",
      "type": "correct",
      "prompt": "صحّح: Der schlafend Mann ist müde.",
      "answer": "Der schlafende Mann ist müde.",
      "accept": [],
      "why": "الصفة قبل الاسم لازم نهاية."
     },
     {
      "id": "b1-15-q4",
      "type": "write",
      "prompt": "اكتب: الركاب المنتظرون يقفون عند الرصيف.",
      "answer": "Die wartenden Fahrgäste stehen am Gleis.",
      "accept": [],
      "why": "جمع بعد die النهاية -en."
     },
     {
      "id": "b1-15-q5",
      "type": "order",
      "prompt": "رتّب: geschlossene / die / Tür / ist / rot",
      "answer": "Die geschlossene Tür ist rot.",
      "accept": [],
      "why": "Partizip II قبل الاسم."
     },
     {
      "id": "b1-15-q6",
      "type": "write",
      "prompt": "اكتب: أحب الخبز المخبوز طازجًا. (frisch gebacken)",
      "answer": "Ich mag frisch gebackenes Brot.",
      "accept": [],
      "why": "من غير أداة محايد Akkusativ -es."
     }
    ]
   },
   {
    "id": "b1-16",
    "level": "B1",
    "order": 16,
    "source": "Nicos Weg B1 – Dienstleistungen / lassen",
    "title": "الفعل lassen: يخلي حد يعمل حاجة / يسيب",
    "explanation": "lassen + مصدر: Ich lasse das Auto reparieren = بخلي حد يصلح العربية (مش أنا). lassen + شخص Akkusativ + مصدر: Ich lasse ihn gehen = بسيبه يمشي. في Perfekt مع مصدر تاني بنستخدم lassen مش gelassen: Ich habe das Auto reparieren lassen. وsich lassen + مصدر = يمكن: Das lässt sich machen.",
    "examples": [
     {
      "de": "Ich lasse meine Haare schneiden.",
      "ar": "هقص شعري عند الحلاق."
     },
     {
      "de": "Lass mich bitte in Ruhe!",
      "ar": "سيبني في حالي لو سمحت!"
     }
    ],
    "questions": [
     {
      "id": "b1-16-q1",
      "type": "write",
      "prompt": "اكتب: سأجعل السيارة تُفحص غدًا. (prüfen lassen)",
      "answer": "Ich lasse das Auto morgen prüfen.",
      "accept": [],
      "why": "lassen + مصدر في الآخر."
     },
     {
      "id": "b1-16-q2",
      "type": "write",
      "prompt": "اكتب: دعته يتكلم حتى النهاية. (ماضٍ تام)",
      "answer": "Sie hat ihn bis zum Ende sprechen lassen.",
      "accept": [],
      "why": "Perfekt: hat ... sprechen lassen."
     },
     {
      "id": "b1-16-q3",
      "type": "correct",
      "prompt": "صحّح: Ich habe mein Fahrrad reparieren gelassen.",
      "answer": "Ich habe mein Fahrrad reparieren lassen.",
      "accept": [],
      "why": "مع مصدر تاني بنقول lassen مش gelassen."
     },
     {
      "id": "b1-16-q4",
      "type": "write",
      "prompt": "اكتب: هذا الباب لا يمكن فتحه. (sich lassen)",
      "answer": "Diese Tür lässt sich nicht öffnen.",
      "accept": [],
      "why": "sich lassen = يمكن."
     },
     {
      "id": "b1-16-q5",
      "type": "order",
      "prompt": "رتّب: lassen / wir / die / Wohnung / streichen",
      "answer": "Wir lassen die Wohnung streichen.",
      "accept": [],
      "why": "lassen مصرّف والمصدر أخير."
     },
     {
      "id": "b1-16-q6",
      "type": "write",
      "prompt": "اكتب: اترك الأطفال يلعبون في الحديقة.",
      "answer": "Lass die Kinder im Garten spielen.",
      "accept": [],
      "why": "أمر lassen + Akkusativ + مصدر."
     }
    ]
   },
   {
    "id": "b1-17",
    "level": "B1",
    "order": 17,
    "source": "Nicos Weg B1 – Beziehungen / Reflexive und reziproke Verben",
    "title": "الأفعال الانعكاسية والمتبادلة: sich وeinander",
    "explanation": "أفعال انعكاسية كتير لازم sich: sich freuen, sich erinnern an, sich interessieren für. الضمير غالبًا Akkusativ، لكن لو فيه مفعول Akkusativ تاني بيبقى Dativ: Ich wasche mir die Hände. للتبادل بنستخدم einander أو sich gegenseitig: Sie helfen einander / sich gegenseitig.",
    "examples": [
     {
      "de": "Wir treffen uns morgen um acht.",
      "ar": "هنتقابل بكرة الساعة تمانية."
     },
     {
      "de": "Die beiden helfen einander immer.",
      "ar": "الاتنين بيساعدوا بعض دايمًا."
     }
    ],
    "questions": [
     {
      "id": "b1-17-q1",
      "type": "write",
      "prompt": "اكتب: أتذكر عطلتنا كثيرًا. (sich erinnern an + Akkusativ)",
      "answer": "Ich erinnere mich oft an unseren Urlaub.",
      "accept": [],
      "why": "sich erinnern an."
     },
     {
      "id": "b1-17-q2",
      "type": "write",
      "prompt": "اكتب: أغسل يديّ قبل الأكل. (ضمير Dativ)",
      "answer": "Ich wasche mir vor dem Essen die Hände.",
      "accept": [],
      "why": "فيه مفعول die Hände فالضمير mir."
     },
     {
      "id": "b1-17-q3",
      "type": "correct",
      "prompt": "صحّح: Sie interessiert für Musik.",
      "answer": "Sie interessiert sich für Musik.",
      "accept": [],
      "why": "sich interessieren für لازم sich."
     },
     {
      "id": "b1-17-q4",
      "type": "write",
      "prompt": "اكتب: يكتب الصديقان لبعضهما رسائل كثيرة. (einander مع حرف جر)",
      "answer": "Die beiden Freunde schreiben oft Briefe aneinander.",
      "accept": [],
      "why": "aneinander = لبعض."
     },
     {
      "id": "b1-17-q5",
      "type": "order",
      "prompt": "رتّب: uns / wir / über / freuen / deinen / Besuch",
      "answer": "Wir freuen uns über deinen Besuch.",
      "accept": [],
      "why": "sich freuen über + Akkusativ."
     },
     {
      "id": "b1-17-q6",
      "type": "write",
      "prompt": "اكتب: اعتذرتُ عن التأخير. (sich entschuldigen für)",
      "answer": "Ich habe mich für die Verspätung entschuldigt.",
      "accept": [],
      "why": "sich entschuldigen für."
     }
    ]
   },
   {
    "id": "b1-18",
    "level": "B1",
    "order": 18,
    "source": "Nicos Weg B1 – Wetter und Alltag / es",
    "title": "استخدامات es: الطقس، الزمن، والفاعل الشكلي",
    "explanation": "es فاعل شكلي مع الطقس والوقت: Es regnet, Es ist spät. وes gibt + Akkusativ = يوجد. وes كبداية مؤقتة: Es kommen viele Leute، لكن لو بدأنا بظرف بتختفي: Heute kommen viele Leute. وكمان es ist wichtig/leicht + zu. متترجمش es دايمًا بـ«هو/هي».",
    "examples": [
     {
      "de": "Es gibt hier einen guten Bäcker.",
      "ar": "فيه هنا مخبز كويس."
     },
     {
      "de": "Es ist mir egal.",
      "ar": "مش فارقة معايا."
     }
    ],
    "questions": [
     {
      "id": "b1-18-q1",
      "type": "write",
      "prompt": "اكتب: يوجد مطعم جيد بالقرب من هنا.",
      "answer": "Es gibt hier in der Nähe ein gutes Restaurant.",
      "accept": [],
      "why": "es gibt + Akkusativ محايد."
     },
     {
      "id": "b1-18-q2",
      "type": "write",
      "prompt": "اكتب: من الصعب أن تجد شقة رخيصة.",
      "answer": "Es ist schwer, eine günstige Wohnung zu finden.",
      "accept": [],
      "why": "es ist schwer + zu."
     },
     {
      "id": "b1-18-q3",
      "type": "correct",
      "prompt": "صحّح: Heute es regnet stark.",
      "answer": "Heute regnet es stark.",
      "accept": [],
      "why": "الفعل تاني موضع وes بعده."
     },
     {
      "id": "b1-18-q4",
      "type": "write",
      "prompt": "اكتب: لا يهمني ذلك. (es ist mir egal)",
      "answer": "Es ist mir egal.",
      "accept": [],
      "why": "تعبير ثابت بـDativ."
     },
     {
      "id": "b1-18-q5",
      "type": "order",
      "prompt": "رتّب: viele / es / gestern / gab / Probleme",
      "answer": "Gestern gab es viele Probleme.",
      "accept": [],
      "why": "es gibt في الماضي gab es."
     },
     {
      "id": "b1-18-q6",
      "type": "write",
      "prompt": "اكتب: يتعلق الأمر بصحتك. (es geht um)",
      "answer": "Es geht um deine Gesundheit.",
      "accept": [],
      "why": "es geht um + Akkusativ."
     }
    ]
   },
   {
    "id": "b1-19",
    "level": "B1",
    "order": 19,
    "source": "Nicos Weg B1 – Themen und Fragen / da- und wo-Komposita",
    "title": "مركّبات da- وwo-: darauf, womit, davon",
    "explanation": "مع الأشياء والأفكار مش الأشخاص: darauf warten, womit...؟ da + حرف جر للخبر، وwo + حرف جر للسؤال. لو حرف الجر بيبدأ بحرف متحرك بنزود r: darauf, worauf, darüber. مع الأشخاص بنستخدم حرف جر + ضمير: auf ihn warten، مش darauf.",
    "examples": [
     {
      "de": "Worauf wartest du? – Ich warte auf den Bus.",
      "ar": "مستني إيه؟ – مستني الأتوبيس."
     },
     {
      "de": "Ich denke oft daran.",
      "ar": "بفكر في الموضوع ده كتير."
     }
    ],
    "questions": [
     {
      "id": "b1-19-q1",
      "type": "write",
      "prompt": "اكتب سؤالًا: بماذا تهتم؟ (sich interessieren für)",
      "answer": "Wofür interessierst du dich?",
      "accept": [],
      "why": "wo + für = wofür."
     },
     {
      "id": "b1-19-q2",
      "type": "write",
      "prompt": "اكتب: أتطلع إلى العطلة. (sich freuen auf + شيء)",
      "answer": "Ich freue mich auf den Urlaub.",
      "accept": [],
      "why": "مع اسم صريح بنستخدم حرف الجر والاسم، أو darauf لو مذكور قبل كده."
     },
     {
      "id": "b1-19-q3",
      "type": "correct",
      "prompt": "صحّح: Ich warte seit einer Stunde darauf. (المقصود شخص: هو)",
      "answer": "Ich warte seit einer Stunde auf ihn.",
      "accept": [],
      "why": "الشخص مبيتقالش عليه darauf."
     },
     {
      "id": "b1-19-q4",
      "type": "write",
      "prompt": "اكتب: عن ماذا تتحدثون؟ (sprechen über)",
      "answer": "Worüber sprecht ihr?",
      "accept": [],
      "why": "wo + r + über."
     },
     {
      "id": "b1-19-q5",
      "type": "order",
      "prompt": "رتّب: davon / ich / nichts / weiß",
      "answer": "Ich weiß nichts davon.",
      "accept": [],
      "why": "davon = عن ذلك."
     },
     {
      "id": "b1-19-q6",
      "type": "write",
      "prompt": "اكتب: أنا مقتنع بذلك. (davon überzeugt sein)",
      "answer": "Ich bin davon überzeugt.",
      "accept": [],
      "why": "davon + überzeugt."
     }
    ]
   },
   {
    "id": "b1-20",
    "level": "B1",
    "order": 20,
    "source": "Nicos Weg B1 – Argumentieren / Konnektoren",
    "title": "روابط الجمل: deshalb, trotzdem, außerdem, jedoch, also",
    "explanation": "deshalb/deswegen/darum = عشان كده (نتيجة)، trotzdem = رغم كده، außerdem = بالإضافة لكده، jedoch = لكن/غير أن، also = إذن/يعني. كلها ظروف بتيجي في أول الجملة والفعل بعدها مباشرة (الفاعل بعد الفعل) أو بعد الفاعل. دي مش روابط فرعية، فالفعل مبيروحش الآخر.",
    "examples": [
     {
      "de": "Es regnet, deshalb bleibe ich zu Hause.",
      "ar": "بتمطر، عشان كده قاعد في البيت."
     },
     {
      "de": "Er ist müde, trotzdem arbeitet er weiter.",
      "ar": "هو تعبان، ورغم كده مكمل شغل."
     }
    ],
    "questions": [
     {
      "id": "b1-20-q1",
      "type": "write",
      "prompt": "ادمج بـdeshalb: Ich bin krank. Ich bleibe im Bett.",
      "answer": "Ich bin krank, deshalb bleibe ich im Bett.",
      "accept": [],
      "why": "deshalb في الأول والفعل بعدها."
     },
     {
      "id": "b1-20-q2",
      "type": "write",
      "prompt": "ادمج بـtrotzdem: Das Wetter war schlecht. Wir gingen spazieren.",
      "answer": "Das Wetter war schlecht, trotzdem gingen wir spazieren.",
      "accept": [],
      "why": "trotzdem + فعل + فاعل."
     },
     {
      "id": "b1-20-q3",
      "type": "correct",
      "prompt": "صحّح: Ich habe Hunger, deshalb ich esse etwas.",
      "answer": "Ich habe Hunger, deshalb esse ich etwas.",
      "accept": [],
      "why": "بعد deshalb الفعل قبل الفاعل."
     },
     {
      "id": "b1-20-q4",
      "type": "write",
      "prompt": "اكتب: الألمانية صعبة، ومع ذلك أحبها. (trotzdem)",
      "answer": "Deutsch ist schwer, trotzdem mag ich es.",
      "accept": [],
      "why": "trotzdem للنتيجة عكس المتوقع."
     },
     {
      "id": "b1-20-q5",
      "type": "order",
      "prompt": "رتّب: außerdem / er / gut / spricht / Englisch",
      "answer": "Außerdem spricht er gut Englisch.",
      "accept": [],
      "why": "außerdem أول الجملة والفعل تاني."
     },
     {
      "id": "b1-20-q6",
      "type": "write",
      "prompt": "اكتب: لم يكن لديه وقت، لذلك لم يتصل. (deswegen)",
      "answer": "Er hatte keine Zeit, deswegen hat er nicht angerufen.",
      "accept": [],
      "why": "deswegen + فعل مساعد تاني موضع."
     }
    ]
   },
   {
    "id": "b1-21",
    "level": "B1",
    "order": 21,
    "source": "Nicos Weg B1 – Vergleiche / je ... desto",
    "title": "المقارنة المتناسبة: je ... desto / umso",
    "explanation": "je + صفة مقارنة + جملة فرعية (فعل أخير)، desto/umso + صفة مقارنة + جملة رئيسية (فعل تاني موضع): Je mehr ich übe, desto besser spreche ich. الصفة المقارنة بتيجي مباشرة بعد je وdesto. دي تركيبة B1 كلاسيكية في الامتحان.",
    "examples": [
     {
      "de": "Je früher wir losfahren, desto früher kommen wir an.",
      "ar": "كل ما نتحرك بدري، نوصل بدري."
     },
     {
      "de": "Je mehr Wasser du trinkst, desto besser fühlst du dich.",
      "ar": "كل ما تشرب مية أكتر، تحس أحسن."
     }
    ],
    "questions": [
     {
      "id": "b1-21-q1",
      "type": "write",
      "prompt": "اكتب: كلما ذاكرت أكثر، تعلمت أسرع.",
      "answer": "Je mehr ich lerne, desto schneller lerne ich.",
      "accept": [],
      "why": "je mehr + فرعية، desto schneller + رئيسية."
     },
     {
      "id": "b1-21-q2",
      "type": "write",
      "prompt": "اكتب: كلما كان الطقس أبرد، شربت شايًا أكثر.",
      "answer": "Je kälter das Wetter ist, desto mehr Tee trinke ich.",
      "accept": [],
      "why": "desto mehr Tee + فعل."
     },
     {
      "id": "b1-21-q3",
      "type": "correct",
      "prompt": "صحّح: Je mehr ich übe, desto ich spreche besser.",
      "answer": "Je mehr ich übe, desto besser spreche ich.",
      "accept": [],
      "why": "بعد desto الصفة ثم الفعل."
     },
     {
      "id": "b1-21-q4",
      "type": "write",
      "prompt": "اكتب: كلما كبرت المدينة، كانت الشقق أغلى.",
      "answer": "Je größer die Stadt ist, desto teurer sind die Wohnungen.",
      "accept": [],
      "why": "مقارنة größer/teurer."
     },
     {
      "id": "b1-21-q5",
      "type": "order",
      "prompt": "رتّب: desto / je / länger / müder / ich / arbeite / werde / ich",
      "answer": "Je länger ich arbeite, desto müder werde ich.",
      "accept": [],
      "why": "je länger... desto müder werde ich."
     },
     {
      "id": "b1-21-q6",
      "type": "write",
      "prompt": "اكتب: كلما قرأت أكثر، فهمت كلمات أكثر.",
      "answer": "Je mehr ich lese, desto mehr Wörter verstehe ich.",
      "accept": [],
      "why": "desto mehr Wörter verstehe ich."
     }
    ]
   },
   {
    "id": "b1-22",
    "level": "B1",
    "order": 22,
    "source": "Nicos Weg B1 – Argumentieren / Zweiteilige Konnektoren",
    "title": "الروابط المزدوجة: sowohl...als auch, entweder...oder, weder...noch, nicht nur...sondern auch, zwar...aber",
    "explanation": "sowohl...als auch = سواء...أو/الاتنين، entweder...oder = إما...أو، weder...noch = لا...ولا، nicht nur...sondern auch = مش بس...لكن كمان، zwar...aber = صحيح...لكن. راقب مكان الفعل: مع entweder في أول الجملة الفعل تاني موضع، ومع zwar...aber الجملة التانية عادية بـaber.",
    "examples": [
     {
      "de": "Er spricht sowohl Deutsch als auch Englisch.",
      "ar": "بيتكلم ألماني وإنجليزي الاتنين."
     },
     {
      "de": "Das Zimmer ist zwar klein, aber hell.",
      "ar": "الأوضة صغيرة صحيح، لكن منوّرة."
     }
    ],
    "questions": [
     {
      "id": "b1-22-q1",
      "type": "write",
      "prompt": "اكتب: أشرب القهوة والشاي على حد سواء.",
      "answer": "Ich trinke sowohl Kaffee als auch Tee.",
      "accept": [],
      "why": "sowohl...als auch."
     },
     {
      "id": "b1-22-q2",
      "type": "write",
      "prompt": "اكتب: إما نسافر اليوم أو غدًا.",
      "answer": "Entweder fahren wir heute oder morgen.",
      "accept": [],
      "why": "entweder في الأول والفعل تاني."
     },
     {
      "id": "b1-22-q3",
      "type": "correct",
      "prompt": "صحّح: Er hat weder Zeit oder Geld.",
      "answer": "Er hat weder Zeit noch Geld.",
      "accept": [],
      "why": "weder بيكملها noch."
     },
     {
      "id": "b1-22-q4",
      "type": "write",
      "prompt": "اكتب: هي لا تعمل فقط، بل تدرس أيضًا.",
      "answer": "Sie arbeitet nicht nur, sondern studiert auch.",
      "accept": [],
      "why": "nicht nur...sondern auch."
     },
     {
      "id": "b1-22-q5",
      "type": "order",
      "prompt": "رتّب: aber / zwar / teuer / die / Wohnung / ist / schön",
      "answer": "Die Wohnung ist zwar teuer, aber schön.",
      "accept": [],
      "why": "zwar...aber."
     },
     {
      "id": "b1-22-q6",
      "type": "write",
      "prompt": "اكتب: لا أحب البرد ولا المطر.",
      "answer": "Ich mag weder die Kälte noch den Regen.",
      "accept": [],
      "why": "weder...noch مع Akkusativ."
     }
    ]
   },
   {
    "id": "b1-23",
    "level": "B1",
    "order": 23,
    "source": "Nicos Weg B1 – Bedingungen und Folgen / falls, indem, sodass",
    "title": "falls وindem وsodass/damit: الشرط والوسيلة والنتيجة",
    "explanation": "falls = لو/في حال (شرط محتمل، زي wenn لكن أرسم)، indem = عن طريق إنك تعمل كذا (وسيلة)، sodass = بحيث إن (نتيجة حقيقية). متخلطش sodass بـdamit: damit هدف مقصود، وsodass نتيجة حصلت فعلًا. التلاتة جمل فرعية والفعل أخير.",
    "examples": [
     {
      "de": "Falls es regnet, bleiben wir zu Hause.",
      "ar": "لو مطرت هنقعد في البيت."
     },
     {
      "de": "Er spart Geld, indem er zu Hause kocht.",
      "ar": "بيوفر فلوس عن طريق إنه يطبخ في البيت."
     }
    ],
    "questions": [
     {
      "id": "b1-23-q1",
      "type": "write",
      "prompt": "اكتب: لو تأخرت، اتصل بي.",
      "answer": "Falls du dich verspätest, ruf mich an.",
      "accept": [],
      "why": "falls + فرعية، والأمر في الرئيسية."
     },
     {
      "id": "b1-23-q2",
      "type": "write",
      "prompt": "اكتب: تعلمت الألمانية عن طريق مشاهدة الأفلام. (indem)",
      "answer": "Ich habe Deutsch gelernt, indem ich Filme gesehen habe.",
      "accept": [],
      "why": "indem للوسيلة."
     },
     {
      "id": "b1-23-q3",
      "type": "correct",
      "prompt": "صحّح باستخدام sodass للنتيجة الحقيقية: Er sprach langsam, damit alle ihn verstanden haben.",
      "answer": "Er sprach langsam, sodass alle ihn verstanden haben.",
      "accept": [],
      "why": "النتيجة الحقيقية sodass."
     },
     {
      "id": "b1-23-q4",
      "type": "write",
      "prompt": "اكتب: كان تعبًا جدًا بحيث نام فورًا.",
      "answer": "Er war so müde, dass er sofort eingeschlafen ist.",
      "accept": [],
      "why": "so...dass للنتيجة."
     },
     {
      "id": "b1-23-q5",
      "type": "order",
      "prompt": "رتّب: indem / du / übst / jeden / Tag / wirst / besser",
      "answer": "Du wirst besser, indem du jeden Tag übst.",
      "accept": [],
      "why": "indem + فعل أخير."
     },
     {
      "id": "b1-23-q6",
      "type": "write",
      "prompt": "اكتب: في حال مرضت، اذهب إلى الطبيب.",
      "answer": "Falls du krank wirst, geh zum Arzt.",
      "accept": [],
      "why": "falls للاحتمال."
     }
    ]
   },
   {
    "id": "b1-24",
    "level": "B1",
    "order": 24,
    "source": "Nicos Weg B1 – Nachrichten / Indirekte Rede",
    "title": "الكلام المنقول مدخل: Konjunktiv I",
    "explanation": "في الأخبار والكتابة الرسمية بننقل كلام غيرنا بـKonjunktiv I: er sei, er habe, er komme. لو الصيغة شبه الحاضر العادي بنستخدم würde + مصدر: sie würden kommen. في الكلام اليومي الناس بتستخدم dass + حاضر عادي: Er sagt, dass er krank ist. في B1 المطلوب تفهم الصيغة وتعرف الأساسيات sei/habe/werde.",
    "examples": [
     {
      "de": "Der Minister sagte, die Lage sei ernst.",
      "ar": "الوزير قال إن الوضع خطير."
     },
     {
      "de": "Sie behauptet, sie habe keine Zeit.",
      "ar": "هي بتقول إن معندهاش وقت."
     }
    ],
    "questions": [
     {
      "id": "b1-24-q1",
      "type": "write",
      "prompt": "انقل رسميًا: Er sagt: „Ich bin krank.“",
      "answer": "Er sagt, er sei krank.",
      "accept": [],
      "why": "sein في Konjunktiv I: sei."
     },
     {
      "id": "b1-24-q2",
      "type": "write",
      "prompt": "انقل رسميًا: Sie sagt: „Ich habe das Geld.“",
      "answer": "Sie sagt, sie habe das Geld.",
      "accept": [],
      "why": "haben: habe."
     },
     {
      "id": "b1-24-q3",
      "type": "correct",
      "prompt": "حوّل النقل لصيغة Konjunktiv I: Er sagt, er ist müde und er hat Hunger.",
      "answer": "Er sagt, er sei müde und er habe Hunger.",
      "accept": [],
      "why": "sei وhabe."
     },
     {
      "id": "b1-24-q4",
      "type": "write",
      "prompt": "انقل: الصحيفة كتبت أن الأسعار سترتفع. (werden → würden/werde)",
      "answer": "Die Zeitung schrieb, die Preise würden steigen.",
      "accept": [],
      "why": "جمع würden + مصدر أوضح من werden."
     },
     {
      "id": "b1-24-q5",
      "type": "order",
      "prompt": "رتّب: sei / er / sagt / der / Zeuge / sicher",
      "answer": "Der Zeuge sagt, er sei sicher.",
      "accept": [],
      "why": "النقل من غير dass والفعل تاني."
     },
     {
      "id": "b1-24-q6",
      "type": "write",
      "prompt": "انقل يوميًا بـdass: Er sagt: „Ich komme morgen.“",
      "answer": "Er sagt, dass er morgen kommt.",
      "accept": [],
      "why": "dass + حاضر عادي في الكلام اليومي."
     }
    ]
   },
   {
    "id": "b1-25",
    "level": "B1",
    "order": 25,
    "source": "Nicos Weg B1 – Zukunft / Futur und Vermutungen",
    "title": "المستقبل والافتراضات: werden + wohl / vermutlich",
    "explanation": "Futur I: werden + مصدر، لكن الألمان بيستخدموا الحاضر + ظرف زمن للمستقبل أكتر: Morgen fahre ich... werden + wohl/vermutlich/wahrscheinlich بيدي افتراض عن الحاضر أو المستقبل: Er wird wohl krank sein = غالبًا هو تعبان. Futur II للافتراض عن حاجة خلصت: Er wird es vergessen haben.",
    "examples": [
     {
      "de": "Es wird morgen wahrscheinlich regnen.",
      "ar": "غالبًا هتمطر بكرة."
     },
     {
      "de": "Sie wird wohl noch im Büro sein.",
      "ar": "غالبًا هي لسه في المكتب."
     }
    ],
    "questions": [
     {
      "id": "b1-25-q1",
      "type": "write",
      "prompt": "اكتب افتراضًا: غالبًا هو في الطريق الآن. (wohl)",
      "answer": "Er wird wohl schon unterwegs sein.",
      "accept": [],
      "why": "werden + wohl + sein."
     },
     {
      "id": "b1-25-q2",
      "type": "write",
      "prompt": "اكتب بالمستقبل: سأسافر العام القادم إلى ألمانيا.",
      "answer": "Ich werde nächstes Jahr nach Deutschland reisen.",
      "accept": [],
      "why": "werde + مصدر أخير."
     },
     {
      "id": "b1-25-q3",
      "type": "correct",
      "prompt": "صحّح: Morgen ich werde dich anrufen.",
      "answer": "Morgen werde ich dich anrufen.",
      "accept": [],
      "why": "الفعل تاني موضع بعد Morgen."
     },
     {
      "id": "b1-25-q4",
      "type": "write",
      "prompt": "اكتب افتراضًا عن الماضي: غالبًا نسي الموعد. (Futur II)",
      "answer": "Er wird den Termin vergessen haben.",
      "accept": [],
      "why": "wird + vergessen + haben."
     },
     {
      "id": "b1-25-q5",
      "type": "order",
      "prompt": "رتّب: wohl / sie / wird / kommen / später",
      "answer": "Sie wird wohl später kommen.",
      "accept": [],
      "why": "wohl بعد werden."
     },
     {
      "id": "b1-25-q6",
      "type": "write",
      "prompt": "اكتب: ربما ستنجح في الامتحان. (vermutlich)",
      "answer": "Du wirst die Prüfung vermutlich bestehen.",
      "accept": [],
      "why": "vermutlich للاحتمال القوي."
     }
    ]
   },
   {
    "id": "b1-26",
    "level": "B1",
    "order": 26,
    "source": "Nicos Weg B1 – Arbeit / Verben, Nomen und Adjektive mit Präpositionen",
    "title": "أفعال وأسماء وصفات بحروف جر ثابتة",
    "explanation": "حرف الجر جزء من الفعل ولازم يتحفظ معاه وبحالته: warten auf + Akkusativ, träumen von + Dativ, sich freuen über (حصل) / auf (جاي). أسماء وصفات كمان: Interesse an, stolz auf, zufrieden mit. لو الجملة اللي بعدها فعل، بنستخدم da-مركّب + dass: Ich freue mich darauf, dass...",
    "examples": [
     {
      "de": "Ich warte seit einer Stunde auf den Bus.",
      "ar": "مستني الأتوبيس من ساعة."
     },
     {
      "de": "Sie ist stolz auf ihre Kinder.",
      "ar": "هي فخورة بأولادها."
     }
    ],
    "questions": [
     {
      "id": "b1-26-q1",
      "type": "write",
      "prompt": "اكتب: أحلم بحياة هادئة. (träumen von)",
      "answer": "Ich träume von einem ruhigen Leben.",
      "accept": [],
      "why": "von + Dativ."
     },
     {
      "id": "b1-26-q2",
      "type": "write",
      "prompt": "اكتب: أنا راضٍ عن عملي. (zufrieden mit)",
      "answer": "Ich bin mit meiner Arbeit zufrieden.",
      "accept": [],
      "why": "zufrieden mit + Dativ."
     },
     {
      "id": "b1-26-q3",
      "type": "correct",
      "prompt": "صحّح: Ich interessiere mich an Musik.",
      "answer": "Ich interessiere mich für Musik.",
      "accept": [],
      "why": "sich interessieren für."
     },
     {
      "id": "b1-26-q4",
      "type": "write",
      "prompt": "اكتب: أتطلع إلى أن أراك. (sich freuen auf + dass)",
      "answer": "Ich freue mich darauf, dich zu sehen.",
      "accept": [
       "Ich freue mich darauf, dass ich dich sehe."
      ],
      "why": "darauf + zu-مصدر لأن الفاعل واحد."
     },
     {
      "id": "b1-26-q5",
      "type": "order",
      "prompt": "رتّب: an / er / denkt / oft / seine / Familie",
      "answer": "Er denkt oft an seine Familie.",
      "accept": [],
      "why": "denken an + Akkusativ."
     },
     {
      "id": "b1-26-q6",
      "type": "write",
      "prompt": "اكتب: لديه خوف من الكلاب. (Angst vor + Dativ)",
      "answer": "Er hat Angst vor Hunden.",
      "accept": [],
      "why": "Angst vor + Dativ جمع."
     }
    ]
   },
   {
    "id": "b1-27",
    "level": "B1",
    "order": 27,
    "source": "Nicos Weg B1 – Fragen / Indirekte Fragen",
    "title": "الأسئلة غير المباشرة: ob وأدوات الاستفهام",
    "explanation": "السؤال غير المباشر جملة فرعية والفعل أخير: Ich weiß nicht, wo er wohnt. سؤال نعم/لا بيتحول لـob: Ob er kommt, weiß ich nicht. متستخدمش ترتيب السؤال المباشر جوه الجملة الفرعية، ومتحطش علامة استفهام لو الجملة كلها خبرية.",
    "examples": [
     {
      "de": "Weißt du, wann der Zug abfährt?",
      "ar": "تعرف القطر بيتحرك إمتى؟"
     },
     {
      "de": "Ich frage mich, ob sie Zeit hat.",
      "ar": "بتساءل إذا كان عندها وقت."
     }
    ],
    "questions": [
     {
      "id": "b1-27-q1",
      "type": "write",
      "prompt": "حوّل لغير مباشر: Wo wohnt er? Ich weiß nicht, ...",
      "answer": "Ich weiß nicht, wo er wohnt.",
      "accept": [],
      "why": "الفعل wohnt أخير."
     },
     {
      "id": "b1-27-q2",
      "type": "write",
      "prompt": "حوّل: Kommt sie morgen? Ich weiß nicht, ...",
      "answer": "Ich weiß nicht, ob sie morgen kommt.",
      "accept": [],
      "why": "سؤال نعم/لا → ob."
     },
     {
      "id": "b1-27-q3",
      "type": "correct",
      "prompt": "صحّح: Kannst du mir sagen, wo ist der Bahnhof?",
      "answer": "Kannst du mir sagen, wo der Bahnhof ist?",
      "accept": [],
      "why": "في الفرعية الفعل أخير."
     },
     {
      "id": "b1-27-q4",
      "type": "write",
      "prompt": "اكتب: لا أعرف لماذا تأخر.",
      "answer": "Ich weiß nicht, warum er sich verspätet hat.",
      "accept": [],
      "why": "warum + فرعية."
     },
     {
      "id": "b1-27-q5",
      "type": "order",
      "prompt": "رتّب: ob / ich / frage / mich / er / mich / versteht",
      "answer": "Ich frage mich, ob er mich versteht.",
      "accept": [],
      "why": "ob + فعل أخير."
     },
     {
      "id": "b1-27-q6",
      "type": "write",
      "prompt": "اكتب: هل تعرف كم يكلف ذلك؟ (غير مباشر)",
      "answer": "Weißt du, wie viel das kostet?",
      "accept": [],
      "why": "wie viel + فعل أخير."
     }
    ]
   },
   {
    "id": "b1-28",
    "level": "B1",
    "order": 28,
    "source": "Nicos Weg B1 – Personen / n-Deklination und Genitiv",
    "title": "تصريف n-Deklination وGenitiv الأسماء",
    "explanation": "أسماء مذكرة معينة بتاخد -n/-en في كل الحالات ما عدا Nominativ مفرد: der Student, den Studenten, dem Studenten, des Studenten. منها der Mensch, der Kollege, der Nachbar, der Herr (des Herrn). دي غلطة B1 مشهورة لأن الاسم نفسه بيتغير مش الأداة بس.",
    "examples": [
     {
      "de": "Ich spreche mit dem neuen Kollegen.",
      "ar": "بتكلم مع الزميل الجديد."
     },
     {
      "de": "Die Adresse des Studenten ist falsch.",
      "ar": "عنوان الطالب غلط."
     }
    ],
    "questions": [
     {
      "id": "b1-28-q1",
      "type": "write",
      "prompt": "اكتب: أعرف جارنا الجديد. (der Nachbar)",
      "answer": "Ich kenne unseren neuen Nachbarn.",
      "accept": [],
      "why": "Akkusativ: Nachbarn."
     },
     {
      "id": "b1-28-q2",
      "type": "write",
      "prompt": "اكتب: أتحدث مع السيد مولر. (Herr Müller)",
      "answer": "Ich spreche mit Herrn Müller.",
      "accept": [],
      "why": "mit Herrn Müller."
     },
     {
      "id": "b1-28-q3",
      "type": "correct",
      "prompt": "صحّح: Ich sehe der Student im Park.",
      "answer": "Ich sehe den Studenten im Park.",
      "accept": [],
      "why": "Akkusativ den Studenten."
     },
     {
      "id": "b1-28-q4",
      "type": "write",
      "prompt": "اكتب: سيارة الزميل حمراء. (Genitiv)",
      "answer": "Das Auto des Kollegen ist rot.",
      "accept": [],
      "why": "des Kollegen."
     },
     {
      "id": "b1-28-q5",
      "type": "order",
      "prompt": "رتّب: dem / ich / Menschen / helfe / alten",
      "answer": "Ich helfe dem alten Menschen.",
      "accept": [],
      "why": "Dativ dem Menschen."
     },
     {
      "id": "b1-28-q6",
      "type": "write",
      "prompt": "اكتب: نبحث عن زميل جديد. (der Kollege)",
      "answer": "Wir suchen einen neuen Kollegen.",
      "accept": [],
      "why": "einen neuen Kollegen."
     }
    ]
   },
   {
    "id": "b1-29",
    "level": "B1",
    "order": 29,
    "source": "Nicos Weg B1 – Wortbildung / Wortbildung und Verneinung",
    "title": "تكوين الكلمات والنفي المتقدم: un-, -los, -bar, -heit, -keit",
    "explanation": "un- بتنفي الصفة: unmöglich, unzufrieden. -los = من غير: arbeitslos, kostenlos. -bar = قابل لـ: essbar, trinkbar. -heit/-keit/-ung/-schaft بتعمل أسماء مؤنثة die: die Freiheit, die Möglichkeit, die Wohnung. فهم التكوين بيساعدك تخمن معنى كلمات جديدة في الامتحان.",
    "examples": [
     {
      "de": "Das Wasser ist nicht trinkbar.",
      "ar": "المية دي مش صالحة للشرب."
     },
     {
      "de": "Die Möglichkeit ist gut.",
      "ar": "الإمكانية دي كويسة."
     }
    ],
    "questions": [
     {
      "id": "b1-29-q1",
      "type": "write",
      "prompt": "اكتب: هذا مستحيل.",
      "answer": "Das ist unmöglich.",
      "accept": [],
      "why": "un- + möglich."
     },
     {
      "id": "b1-29-q2",
      "type": "write",
      "prompt": "اكتب: الدخول مجاني. (kostenlos)",
      "answer": "Der Eintritt ist kostenlos.",
      "accept": [],
      "why": "kosten + los."
     },
     {
      "id": "b1-29-q3",
      "type": "correct",
      "prompt": "صحّح أداة التعريف: Der Möglichkeit ist groß.",
      "answer": "Die Möglichkeit ist groß.",
      "accept": [],
      "why": "-keit مؤنثة die."
     },
     {
      "id": "b1-29-q4",
      "type": "write",
      "prompt": "اكتب: هو عاطل عن العمل منذ شهر.",
      "answer": "Er ist seit einem Monat arbeitslos.",
      "accept": [],
      "why": "arbeitslos."
     },
     {
      "id": "b1-29-q5",
      "type": "order",
      "prompt": "رتّب: unzufrieden / mit / sie / dem / ist / Ergebnis",
      "answer": "Sie ist mit dem Ergebnis unzufrieden.",
      "accept": [],
      "why": "unzufrieden mit + Dativ."
     },
     {
      "id": "b1-29-q6",
      "type": "write",
      "prompt": "اكتب: الحرية مهمة لكل إنسان.",
      "answer": "Die Freiheit ist für jeden Menschen wichtig.",
      "accept": [],
      "why": "die Freiheit."
     }
    ]
   }
  ],
  "B2": [
   {
    "id": "b2-01",
    "level": "B2",
    "order": 1,
    "source": "DW B2 follow-on – Nachrichten und indirekte Rede",
    "title": "Konjunktiv I: نقل كلام الغير",
    "explanation": "في الأخبار والنقل الرسمي بنستخدم Konjunktiv I عشان نبين إن الكلام منقول ومش رأينا. بنبنيه من مصدر الفعل: ich komme, du kommest, er komme, wir kommen, ihr kommet, sie kommen. فعل sein شاذ: sei, seist, sei, seien, seiet, seien. لو الشكل شبه المضارع العادي بنستبدله بـ Konjunktiv II عشان يبان إنه نقل. الماضي المنقول: sei/habe + Partizip II، والمستقبل: werde + مصدر.",
    "examples": [
     {
      "de": "Der Minister sagte, die Preise seien gestiegen.",
      "ar": "قال الوزير إن الأسعار ارتفعت."
     },
     {
      "de": "Sie erklärte, sie habe keine Zeit und werde morgen kommen.",
      "ar": "وضحت إن ما عندهاش وقت وإنها هتيجي بكرة."
     }
    ],
    "questions": [
     {
      "id": "b2-01-q1",
      "type": "write",
      "prompt": "انقل: Der Chef sagt: „Ich bin zufrieden.“",
      "answer": "Der Chef sagt, er sei zufrieden.",
      "accept": [
       "Der Chef sagt, dass er zufrieden sei."
      ],
      "why": "sein في Konjunktiv I للغائب sei."
     },
     {
      "id": "b2-01-q2",
      "type": "write",
      "prompt": "انقل في الماضي: Sie sagt: „Ich habe den Bericht gelesen.“",
      "answer": "Sie sagt, sie habe den Bericht gelesen.",
      "accept": [],
      "why": "النقل الماضي habe + Partizip II."
     },
     {
      "id": "b2-01-q3",
      "type": "write",
      "prompt": "انقل: Er sagt: „Wir kommen morgen.“ واستخدم بديل واضح لأن kommen شبه المضارع.",
      "answer": "Er sagt, sie kämen morgen.",
      "accept": [
       "Er sagt, dass sie morgen kämen."
      ],
      "why": "لما الشكل يلتبس بالمضارع نستخدم Konjunktiv II."
     },
     {
      "id": "b2-01-q4",
      "type": "correct",
      "prompt": "صحح: Die Zeitung schrieb, der Direktor ist zurückgetreten.",
      "answer": "Die Zeitung schrieb, der Direktor sei zurückgetreten.",
      "accept": [],
      "why": "النقل الصحفي يحتاج sei مع Partizip II."
     },
     {
      "id": "b2-01-q5",
      "type": "write",
      "prompt": "انقل سؤالًا: Er fragte, ob ... (du / Zeit haben) بصيغة النقل.",
      "answer": "Er fragte, ob ich Zeit habe.",
      "accept": [
       "Er fragte, ob du Zeit habest."
      ],
      "why": "في السؤال غير المباشر الفعل آخر الجملة وبصيغة Konjunktiv I."
     },
     {
      "id": "b2-01-q6",
      "type": "fill",
      "prompt": "أكمل: Man berichtet, die Firma ___ neue Mitarbeiter einstellen. (werden)",
      "answer": "werde",
      "accept": [],
      "why": "المستقبل المنقول werde + مصدر."
     }
    ]
   },
   {
    "id": "b2-02",
    "level": "B2",
    "order": 2,
    "source": "DW B2 follow-on – Hypothesen und Vergangenheit",
    "title": "Konjunktiv II في المبني للمجهول والماضي",
    "explanation": "الماضي غير الحقيقي: wäre/hätte + Partizip II حسب الفعل المساعد الأصلي. المبني للمجهول غير الحقيقي في الحاضر: würde + Partizip II + werden، وفي الماضي: wäre + Partizip II + worden. مع فعل مساعد modal في الماضي: hätte + مصدر الفعل الأساسي + مصدر الـmodal، زي hätte kommen können. كلمة worden مش geworden في مبني للمجهول.",
    "examples": [
     {
      "de": "Das Projekt wäre ohne Hilfe nicht beendet worden.",
      "ar": "المشروع ما كانش هيخلص من غير مساعدة."
     },
     {
      "de": "Er hätte früher Bescheid geben müssen.",
      "ar": "كان لازم يبلغ بدري عن كده."
     }
    ],
    "questions": [
     {
      "id": "b2-02-q1",
      "type": "write",
      "prompt": "اكتب: لو كان عندي وقت كنت ساعدتك. (Zeit haben / helfen)",
      "answer": "Wenn ich Zeit gehabt hätte, hätte ich dir geholfen.",
      "accept": [],
      "why": "شرط وجواب في ماضي غير حقيقي."
     },
     {
      "id": "b2-02-q2",
      "type": "write",
      "prompt": "حوّل لمبني للمجهول غير حقيقي ماضٍ: Man hätte den Fehler vermeiden können.",
      "answer": "Der Fehler hätte vermieden werden können.",
      "accept": [],
      "why": "hätte + Partizip II + werden + können."
     },
     {
      "id": "b2-02-q3",
      "type": "write",
      "prompt": "اكتب: كان المفروض التقرير يتبعت امبارح. (Bericht / gestern / schicken)",
      "answer": "Der Bericht hätte gestern geschickt werden müssen.",
      "accept": [],
      "why": "الـmodal في آخر التركيب بصيغة المصدر."
     },
     {
      "id": "b2-02-q4",
      "type": "correct",
      "prompt": "صحح: Das Haus wäre letztes Jahr gebaut geworden.",
      "answer": "Das Haus wäre letztes Jahr gebaut worden.",
      "accept": [],
      "why": "في الـPassiv بنقول worden لا geworden."
     },
     {
      "id": "b2-02-q5",
      "type": "write",
      "prompt": "اكتب ندمًا: ياريتني ما قلتش كده.",
      "answer": "Ich wünschte, ich hätte das nicht gesagt.",
      "accept": [
       "Wenn ich das doch nicht gesagt hätte!"
      ],
      "why": "التمني عن الماضي بـ hätte + Partizip II."
     },
     {
      "id": "b2-02-q6",
      "type": "fill",
      "prompt": "أكمل: Die Tür ___ geöffnet worden, wenn der Schlüssel da gewesen wäre.",
      "answer": "wäre",
      "accept": [],
      "why": "مبني للمجهول غير حقيقي ماضٍ يبدأ بـ wäre."
     }
    ]
   },
   {
    "id": "b2-03",
    "level": "B2",
    "order": 3,
    "source": "DW B2 follow-on – Prozesse beschreiben",
    "title": "بدائل المبني للمجهول",
    "explanation": "بدائل الـPassiv: sich lassen + مصدر بمعنى يمكن، sein + zu + مصدر بمعنى يجب/يمكن حسب السياق، صفة منتهية بـ -bar أو -lich، وbekommen-Passiv لما المستلم هو محور الجملة: Er bekam den Preis überreicht. كمان man + فعل نشط بيخفي الفاعل. اختار البديل حسب المعنى مش مجرد تغيير شكل.",
    "examples": [
     {
      "de": "Das Problem lässt sich leicht lösen.",
      "ar": "المشكلة ممكن تتحل بسهولة."
     },
     {
      "de": "Die Aufgabe ist bis Freitag zu erledigen.",
      "ar": "المهمة لازم تخلص لحد يوم الجمعة."
     }
    ],
    "questions": [
     {
      "id": "b2-03-q1",
      "type": "write",
      "prompt": "أعد الصياغة بـ sich lassen: Man kann den Text leicht verstehen.",
      "answer": "Der Text lässt sich leicht verstehen.",
      "accept": [],
      "why": "sich lassen تعبر عن الإمكان."
     },
     {
      "id": "b2-03-q2",
      "type": "write",
      "prompt": "أعد الصياغة بـ sein zu: Man muss das Formular ausfüllen.",
      "answer": "Das Formular ist auszufüllen.",
      "accept": [],
      "why": "sein + zu + مصدر هنا بمعنى الوجوب."
     },
     {
      "id": "b2-03-q3",
      "type": "write",
      "prompt": "استخدم bekommen: Man überreichte ihr eine Urkunde.",
      "answer": "Sie bekam eine Urkunde überreicht.",
      "accept": [],
      "why": "المستلمة بقت فاعل الجملة مع bekommen."
     },
     {
      "id": "b2-03-q4",
      "type": "correct",
      "prompt": "صحح: Das Wasser ist trinklich.",
      "answer": "Das Wasser ist trinkbar.",
      "accept": [],
      "why": "الصفة الصحيحة من trinken هي trinkbar."
     },
     {
      "id": "b2-03-q5",
      "type": "write",
      "prompt": "حوّل لبديل بـ -bar: Man kann die Kosten nicht vorhersehen.",
      "answer": "Die Kosten sind nicht vorhersehbar.",
      "accept": [],
      "why": "vorhersehbar صفة بمعنى يمكن توقعه."
     },
     {
      "id": "b2-03-q6",
      "type": "fill",
      "prompt": "أكمل: Der Fehler ___ sich nicht vermeiden.",
      "answer": "ließ",
      "accept": [
       "lässt"
      ],
      "why": "sich lassen في الماضي ließ sich."
     }
    ]
   },
   {
    "id": "b2-04",
    "level": "B2",
    "order": 4,
    "source": "DW B2 follow-on – formelles Schreiben",
    "title": "الأسلوب الاسمي Nominalstil",
    "explanation": "الكتابة الرسمية بتحول الأفعال والجمل الفرعية لأسماء: weil er krank war تبقى wegen seiner Krankheit، وnachdem er angekommen war تبقى nach seiner Ankunft. الاسم المشتق غالبًا مؤنث بـ -ung، والإضافة بعده في حالة Genitiv. الأسلوب الاسمي مختصر لكنه تقيل، فاستخدمه في التقارير والعقود مش الكلام اليومي.",
    "examples": [
     {
      "de": "Wegen der Sanierung der Brücke kommt es zu Staus.",
      "ar": "بسبب ترميم الكوبري بيحصل زحمة."
     },
     {
      "de": "Nach Abschluss der Prüfung erhalten Sie ein Zertifikat.",
      "ar": "بعد إنهاء الامتحان هتستلم شهادة."
     }
    ],
    "questions": [
     {
      "id": "b2-04-q1",
      "type": "write",
      "prompt": "حوّل لأسلوب اسمي: Weil die Nachfrage steigt, erhöhen wir die Produktion.",
      "answer": "Wegen der steigenden Nachfrage erhöhen wir die Produktion.",
      "accept": [
       "Aufgrund der steigenden Nachfrage erhöhen wir die Produktion."
      ],
      "why": "wegen + Genitiv."
     },
     {
      "id": "b2-04-q2",
      "type": "write",
      "prompt": "حوّل: Nachdem er die Ausbildung abgeschlossen hatte, fand er eine Stelle.",
      "answer": "Nach Abschluss der Ausbildung fand er eine Stelle.",
      "accept": [
       "Nach dem Abschluss seiner Ausbildung fand er eine Stelle."
      ],
      "why": "nach + اسم بدل جملة nachdem."
     },
     {
      "id": "b2-04-q3",
      "type": "write",
      "prompt": "حوّل: Man prüft die Qualität der Ware.",
      "answer": "Die Prüfung der Qualität der Ware erfolgt regelmäßig.",
      "accept": [
       "Die Qualitätsprüfung der Ware erfolgt regelmäßig."
      ],
      "why": "prüfen بقت Prüfung وفاعل الجملة اسم."
     },
     {
      "id": "b2-04-q4",
      "type": "correct",
      "prompt": "صحح: Trotz des schlechtes Wetters fand das Fest statt.",
      "answer": "Trotz des schlechten Wetters fand das Fest statt.",
      "accept": [],
      "why": "trotz + Genitiv والصفة schlechten."
     },
     {
      "id": "b2-04-q5",
      "type": "write",
      "prompt": "حوّل: Er bat darum, dass man ihm hilft.",
      "answer": "Er bat um Hilfe.",
      "accept": [],
      "why": "الفعل الاسمي um Hilfe bitten يختصر الجملة."
     },
     {
      "id": "b2-04-q6",
      "type": "fill",
      "prompt": "أكمل: Vor ___ des Vertrags lesen Sie bitte alle Bedingungen. (unterschreiben)",
      "answer": "der Unterzeichnung",
      "accept": [
       "Unterzeichnung"
      ],
      "why": "vor + Dativ والاسم Unterzeichnung مؤنث."
     }
    ]
   },
   {
    "id": "b2-05",
    "level": "B2",
    "order": 5,
    "source": "DW B2 follow-on – Beschreibungen verdichten",
    "title": "صفات المشاركة الممتدة",
    "explanation": "بدل جملة الوصل ممكن نحط Partizip I أو II قبل الاسم ومعاه مكملاته: der gestern eingetroffene Brief. Partizip I معناه نشط وجارٍ، وPartizip II غالبًا مكتمل أو مبني للمجهول. الصفة بتتصرف حسب أداة الاسم وحالته، وكل المكملات تيجي قبل الـPartizip مباشرة.",
    "examples": [
     {
      "de": "Die seit Jahren in Berlin lebende Künstlerin stellt ihre Werke aus.",
      "ar": "الفنانة اللي عايشة في برلين من سنين بتعرض أعمالها."
     },
     {
      "de": "Der von der Firma entwickelte Plan wurde abgelehnt.",
      "ar": "الخطة اللي طورتها الشركة اترفضت."
     }
    ],
    "questions": [
     {
      "id": "b2-05-q1",
      "type": "write",
      "prompt": "اختصر: Das Kind, das im Garten spielt, lacht.",
      "answer": "Das im Garten spielende Kind lacht.",
      "accept": [],
      "why": "Partizip I من spielen مع مكمل المكان."
     },
     {
      "id": "b2-05-q2",
      "type": "write",
      "prompt": "اختصر: Der Brief, der gestern geschrieben wurde, liegt auf dem Tisch.",
      "answer": "Der gestern geschriebene Brief liegt auf dem Tisch.",
      "accept": [],
      "why": "Partizip II قبل الاسم."
     },
     {
      "id": "b2-05-q3",
      "type": "write",
      "prompt": "اختصر في حالة نصب: Ich kenne den Mann, der seit 2020 hier arbeitet.",
      "answer": "Ich kenne den seit 2020 hier arbeitenden Mann.",
      "accept": [],
      "why": "صفة المذكر المنصوب تنتهي بـ -en."
     },
     {
      "id": "b2-05-q4",
      "type": "correct",
      "prompt": "صحح: Die in München geborener Autorin lebt jetzt in Berlin.",
      "answer": "Die in München geborene Autorin lebt jetzt in Berlin.",
      "accept": [],
      "why": "Autorin مؤنث مرفوع فالصفة geborene."
     },
     {
      "id": "b2-05-q5",
      "type": "write",
      "prompt": "اختصر: Die Ware, die von uns geprüft wurde, wird morgen geliefert.",
      "answer": "Die von uns geprüfte Ware wird morgen geliefert.",
      "accept": [],
      "why": "von uns مكمل قبل geprüfte."
     },
     {
      "id": "b2-05-q6",
      "type": "fill",
      "prompt": "أكمل: Ein ___ Problem muss sofort gelöst werden. (dringend sein → Partizip I من drängen بمعنى ملحّ: drängend)",
      "answer": "drängendes",
      "accept": [],
      "why": "نكرة محايد مرفوع تنتهي الصفة بـ -es."
     }
    ]
   },
   {
    "id": "b2-06",
    "level": "B2",
    "order": 6,
    "source": "DW B2 follow-on – Personen und Institutionen",
    "title": "إضافات الـGenitiv والبدل Apposition",
    "explanation": "إضافة Genitiv بتوضح الملكية أو الانتماء أو الفاعل/المفعول في الأسلوب الاسمي: die Entscheidung des Direktors. البدل Apposition اسم بيشرح اسم قبله وبياخد نفس حالته الإعرابية وغالبًا بين فواصل: Herr Yilmaz, der neue Leiter, ... لو البدل بعد حرف جر بيتبع حالة الاسم الأصلي.",
    "examples": [
     {
      "de": "Die Rede der Bundeskanzlerin, einer erfahrenen Politikerin, wurde gelobt.",
      "ar": "خطاب المستشارة، وهي سياسية ذات خبرة، اتمدح."
     },
     {
      "de": "Wir trafen Dr. Sommer, den Leiter der Abteilung.",
      "ar": "قابلنا دكتور زومر، مدير القسم."
     }
    ],
    "questions": [
     {
      "id": "b2-06-q1",
      "type": "write",
      "prompt": "اكتب: قرار المدير الجديد فاجأنا. باستخدام Genitiv.",
      "answer": "Die Entscheidung des neuen Direktors überraschte uns.",
      "accept": [],
      "why": "des neuen Direktors إضافة Genitiv."
     },
     {
      "id": "b2-06-q2",
      "type": "write",
      "prompt": "أضف بدلًا منصوبًا: Ich besuchte Frau Klein, ___ (eine alte Freundin meiner Mutter).",
      "answer": "Ich besuchte Frau Klein, eine alte Freundin meiner Mutter.",
      "accept": [],
      "why": "البدل يتبع حالة Frau Klein وهي النصب هنا بلا تغيير شكلي للمؤنث."
     },
     {
      "id": "b2-06-q3",
      "type": "write",
      "prompt": "اكتب: اتكلمنا مع السيد براون، مدير المشروع. (mit)",
      "answer": "Wir sprachen mit Herrn Braun, dem Leiter des Projekts.",
      "accept": [],
      "why": "بعد mit البدل في Dativ: dem Leiter."
     },
     {
      "id": "b2-06-q4",
      "type": "correct",
      "prompt": "صحح: Das ist das Auto meines Bruder.",
      "answer": "Das ist das Auto meines Bruders.",
      "accept": [],
      "why": "مذكر Genitiv يحتاج -s."
     },
     {
      "id": "b2-06-q5",
      "type": "write",
      "prompt": "حوّل إلى Genitiv: die Probleme von den Großstädten",
      "answer": "die Probleme der Großstädte",
      "accept": [],
      "why": "جمع Genitiv أداته der."
     },
     {
      "id": "b2-06-q6",
      "type": "fill",
      "prompt": "أكمل: Am Ende ___ Monats erhalten Sie die Rechnung. (der)",
      "answer": "des",
      "accept": [],
      "why": "نهاية الشهر إضافة Genitiv مذكر."
     }
    ]
   },
   {
    "id": "b2-07",
    "level": "B2",
    "order": 7,
    "source": "DW B2 follow-on – Gespräche und Nuancen",
    "title": "جسيمات الكلام Modalpartikeln",
    "explanation": "كلمات صغيرة زي ja وdoch وdenn وmal وhalt وeben وwohl وschon ما بتترجمش حرفيًا؛ هي بتلون موقف المتكلم. ja لمعلومة معروفة أو تأكيد، doch للاعتراض على نفي أو تذكير، denn في السؤال للاهتمام، mal لتخفيف الطلب، halt/eben للاستسلام للواقع، wohl للتخمين، وschon للطمأنة أو التوقع.",
    "examples": [
     {
      "de": "Komm doch mal vorbei, das wird schon klappen.",
      "ar": "عدي علينا بقى، الموضوع هيمشي إن شاء الله."
     },
     {
      "de": "Er ist wohl krank, er kommt ja sonst immer pünktlich.",
      "ar": "غالبًا هو عيان، لأنه في العادة بييجي في معاده."
     }
    ],
    "questions": [
     {
      "id": "b2-07-q1",
      "type": "write",
      "prompt": "خفف طلبًا بـ mal وdoch: Hilf mir.",
      "answer": "Hilf mir doch mal.",
      "accept": [
       "Hilf mir mal."
      ],
      "why": "doch mal بيخلي الأمر ودودًا."
     },
     {
      "id": "b2-07-q2",
      "type": "write",
      "prompt": "عبّر عن تخمين بـ wohl: Sie hat den Zug verpasst.",
      "answer": "Sie hat wohl den Zug verpasst.",
      "accept": [],
      "why": "wohl بعد الفعل المصرف للتخمين."
     },
     {
      "id": "b2-07-q3",
      "type": "write",
      "prompt": "اسأل باهتمام بـ denn: Was machst du hier?",
      "answer": "Was machst du denn hier?",
      "accept": [],
      "why": "denn في السؤال بيدي اهتمام أو استغراب."
     },
     {
      "id": "b2-07-q4",
      "type": "correct",
      "prompt": "اختر الأصح واكتبه: Das ist ja/doch (معلومة المفروض السامع عارفها) bekannt.",
      "answer": "Das ist ja bekannt.",
      "accept": [],
      "why": "ja لمعلومة مشتركة معروفة."
     },
     {
      "id": "b2-07-q5",
      "type": "write",
      "prompt": "عبّر عن استسلام بـ halt: Man kann nichts ändern.",
      "answer": "Man kann halt nichts ändern.",
      "accept": [
       "Da kann man halt nichts ändern."
      ],
      "why": "halt يعني ده الواقع ومفيش بديل."
     },
     {
      "id": "b2-07-q6",
      "type": "fill",
      "prompt": "أكمل بطمأنة: Keine Sorge, das wird ___ gut gehen.",
      "answer": "schon",
      "accept": [],
      "why": "schon هنا للطمأنة."
     }
    ]
   },
   {
    "id": "b2-08",
    "level": "B2",
    "order": 8,
    "source": "DW B2 follow-on – Vermutungen und Gerüchte",
    "title": "الأفعال المساعدة بمعنى ذاتي",
    "explanation": "الـModalverben ممكن تعبر عن تقييم المتكلم مش الالتزام: müssen يعني أكيد تقريبًا، dürfen بـ dürfte يعني غالبًا، mögen يعني يمكن، sollen يعني يُقال إن، وwollen يعني يدّعي إنه. التركيب مع الماضي: modal + Partizip II + haben/sein. انتبه: Er will krank gewesen sein معناها بيدعي إنه كان عيان.",
    "examples": [
     {
      "de": "Der Zug dürfte Verspätung haben.",
      "ar": "غالبًا القطر متأخر."
     },
     {
      "de": "Sie soll die Prüfung bestanden haben.",
      "ar": "بيتقال إنها نجحت في الامتحان."
     }
    ],
    "questions": [
     {
      "id": "b2-08-q1",
      "type": "write",
      "prompt": "عبّر عن يقين تقريبي: Er ist sicher zu Hause.",
      "answer": "Er muss zu Hause sein.",
      "accept": [],
      "why": "müssen الذاتية للاستنتاج القوي."
     },
     {
      "id": "b2-08-q2",
      "type": "write",
      "prompt": "عبّر عن إشاعة في الماضي: Man sagt, er hat das Geld gestohlen.",
      "answer": "Er soll das Geld gestohlen haben.",
      "accept": [],
      "why": "sollen + Partizip II + haben."
     },
     {
      "id": "b2-08-q3",
      "type": "write",
      "prompt": "عبّر عن ادعاء: Er behauptet, er kennt den Minister.",
      "answer": "Er will den Minister kennen.",
      "accept": [],
      "why": "wollen الذاتية للادعاء."
     },
     {
      "id": "b2-08-q4",
      "type": "correct",
      "prompt": "صحح المعنى والتركيب: Sie dürfte gestern angekommen ist.",
      "answer": "Sie dürfte gestern angekommen sein.",
      "accept": [],
      "why": "آخر التركيب مصدر sein لا ist."
     },
     {
      "id": "b2-08-q5",
      "type": "write",
      "prompt": "عبّر باحتمال ضعيف بـ mögen: Vielleicht hat er recht.",
      "answer": "Er mag recht haben.",
      "accept": [],
      "why": "mögen الذاتية للاحتمال."
     },
     {
      "id": "b2-08-q6",
      "type": "fill",
      "prompt": "أكمل: Das ___ stimmen, aber ich bin nicht sicher. (können بمعنى يمكن)",
      "answer": "kann",
      "accept": [
       "könnte"
      ],
      "why": "kann/könnte للتخمين."
     }
    ]
   },
   {
    "id": "b2-09",
    "level": "B2",
    "order": 9,
    "source": "DW B2 follow-on – Pläne und Prognosen",
    "title": "المستقبل التام Futur II",
    "explanation": "Futur II بيتكون من werden + Partizip II + haben/sein وبيعبر عن حاجة هتكون خلصت قبل وقت مستقبلي، أو عن تخمين في الماضي: Er wird schon angekommen sein. في الكلام اليومي غالبًا بنستخدم المضارع التام مع ظرف وقت بدلًا منه، لكنه مهم في الكتابة والتوقعات.",
    "examples": [
     {
      "de": "Bis morgen werde ich den Bericht fertiggestellt haben.",
      "ar": "لحد بكرة هكون خلصت التقرير."
     },
     {
      "de": "Sie wird den Brief wohl schon gelesen haben.",
      "ar": "غالبًا هتكون قرت الجواب خلاص."
     }
    ],
    "questions": [
     {
      "id": "b2-09-q1",
      "type": "write",
      "prompt": "اكتب: لحد الساعة ستة هكون وصلت البيت.",
      "answer": "Bis sechs Uhr werde ich zu Hause angekommen sein.",
      "accept": [
       "Bis sechs Uhr werde ich zu Hause sein."
      ],
      "why": "ankommen يأخذ sein في التام."
     },
     {
      "id": "b2-09-q2",
      "type": "write",
      "prompt": "حوّل لـFutur II: Bis Freitag schließen wir das Projekt ab.",
      "answer": "Bis Freitag werden wir das Projekt abgeschlossen haben.",
      "accept": [],
      "why": "werden + Partizip II + haben."
     },
     {
      "id": "b2-09-q3",
      "type": "write",
      "prompt": "عبّر عن تخمين ماضٍ: Wahrscheinlich hat er es vergessen.",
      "answer": "Er wird es wohl vergessen haben.",
      "accept": [],
      "why": "Futur II مع wohl للتخمين."
     },
     {
      "id": "b2-09-q4",
      "type": "correct",
      "prompt": "صحح: Morgen um diese Zeit wird er abgefahren haben.",
      "answer": "Morgen um diese Zeit wird er abgefahren sein.",
      "accept": [],
      "why": "abfahren فعل حركة يأخذ sein."
     },
     {
      "id": "b2-09-q5",
      "type": "write",
      "prompt": "اكتب: بعد سنة هتكون اتعلمت ألماني كويس. (du)",
      "answer": "In einem Jahr wirst du gut Deutsch gelernt haben.",
      "accept": [],
      "why": "wirst + Partizip II + haben."
     },
     {
      "id": "b2-09-q6",
      "type": "fill",
      "prompt": "أكمل: Bis dahin ___ sie die Ausbildung beendet haben.",
      "answer": "wird",
      "accept": [],
      "why": "werden مصرفة للغائبة wird."
     }
    ]
   },
   {
    "id": "b2-10",
    "level": "B2",
    "order": 10,
    "source": "DW B2 follow-on – Entscheidungen und Bedingungen",
    "title": "الجمل الشرطية المتقدمة",
    "explanation": "wenn للشرط العام، falls لاحتمال أقل يقينًا، sofern بشرط رسمي، وvorausgesetzt, dass بمعنى بشرط أن. ممكن نحذف wenn ونبدأ بالفعل: Hätte ich Zeit, würde ich helfen. الشرط الحقيقي بالمضارع، وغير الحقيقي بـ Konjunktiv II، وماضيه بـ wäre/hätte + Partizip II. جواب würde + مصدر غالبًا، لكن wäre/hätte/könnte أفضل من würde sein/haben/können.",
    "examples": [
     {
      "de": "Sollten Sie Fragen haben, wenden Sie sich an uns.",
      "ar": "لو عند حضرتك أسئلة، تواصل معانا."
     },
     {
      "de": "Vorausgesetzt, dass das Wetter mitspielt, findet das Fest draußen statt.",
      "ar": "بشرط الجو يساعد، الحفلة هتكون بره."
     }
    ],
    "questions": [
     {
      "id": "b2-10-q1",
      "type": "write",
      "prompt": "احذف wenn: Wenn ich mehr Geld hätte, würde ich reisen.",
      "answer": "Hätte ich mehr Geld, würde ich reisen.",
      "accept": [],
      "why": "حذف wenn يقدم الفعل المصرف."
     },
     {
      "id": "b2-10-q2",
      "type": "write",
      "prompt": "استخدم sofern: Wir liefern, wenn die Zahlung eingegangen ist. (رسمي)",
      "answer": "Wir liefern, sofern die Zahlung eingegangen ist.",
      "accept": [],
      "why": "sofern شرط رسمي والفعل آخر الجملة."
     },
     {
      "id": "b2-10-q3",
      "type": "write",
      "prompt": "اكتب شرطًا رسميًا مهذبًا يبدأ بـ Sollten: إذا احتجتم مساعدة...",
      "answer": "Sollten Sie Hilfe brauchen, rufen Sie uns bitte an.",
      "accept": [],
      "why": "Sollten Sie صيغة رسمية للشرط."
     },
     {
      "id": "b2-10-q4",
      "type": "correct",
      "prompt": "صحح: Wenn ich du wäre, würde ich das nicht tun würde.",
      "answer": "Wenn ich du wäre, würde ich das nicht tun.",
      "accept": [],
      "why": "würde مرة واحدة في الجواب."
     },
     {
      "id": "b2-10-q5",
      "type": "write",
      "prompt": "اكتب بشرط ماضٍ غير حقيقي: لو ذاكرت كنت نجحت.",
      "answer": "Wenn ich gelernt hätte, hätte ich die Prüfung bestanden.",
      "accept": [
       "Hätte ich gelernt, hätte ich die Prüfung bestanden."
      ],
      "why": "الشرط والجواب ماضٍ غير حقيقي."
     },
     {
      "id": "b2-10-q6",
      "type": "order",
      "prompt": "رتب: Sie / falls / kommen / nicht / können / , / rufen / an / bitte / Sie",
      "answer": "Falls Sie nicht kommen können, rufen Sie bitte an.",
      "accept": [],
      "why": "جملة falls فعلها الأخير، والرئيسية فعلها الثاني."
     }
    ]
   },
   {
    "id": "b2-11",
    "level": "B2",
    "order": 11,
    "source": "DW B2 follow-on – Amtssprache und Verträge",
    "title": "حروف جر رسمية مع Genitiv",
    "explanation": "حروف جر رسمية كتير بتطلب Genitiv: wegen, trotz, statt/anstatt, während, aufgrund, hinsichtlich, anlässlich, zwecks, infolge, zugunsten. في الكلام اليومي wegen وtrotz ممكن ييجوا مع Dativ أحيانًا، لكن في الكتابة الرسمية Genitiv هو المعيار. بعضها مركب: im Hinblick auf + Akkusativ، وin Bezug auf + Akkusativ.",
    "examples": [
     {
      "de": "Aufgrund der hohen Nachfrage ist der Kurs ausgebucht.",
      "ar": "بسبب الطلب العالي الكورس اكتمل."
     },
     {
      "de": "Hinsichtlich Ihrer Anfrage melden wir uns morgen.",
      "ar": "بخصوص طلب حضرتك هنتواصل بكرة."
     }
    ],
    "questions": [
     {
      "id": "b2-11-q1",
      "type": "write",
      "prompt": "اكتب رسميًا: بسبب المطر اتلغى الماتش. (infolge)",
      "answer": "Infolge des Regens wurde das Spiel abgesagt.",
      "accept": [],
      "why": "infolge + Genitiv."
     },
     {
      "id": "b2-11-q2",
      "type": "write",
      "prompt": "اكتب: بمناسبة مرور عشر سنين على الشركة... (anlässlich)",
      "answer": "Anlässlich des zehnjährigen Bestehens der Firma fand eine Feier statt.",
      "accept": [],
      "why": "anlässlich + Genitiv."
     },
     {
      "id": "b2-11-q3",
      "type": "write",
      "prompt": "اكتب: بدلًا من التقرير الطويل قدم ملخصًا. (statt)",
      "answer": "Statt des langen Berichts legte er eine Zusammenfassung vor.",
      "accept": [],
      "why": "statt + Genitiv."
     },
     {
      "id": "b2-11-q4",
      "type": "correct",
      "prompt": "صحح رسميًا: Wegen dem Unfall war die Straße gesperrt.",
      "answer": "Wegen des Unfalls war die Straße gesperrt.",
      "accept": [],
      "why": "رسميًا wegen + Genitiv."
     },
     {
      "id": "b2-11-q5",
      "type": "write",
      "prompt": "اكتب: لمصلحة الأطفال اتجمعت تبرعات. (zugunsten)",
      "answer": "Zugunsten der Kinder wurden Spenden gesammelt.",
      "accept": [],
      "why": "zugunsten + Genitiv جمع."
     },
     {
      "id": "b2-11-q6",
      "type": "fill",
      "prompt": "أكمل: In Bezug ___ Ihre Bewerbung laden wir Sie ein.",
      "answer": "auf",
      "accept": [],
      "why": "in Bezug auf + Akkusativ."
     }
    ]
   },
   {
    "id": "b2-12",
    "level": "B2",
    "order": 12,
    "source": "DW B2 follow-on – Argumentieren",
    "title": "روابط رسمية وحجاجية",
    "explanation": "روابط زي jedoch وdennoch وtrotzdem وfolglich وsomit وhingegen وallerdings هي ظروف، فالفعل بييجي بعدها مباشرة لو بدأت الجملة. أما obwohl وwährend وsodass فهي روابط فرعية والفعل آخر الجملة. einerseits ... andererseits لعرض وجهين، وzwar ... aber للتنازل ثم الاعتراض.",
    "examples": [
     {
      "de": "Die Kosten stiegen; dennoch blieb der Preis stabil.",
      "ar": "التكاليف زادت، ومع ذلك السعر فضل ثابت."
     },
     {
      "de": "Er arbeitete sorgfältig, sodass keine Fehler entstanden.",
      "ar": "اشتغل بعناية، وبالتالي ما حصلتش أخطاء."
     }
    ],
    "questions": [
     {
      "id": "b2-12-q1",
      "type": "write",
      "prompt": "اربط بـ dennoch في أول الجملة الثانية: Es regnete. Das Fest fand statt.",
      "answer": "Es regnete. Dennoch fand das Fest statt.",
      "accept": [],
      "why": "dennoch ظرف فالفعل بعدها مباشرة."
     },
     {
      "id": "b2-12-q2",
      "type": "write",
      "prompt": "اربط بـ folglich: Die Nachfrage sank. Die Preise fielen.",
      "answer": "Die Nachfrage sank; folglich fielen die Preise.",
      "accept": [],
      "why": "folglich للنتيجة والفعل ثانٍ."
     },
     {
      "id": "b2-12-q3",
      "type": "write",
      "prompt": "استخدم einerseits/andererseits عن السكن في المدينة.",
      "answer": "Einerseits ist das Leben in der Stadt praktisch, andererseits ist es teuer.",
      "accept": [],
      "why": "عرض وجهين متقابلين."
     },
     {
      "id": "b2-12-q4",
      "type": "correct",
      "prompt": "صحح: Jedoch er kam zu spät.",
      "answer": "Jedoch kam er zu spät.",
      "accept": [],
      "why": "بعد jedoch الفعل قبل الفاعل."
     },
     {
      "id": "b2-12-q5",
      "type": "write",
      "prompt": "استخدم zwar...aber: الخطة غالية لكن فعالة.",
      "answer": "Der Plan ist zwar teuer, aber wirksam.",
      "accept": [],
      "why": "zwar تنازل وaber اعتراض."
     },
     {
      "id": "b2-12-q6",
      "type": "fill",
      "prompt": "أكمل: Er ist erfahren, ___ fehlt ihm die nötige Qualifikation. (رغم ذلك)",
      "answer": "dennoch",
      "accept": [
       "trotzdem",
       "jedoch"
      ],
      "why": "رابط تنازلي ظرفي."
     }
    ]
   },
   {
    "id": "b2-13",
    "level": "B2",
    "order": 13,
    "source": "DW B2 follow-on – Relativsätze vertiefen",
    "title": "جمل وصل بـ was وwo",
    "explanation": "بنستخدم was بعد alles, etwas, nichts, das (بمعنى الشيء الذي) وبعد صفة عليا محايدة، وكمان لما الجملة كلها مرجع: Er kam zu spät, was mich ärgerte. أما wo فبتشير لمكان أو وقت: die Stadt, wo ich geboren wurde، وفي الرسمي الأدق der/die/das مع حرف جر: in der. مركبات wo- زي worüber بترجع لشيء غير عاقل.",
    "examples": [
     {
      "de": "Alles, was er sagte, war gut vorbereitet.",
      "ar": "كل اللي قاله كان متحضر كويس."
     },
     {
      "de": "Er bestand die Prüfung, worüber er sich sehr freute.",
      "ar": "نجح في الامتحان، وده فرحه جدًا."
     }
    ],
    "questions": [
     {
      "id": "b2-13-q1",
      "type": "write",
      "prompt": "اربط بـ was: Das ist das Beste. Man kann es tun.",
      "answer": "Das ist das Beste, was man tun kann.",
      "accept": [],
      "why": "بعد صفة عليا محايدة نستخدم was."
     },
     {
      "id": "b2-13-q2",
      "type": "write",
      "prompt": "اربط بجملة كاملة: Sie half mir sofort. Das überraschte mich. (استخدم was)",
      "answer": "Sie half mir sofort, was mich überraschte.",
      "accept": [],
      "why": "was ترجع للجملة السابقة كلها."
     },
     {
      "id": "b2-13-q3",
      "type": "write",
      "prompt": "استخدم worauf: Das ist das Thema. Wir warten darauf.",
      "answer": "Das ist das Thema, worauf wir warten.",
      "accept": [],
      "why": "warten auf لشيء غير عاقل تصبح worauf."
     },
     {
      "id": "b2-13-q4",
      "type": "correct",
      "prompt": "صحح: Nichts, das er tat, half.",
      "answer": "Nichts, was er tat, half.",
      "accept": [],
      "why": "بعد nichts نستخدم was."
     },
     {
      "id": "b2-13-q5",
      "type": "write",
      "prompt": "اكتب رسميًا بدل wo: die Firma, wo ich arbeite",
      "answer": "die Firma, in der ich arbeite",
      "accept": [
       "die Firma, bei der ich arbeite"
      ],
      "why": "رسميًا حرف جر + ضمير وصل."
     },
     {
      "id": "b2-13-q6",
      "type": "fill",
      "prompt": "أكمل: Der Tag, ___ wir uns kennenlernten, war ein Freitag.",
      "answer": "an dem",
      "accept": [
       "wo"
      ],
      "why": "لليوم an dem أدق رسميًا."
     }
    ]
   },
   {
    "id": "b2-14",
    "level": "B2",
    "order": 14,
    "source": "DW B2 follow-on – Menschen und Gruppen",
    "title": "الضمائر غير المحددة",
    "explanation": "man فاعل عام وفعله مفرد، وjemand/niemand بيتصرفوا غالبًا jemandem/jemanden. jeder بيتصرف زي أداة معرفة مفردة، وalle/manche/mehrere للجمع. einer/keiner/irgendeiner بييجوا من غير اسم، وirgend- بتدي معنى أيّ/ما غير محدد: irgendjemand, irgendwo. انتبه لفرق kein صفة وkeiner ضمير.",
    "examples": [
     {
      "de": "Jemand hat angerufen, aber er hat keine Nachricht hinterlassen.",
      "ar": "حد اتصل لكن ما سابش رسالة."
     },
     {
      "de": "Manche lernen schnell, andere brauchen mehr Zeit.",
      "ar": "بعض الناس بيتعلموا بسرعة وغيرهم محتاج وقت أكتر."
     }
    ],
    "questions": [
     {
      "id": "b2-14-q1",
      "type": "write",
      "prompt": "اكتب: محدش يعرف الإجابة.",
      "answer": "Niemand kennt die Antwort.",
      "accept": [
       "Keiner kennt die Antwort."
      ],
      "why": "niemand فاعل مفرد."
     },
     {
      "id": "b2-14-q2",
      "type": "write",
      "prompt": "اكتب: هل شفت أي حد؟ (irgendjemand في حالة نصب)",
      "answer": "Hast du irgendjemanden gesehen?",
      "accept": [],
      "why": "irgendjemanden في حالة النصب."
     },
     {
      "id": "b2-14-q3",
      "type": "write",
      "prompt": "اكتب: كل طالب لازم يقدم طلبًا. (jeder)",
      "answer": "Jeder Student muss einen Antrag stellen.",
      "accept": [],
      "why": "jeder مذكر مرفوع."
     },
     {
      "id": "b2-14-q4",
      "type": "correct",
      "prompt": "صحح: Man müssen hier leise sein.",
      "answer": "Man muss hier leise sein.",
      "accept": [],
      "why": "man فعلها مفرد muss."
     },
     {
      "id": "b2-14-q5",
      "type": "write",
      "prompt": "اكتب: واحد منهم وصل، لكن الباقيين لسه. (einer / die anderen)",
      "answer": "Einer von ihnen ist angekommen, aber die anderen noch nicht.",
      "accept": [],
      "why": "einer ضمير مفرد وdie anderen جمع."
     },
     {
      "id": "b2-14-q6",
      "type": "fill",
      "prompt": "أكمل: ___ der beiden Lösungen ist perfekt. (ولا واحدة)",
      "answer": "Keine",
      "accept": [
       "Keine von beiden"
      ],
      "why": "keine مؤنث لأن Lösung مؤنثة."
     }
    ]
   },
   {
    "id": "b2-15",
    "level": "B2",
    "order": 15,
    "source": "DW B2 follow-on – Verben und ihre Ergänzungen",
    "title": "تكافؤ الفعل Verbvalenz وحروف الجر الثابتة",
    "explanation": "كل فعل ليه مكملاته: حالة إعرابية أو حرف جر ثابت وحالة بعده. sich freuen auf لشيء جاي وsich freuen über لشيء حصل، وbestehen aus لمكونات وbestehen auf للإصرار وbestehen in لجوهر الشيء. لازم تحفظ الفعل مع حرفه وحالته كمجموعة واحدة، لأن الحرف هنا مش بيترجم لوحده.",
    "examples": [
     {
      "de": "Ich freue mich auf den Urlaub und über deine Nachricht.",
      "ar": "مستني الإجازة بفرح وفرحان برسالتك."
     },
     {
      "de": "Der Kurs besteht aus zehn Modulen.",
      "ar": "الكورس بيتكون من عشر وحدات."
     }
    ],
    "questions": [
     {
      "id": "b2-15-q1",
      "type": "write",
      "prompt": "اكتب: بنستنى نتيجة الامتحان. (warten auf)",
      "answer": "Wir warten auf das Ergebnis der Prüfung.",
      "accept": [],
      "why": "warten auf + Akkusativ."
     },
     {
      "id": "b2-15-q2",
      "type": "write",
      "prompt": "اكتب: هو بيصر على رأيه. (bestehen auf)",
      "answer": "Er besteht auf seiner Meinung.",
      "accept": [],
      "why": "bestehen auf + Dativ للإصرار."
     },
     {
      "id": "b2-15-q3",
      "type": "write",
      "prompt": "اكتب: الموضوع بيعتمد على الوقت. (abhängen von)",
      "answer": "Es hängt von der Zeit ab.",
      "accept": [
       "Das hängt von der Zeit ab."
      ],
      "why": "abhängen von + Dativ وفعل منفصل."
     },
     {
      "id": "b2-15-q4",
      "type": "correct",
      "prompt": "صحح: Ich interessiere mich für der Musik.",
      "answer": "Ich interessiere mich für die Musik.",
      "accept": [],
      "why": "sich interessieren für + Akkusativ؛ الجملة صحيحة."
     },
     {
      "id": "b2-15-q5",
      "type": "write",
      "prompt": "اكتب: هي اتعودت على الشغل الجديد. (sich gewöhnen an)",
      "answer": "Sie hat sich an die neue Arbeit gewöhnt.",
      "accept": [],
      "why": "sich gewöhnen an + Akkusativ."
     },
     {
      "id": "b2-15-q6",
      "type": "fill",
      "prompt": "أكمل: Er entschuldigte sich ___ den Fehler. (عن)",
      "answer": "für",
      "accept": [],
      "why": "sich entschuldigen für + Akkusativ."
     }
    ]
   },
   {
    "id": "b2-16",
    "level": "B2",
    "order": 16,
    "source": "DW B2 follow-on – Beruf und Institutionen",
    "title": "تراكيب الفعل الوظيفي Funktionsverbgefüge",
    "explanation": "تركيب اسمي + فعل خفيف بيدي معنى فعل واحد وغالبًا رسمي: eine Entscheidung treffen يعني يقرر، in Frage kommen يعني يكون مطروحًا، zur Verfügung stehen يعني متاح، Einfluss nehmen auf يعني يؤثر، وin Betracht ziehen يعني يفكر في خيار. الاسم وحرف الجر والحالة جزء ثابت من التركيب.",
    "examples": [
     {
      "de": "Diese Lösung kommt für uns nicht in Frage.",
      "ar": "الحل ده مش مطروح بالنسبة لنا."
     },
     {
      "de": "Der Raum steht Ihnen ab Montag zur Verfügung.",
      "ar": "الأوضة هتكون متاحة لحضرتك من يوم الاتنين."
     }
    ],
    "questions": [
     {
      "id": "b2-16-q1",
      "type": "write",
      "prompt": "استخدم Einfluss nehmen: Das Wetter beeinflusst unsere Pläne.",
      "answer": "Das Wetter nimmt Einfluss auf unsere Pläne.",
      "accept": [],
      "why": "Einfluss nehmen auf + Akkusativ."
     },
     {
      "id": "b2-16-q2",
      "type": "write",
      "prompt": "استخدم zur Verfügung stellen: Wir geben Ihnen ein Auto.",
      "answer": "Wir stellen Ihnen ein Auto zur Verfügung.",
      "accept": [],
      "why": "stellen يجعل الشيء متاحًا لشخص في Dativ."
     },
     {
      "id": "b2-16-q3",
      "type": "write",
      "prompt": "استخدم in Betracht ziehen: Wir erwägen eine andere Lösung.",
      "answer": "Wir ziehen eine andere Lösung in Betracht.",
      "accept": [],
      "why": "in Betracht ziehen تركيب ثابت."
     },
     {
      "id": "b2-16-q4",
      "type": "correct",
      "prompt": "صحح: Er hat eine Entscheidung gemacht.",
      "answer": "Er hat eine Entscheidung getroffen.",
      "accept": [],
      "why": "الفعل الوظيفي الصحيح treffen."
     },
     {
      "id": "b2-16-q5",
      "type": "write",
      "prompt": "استخدم zum Ausdruck bringen: Sie drückte ihre Sorge aus.",
      "answer": "Sie brachte ihre Sorge zum Ausdruck.",
      "accept": [],
      "why": "zum Ausdruck bringen رسمي."
     },
     {
      "id": "b2-16-q6",
      "type": "fill",
      "prompt": "أكمل: Die Maßnahme tritt morgen in ___. (تدخل حيز التنفيذ)",
      "answer": "Kraft",
      "accept": [],
      "why": "in Kraft treten تركيب ثابت."
     }
    ]
   },
   {
    "id": "b2-17",
    "level": "B2",
    "order": 17,
    "source": "DW B2 follow-on – Wortschatz erweitern",
    "title": "تكوين الكلمات Wortbildung",
    "explanation": "اللواحق بتحدد نوع الكلمة وجنسها غالبًا: -ung و-heit و-keit و-schaft مؤنثة، و-chen و-lein محايدة، و-er للفاعل مذكر غالبًا. البوادئ بتغير المعنى: un- للنفي، miss- للخطأ، zer- للتكسير الكامل. في الكلمة المركبة آخر اسم هو الأساس وبيحدد الجنس: die Haustür.",
    "examples": [
     {
      "de": "Die Entwicklung der Zusammenarbeit braucht Geduld.",
      "ar": "تطوير التعاون محتاج صبر."
     },
     {
      "de": "Seine Ehrlichkeit machte den Fehler verzeihlich.",
      "ar": "صدقه خلى الغلطة قابلة للمسامحة."
     }
    ],
    "questions": [
     {
      "id": "b2-17-q1",
      "type": "write",
      "prompt": "كوّن اسمًا من möglich واكتبه مع أداته.",
      "answer": "die Möglichkeit",
      "accept": [],
      "why": "-keit مؤنثة دائمًا."
     },
     {
      "id": "b2-17-q2",
      "type": "write",
      "prompt": "كوّن صفة من Gefahr بمعنى خطير واكتب جملة قصيرة.",
      "answer": "Die Straße ist gefährlich.",
      "accept": [],
      "why": "-lich لاحقة صفات."
     },
     {
      "id": "b2-17-q3",
      "type": "write",
      "prompt": "اكتب عكس verantwortlich ببادئة نفي.",
      "answer": "unverantwortlich",
      "accept": [],
      "why": "un- للنفي."
     },
     {
      "id": "b2-17-q4",
      "type": "correct",
      "prompt": "صحح الأداة: der Freundschaft",
      "answer": "die Freundschaft",
      "accept": [],
      "why": "-schaft مؤنثة."
     },
     {
      "id": "b2-17-q5",
      "type": "write",
      "prompt": "كوّن مركبًا: باب البيت، واكتبه مع أداته.",
      "answer": "die Haustür",
      "accept": [],
      "why": "آخر اسم Tür مؤنث فيحدد الجنس."
     },
     {
      "id": "b2-17-q6",
      "type": "fill",
      "prompt": "أكمل الاسم من frei: die Frei___",
      "answer": "heit",
      "accept": [],
      "why": "Freiheit بلاحقة -heit."
     }
    ]
   },
   {
    "id": "b2-18",
    "level": "B2",
    "order": 18,
    "source": "DW B2 follow-on – Präzise formulieren",
    "title": "نطاق النفي Negationsskopus",
    "explanation": "مكان nicht بيحدد إيه اللي بيتنفي: Ich fahre nicht morgen, sondern übermorgen بينفي الوقت، وIch fahre morgen nicht بينفي السفر عمومًا. kein بينفي اسم نكرة، وnicht...sondern للتصحيح، وweder...noch لنفي بديلين، وkeineswegs/überhaupt nicht للنفي القوي. nicht قبل الصفة أو الظرف أو حرف الجر لو النفي جزئي.",
    "examples": [
     {
      "de": "Er kommt nicht wegen des Geldes, sondern aus Interesse.",
      "ar": "هو مش جاي عشان الفلوس، لكن بدافع الاهتمام."
     },
     {
      "de": "Das ist keineswegs selbstverständlich.",
      "ar": "ده مش بديهي خالص."
     }
    ],
    "questions": [
     {
      "id": "b2-18-q1",
      "type": "write",
      "prompt": "انفِ الوقت فقط وصحح: Ich rufe heute an, nicht morgen.",
      "answer": "Ich rufe nicht heute an, sondern morgen.",
      "accept": [],
      "why": "nicht قبل heute لنفي الوقت."
     },
     {
      "id": "b2-18-q2",
      "type": "write",
      "prompt": "استخدم weder...noch: Er trinkt keinen Kaffee und keinen Tee.",
      "answer": "Er trinkt weder Kaffee noch Tee.",
      "accept": [],
      "why": "نفي بديلين بـ weder...noch."
     },
     {
      "id": "b2-18-q3",
      "type": "write",
      "prompt": "انفِ بقوة: Das stimmt überhaupt nicht. أعدها بـ keineswegs.",
      "answer": "Das stimmt keineswegs.",
      "accept": [],
      "why": "keineswegs نفي قوي."
     },
     {
      "id": "b2-18-q4",
      "type": "correct",
      "prompt": "صحح: Ich habe nicht ein Auto.",
      "answer": "Ich habe kein Auto.",
      "accept": [],
      "why": "نفي اسم نكرة بـ kein."
     },
     {
      "id": "b2-18-q5",
      "type": "write",
      "prompt": "اكتب: مش كل الطلاب نجحوا. (nicht alle)",
      "answer": "Nicht alle Studenten haben bestanden.",
      "accept": [
       "Nicht alle Studierenden haben bestanden."
      ],
      "why": "nicht alle نفي جزئي."
     },
     {
      "id": "b2-18-q6",
      "type": "fill",
      "prompt": "أكمل: Er ist nicht müde, ___ hungrig.",
      "answer": "sondern",
      "accept": [],
      "why": "nicht...sondern للتصحيح."
     }
    ]
   },
   {
    "id": "b2-19",
    "level": "B2",
    "order": 19,
    "source": "DW B2 follow-on – Texte strukturieren",
    "title": "بنية المعلومات وترتيب الجملة",
    "explanation": "أول الجملة (Vorfeld) غالبًا للمعلومة المعروفة أو الرابط، وآخرها للمعلومة الجديدة أو الأهم. تقديم عنصر بيبرزه: Den Bericht habe ich gelesen. ضمير es ممكن يكون حشوًا في أول الجملة: Es kamen viele Gäste، أو فاعلًا حقيقيًا مع الطقس والمشاعر. ترتيب المكملات المعتاد: وقت، سبب، طريقة، مكان، لكن السياق بيغيره للإبراز.",
    "examples": [
     {
      "de": "Gestern hat der Direktor den neuen Plan vorgestellt.",
      "ar": "امبارح المدير قدم الخطة الجديدة."
     },
     {
      "de": "Es wurde lange über den Vorschlag diskutiert.",
      "ar": "اتناقش الاقتراح لفترة طويلة."
     }
    ],
    "questions": [
     {
      "id": "b2-19-q1",
      "type": "write",
      "prompt": "قدّم المفعول للإبراز: Ich habe diesen Film schon gesehen.",
      "answer": "Diesen Film habe ich schon gesehen.",
      "accept": [],
      "why": "المفعول في Vorfeld والفعل ثانٍ."
     },
     {
      "id": "b2-19-q2",
      "type": "write",
      "prompt": "ابدأ بـ es حشو: Viele Gäste kamen zur Feier.",
      "answer": "Es kamen viele Gäste zur Feier.",
      "accept": [],
      "why": "es في أول الجملة والفاعل الحقيقي بعد الفعل."
     },
     {
      "id": "b2-19-q3",
      "type": "order",
      "prompt": "رتب بترتيب وقت-سبب-مكان: ich / heute / wegen des Regens / zu Hause / bleibe",
      "answer": "Ich bleibe heute wegen des Regens zu Hause.",
      "accept": [],
      "why": "وقت ثم سبب ثم مكان."
     },
     {
      "id": "b2-19-q4",
      "type": "correct",
      "prompt": "صحح: Den Mann ich gestern gesehen habe.",
      "answer": "Den Mann habe ich gestern gesehen.",
      "accept": [],
      "why": "بعد العنصر المقدم الفعل المصرف ثانٍ."
     },
     {
      "id": "b2-19-q5",
      "type": "write",
      "prompt": "حوّل لصيغة مبني للمجهول غير شخصي تبدأ بـ Es: Man tanzte bis Mitternacht.",
      "answer": "Es wurde bis Mitternacht getanzt.",
      "accept": [],
      "why": "Passiv غير شخصي مع es."
     },
     {
      "id": "b2-19-q6",
      "type": "fill",
      "prompt": "أكمل: ___ freut mich, dass du gekommen bist.",
      "answer": "Es",
      "accept": [],
      "why": "es فاعل شكلي قبل جملة dass."
     }
    ]
   },
   {
    "id": "b2-20",
    "level": "B2",
    "order": 20,
    "source": "DW B2 follow-on – Vergleiche und Schein",
    "title": "als ob / als wenn / wie wenn",
    "explanation": "als ob وals wenn وwie wenn بيعبروا عن تشبيه غير حقيقي وبييجوا مع Konjunktiv II غالبًا: Er tut so, als ob er alles wüsste. ممكن نحذف ob ونقدم الفعل: als wüsste er alles. الماضي غير الحقيقي بـ hätte/wäre + Partizip II. الفعل في آخر جملة als ob.",
    "examples": [
     {
      "de": "Sie spricht, als ob sie die Chefin wäre.",
      "ar": "بتتكلم كأنها المديرة."
     },
     {
      "de": "Er sah aus, als hätte er nicht geschlafen.",
      "ar": "شكله كأنه ما نامش."
     }
    ],
    "questions": [
     {
      "id": "b2-20-q1",
      "type": "write",
      "prompt": "اكتب: بيتكلم كأنه يعرف كل حاجة. (als ob)",
      "answer": "Er spricht, als ob er alles wüsste.",
      "accept": [],
      "why": "Konjunktiv II من wissen هو wüsste."
     },
     {
      "id": "b2-20-q2",
      "type": "write",
      "prompt": "احذف ob: Sie tut so, als ob sie mich nicht gesehen hätte.",
      "answer": "Sie tut so, als hätte sie mich nicht gesehen.",
      "accept": [],
      "why": "حذف ob يقدم الفعل المصرف."
     },
     {
      "id": "b2-20-q3",
      "type": "write",
      "prompt": "اكتب: صوتها كأنها بتعيط. (wie wenn)",
      "answer": "Ihre Stimme klingt, wie wenn sie weinen würde.",
      "accept": [
       "Ihre Stimme klingt, wie wenn sie weinte."
      ],
      "why": "تشبيه غير حقيقي بـ wie wenn."
     },
     {
      "id": "b2-20-q4",
      "type": "correct",
      "prompt": "صحح: Er rennt, als ob er zu spät ist.",
      "answer": "Er rennt, als ob er zu spät wäre.",
      "accept": [],
      "why": "als ob يحتاج Konjunktiv II."
     },
     {
      "id": "b2-20-q5",
      "type": "write",
      "prompt": "اكتب ماضيًا: كان شكله كأنه جري مسافة طويلة.",
      "answer": "Er sah aus, als ob er eine lange Strecke gelaufen wäre.",
      "accept": [],
      "why": "wäre + Partizip II لماضٍ غير حقيقي."
     },
     {
      "id": "b2-20-q6",
      "type": "fill",
      "prompt": "أكمل: Tu nicht so, als ___ du nichts davon gewusst hättest.",
      "answer": "ob",
      "accept": [],
      "why": "als ob تركيب ثابت."
     }
    ]
   },
   {
    "id": "b2-21",
    "level": "B2",
    "order": 21,
    "source": "DW B2 follow-on – Argumentieren und Vergleichen",
    "title": "الروابط المزدوجة والرسمية",
    "explanation": "روابط مزدوجة: sowohl...als auch للجمع، weder...noch للنفي، entweder...oder للاختيار، zwar...aber للتنازل، nicht nur...sondern auch للإضافة القوية، وje...desto للمقارنة المتوازية. مع je الجملة فرعية فعلها آخرها، ومع desto الجملة الرئيسية فعلها ثانٍ وبعدها صفة مقارنة.",
    "examples": [
     {
      "de": "Je länger ich übe, desto sicherer spreche ich.",
      "ar": "كل ما أتدرب أكتر، كل ما أتكلم بثقة أكتر."
     },
     {
      "de": "Sie spricht sowohl Deutsch als auch Englisch.",
      "ar": "هي بتتكلم ألماني وإنجليزي."
     }
    ],
    "questions": [
     {
      "id": "b2-21-q1",
      "type": "write",
      "prompt": "استخدم je...desto: كل ما الجو يبقى أدفى، الناس تخرج أكتر.",
      "answer": "Je wärmer das Wetter ist, desto mehr gehen die Leute aus.",
      "accept": [
       "Je wärmer es ist, desto öfter gehen die Leute aus."
      ],
      "why": "je فرعية وdesto رئيسية فعلها ثانٍ."
     },
     {
      "id": "b2-21-q2",
      "type": "write",
      "prompt": "استخدم nicht nur...sondern auch: هو ذكي ومجتهد جدًا.",
      "answer": "Er ist nicht nur intelligent, sondern auch sehr fleißig.",
      "accept": [],
      "why": "إضافة قوية بصيغة مزدوجة."
     },
     {
      "id": "b2-21-q3",
      "type": "write",
      "prompt": "استخدم entweder...oder: يا تيجي النهاردة يا بكرة.",
      "answer": "Entweder kommst du heute oder morgen.",
      "accept": [
       "Du kommst entweder heute oder morgen."
      ],
      "why": "entweder في أول الجملة يقدم الفعل."
     },
     {
      "id": "b2-21-q4",
      "type": "correct",
      "prompt": "صحح: Je mehr ich lerne, desto ich verstehe mehr.",
      "answer": "Je mehr ich lerne, desto mehr verstehe ich.",
      "accept": [],
      "why": "بعد desto mehr الفعل قبل الفاعل."
     },
     {
      "id": "b2-21-q5",
      "type": "write",
      "prompt": "استخدم sowohl...als auch: Sie spricht Deutsch und Englisch.",
      "answer": "Sie spricht sowohl Deutsch als auch Englisch.",
      "accept": [],
      "why": "sowohl...als auch يجمع عنصرين متوازيين."
     },
     {
      "id": "b2-21-q6",
      "type": "fill",
      "prompt": "أكمل: Er hat ___ Zeit ___ Geld.",
      "answer": "weder ... noch",
      "accept": [
       "weder noch"
      ],
      "why": "نفي مزدوج."
     }
    ]
   },
   {
    "id": "b2-22",
    "level": "B2",
    "order": 22,
    "source": "DW B2 follow-on – Ziele und Absichten",
    "title": "تراكيب المصدر المتقدمة",
    "explanation": "um...zu للهدف لما الفاعل واحد، وdamit لو الفاعل مختلف. ohne...zu يعني من غير ما، وstatt...zu يعني بدل ما. أفعال زي scheinen وpflegen وbrauchen (في النفي) بتاخد zu + مصدر: Er scheint zu schlafen، وDu brauchst nicht zu kommen. مع أفعال منفصلة zu بتدخل بين البادئة والفعل: anzurufen.",
    "examples": [
     {
      "de": "Er ging früh, um den Zug zu erreichen.",
      "ar": "مشي بدري عشان يلحق القطر."
     },
     {
      "de": "Sie verließ den Raum, ohne ein Wort zu sagen.",
      "ar": "خرجت من الأوضة من غير ما تقول كلمة."
     }
    ],
    "questions": [
     {
      "id": "b2-22-q1",
      "type": "write",
      "prompt": "استخدم um...zu: Ich lerne Deutsch. Ich will in Deutschland arbeiten.",
      "answer": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
      "accept": [],
      "why": "الفاعل واحد فبنستخدم um...zu."
     },
     {
      "id": "b2-22-q2",
      "type": "write",
      "prompt": "استخدم damit: Er spricht langsam. Alle verstehen ihn.",
      "answer": "Er spricht langsam, damit alle ihn verstehen.",
      "accept": [],
      "why": "الفاعل مختلف فبنستخدم damit."
     },
     {
      "id": "b2-22-q3",
      "type": "write",
      "prompt": "استخدم statt...zu: بدل ما يساعد، انتقد بس.",
      "answer": "Statt zu helfen, kritisierte er nur.",
      "accept": [],
      "why": "statt...zu للبديل غير المنفذ."
     },
     {
      "id": "b2-22-q4",
      "type": "correct",
      "prompt": "صحح: Du brauchst nicht kommen.",
      "answer": "Du brauchst nicht zu kommen.",
      "accept": [],
      "why": "brauchen في النفي مع zu."
     },
     {
      "id": "b2-22-q5",
      "type": "write",
      "prompt": "استخدم scheinen: يبدو إنها تعرف الحل.",
      "answer": "Sie scheint die Lösung zu kennen.",
      "accept": [],
      "why": "scheinen + zu + مصدر."
     },
     {
      "id": "b2-22-q6",
      "type": "fill",
      "prompt": "أكمل: Er vergaß, mich an___. (anrufen)",
      "answer": "zurufen",
      "accept": [],
      "why": "zu داخل الفعل المنفصل: anzurufen."
     }
    ]
   },
   {
    "id": "b2-23",
    "level": "B2",
    "order": 23,
    "source": "DW B2 follow-on – Beschreibungen und Anweisungen",
    "title": "Partizip كصفة واسم وGerundiv",
    "explanation": "Partizip I صفة نشطة: der lesende Mann، وPartizip II صفة مكتملة/مبنية للمجهول: das gelesene Buch. ممكن يبقوا أسماء: der Reisende وdas Gesagte وبيتصرفوا زي الصفات. تركيب zu + Partizip I اسمه Gerundiv وبيعبر عن وجوب أو إمكان: die zu lösende Aufgabe يعني المهمة المطلوب حلها.",
    "examples": [
     {
      "de": "Die zu erledigenden Aufgaben stehen auf der Liste.",
      "ar": "المهام المطلوب إنجازها موجودة في القائمة."
     },
     {
      "de": "Das Gesagte lässt sich nicht zurücknehmen.",
      "ar": "اللي اتقال ما ينفعش يتراجع عنه."
     }
    ],
    "questions": [
     {
      "id": "b2-23-q1",
      "type": "write",
      "prompt": "حوّل لـGerundiv: die Aufgabe, die gelöst werden muss",
      "answer": "die zu lösende Aufgabe",
      "accept": [],
      "why": "zu + Partizip I قبل الاسم."
     },
     {
      "id": "b2-23-q2",
      "type": "write",
      "prompt": "اكتب اسمًا من reisend: المسافرون وصلوا. (جمع معرف)",
      "answer": "Die Reisenden sind angekommen.",
      "accept": [],
      "why": "اسم مشتق من Partizip يتصرف كصفة."
     },
     {
      "id": "b2-23-q3",
      "type": "write",
      "prompt": "اكتب: الكتاب المقروء كان ممتعًا. (das gelesene Buch)",
      "answer": "Das gelesene Buch war spannend.",
      "accept": [],
      "why": "Partizip II صفة محايدة معرفة."
     },
     {
      "id": "b2-23-q4",
      "type": "correct",
      "prompt": "صحح: ein zu lösender Problem",
      "answer": "ein zu lösendes Problem",
      "accept": [],
      "why": "Problem محايد نكرة فالصفة -es."
     },
     {
      "id": "b2-23-q5",
      "type": "write",
      "prompt": "استخدم das Folgende في جملة رسمية.",
      "answer": "Im Folgenden erklären wir die Regeln.",
      "accept": [
       "Das Folgende ist zu beachten."
      ],
      "why": "das Folgende اسم من Partizip I."
     },
     {
      "id": "b2-23-q6",
      "type": "fill",
      "prompt": "أكمل: Die ___ Kosten trägt der Kunde. (entstehen → Partizip I)",
      "answer": "entstehenden",
      "accept": [],
      "why": "جمع معرف صفته -en."
     }
    ]
   },
   {
    "id": "b2-24",
    "level": "B2",
    "order": 24,
    "source": "DW B2 follow-on – Vergleiche und Eigenschaften",
    "title": "تصريف الصفات الخاص والمقارنة",
    "explanation": "الصفات المنتهية بـ -el و-er و-en بتحذف e غالبًا عند التصريف: dunkel → dunkle، teuer → teure. الصفات كأسماء: der Kranke, ein Kranker, etwas Neues. المقارنة الشاذة: gut-besser-am besten، viel-mehr-am meisten، gern-lieber-am liebsten. بعد als بنقارن، وبعد so...wie بنساوي، وimmer + مقارنة يعني أكثر فأكثر.",
    "examples": [
     {
      "de": "Das ist der dunkle Raum, aber der andere ist noch dunkler.",
      "ar": "دي الأوضة الضلمة، لكن التانية أضلم."
     },
     {
      "de": "Er arbeitet immer schneller und macht weniger Fehler.",
      "ar": "بيشتغل أسرع فأسرع وبيعمل أخطاء أقل."
     }
    ],
    "questions": [
     {
      "id": "b2-24-q1",
      "type": "write",
      "prompt": "اكتب: سيارة غالية (نكرة) مع تصريف teuer.",
      "answer": "ein teures Auto",
      "accept": [],
      "why": "Auto محايد؛ teuer تصبح teures بحذف e."
     },
     {
      "id": "b2-24-q2",
      "type": "write",
      "prompt": "اكتب: شيء جديد ومهم. (etwas)",
      "answer": "etwas Neues und Wichtiges",
      "accept": [],
      "why": "بعد etwas الصفة كاسم محايد كبير."
     },
     {
      "id": "b2-24-q3",
      "type": "write",
      "prompt": "قارن: هو بيجري أسرع مني وبيحب السباحة أكتر.",
      "answer": "Er läuft schneller als ich und schwimmt lieber.",
      "accept": [],
      "why": "schneller مقارنة وlieber من gern."
     },
     {
      "id": "b2-24-q4",
      "type": "correct",
      "prompt": "صحح: Sie ist die meist fleißige Studentin.",
      "answer": "Sie ist die fleißigste Studentin.",
      "accept": [],
      "why": "صيغة عليا fleißigste لا meist fleißige."
     },
     {
      "id": "b2-24-q5",
      "type": "write",
      "prompt": "اكتب: الجو بيبقى أبرد فأبرد.",
      "answer": "Es wird immer kälter.",
      "accept": [],
      "why": "immer + مقارنة."
     },
     {
      "id": "b2-24-q6",
      "type": "fill",
      "prompt": "أكمل: Er ist so groß ___ sein Bruder.",
      "answer": "wie",
      "accept": [],
      "why": "so...wie للمساواة."
     }
    ]
   },
   {
    "id": "b2-25",
    "level": "B2",
    "order": 25,
    "source": "DW B2 follow-on – Zeitabläufe",
    "title": "الجمل الزمنية وتتابع الأزمنة",
    "explanation": "nachdem بييجي مع زمن أسبق: nachdem er angekommen war, rief er an. bevor وehe للقبل، während للتزامن، seitdem لبداية مستمرة، sobald لأول ما، solange لطول ما، وbis لحد ما. في الماضي nachdem مع Plusquamperfekt والرئيسية Präteritum، وفي الحاضر/المستقبل nachdem مع Perfekt والرئيسية مضارع.",
    "examples": [
     {
      "de": "Nachdem sie die Prüfung bestanden hatte, feierte sie mit Freunden.",
      "ar": "بعد ما نجحت في الامتحان احتفلت مع صحابها."
     },
     {
      "de": "Sobald ich zu Hause bin, melde ich mich.",
      "ar": "أول ما أوصل البيت هكلمك."
     }
    ],
    "questions": [
     {
      "id": "b2-25-q1",
      "type": "write",
      "prompt": "اربط بـ nachdem في الماضي: Er aß. Dann ging er spazieren.",
      "answer": "Nachdem er gegessen hatte, ging er spazieren.",
      "accept": [],
      "why": "الأسبق Plusquamperfekt."
     },
     {
      "id": "b2-25-q2",
      "type": "write",
      "prompt": "اربط بـ bevor: اغسل إيديك قبل ما تاكل.",
      "answer": "Wasch dir die Hände, bevor du isst.",
      "accept": [],
      "why": "bevor جملة فرعية فعلها آخرها."
     },
     {
      "id": "b2-25-q3",
      "type": "write",
      "prompt": "استخدم seitdem: من ساعة ما سكن هنا وهو مبسوط.",
      "answer": "Seitdem er hier wohnt, ist er zufrieden.",
      "accept": [],
      "why": "seitdem لبداية مستمرة حتى الآن."
     },
     {
      "id": "b2-25-q4",
      "type": "correct",
      "prompt": "صحح: Nachdem er kommt, essen wir.",
      "answer": "Nachdem er gekommen ist, essen wir.",
      "accept": [],
      "why": "nachdem يحتاج حدثًا مكتملًا أسبق."
     },
     {
      "id": "b2-25-q5",
      "type": "write",
      "prompt": "استخدم solange: طول ما انت بتذاكر هتتحسن.",
      "answer": "Solange du lernst, wirst du dich verbessern.",
      "accept": [],
      "why": "solange للتزامن الممتد."
     },
     {
      "id": "b2-25-q6",
      "type": "fill",
      "prompt": "أكمل: Warte hier, ___ ich zurückkomme.",
      "answer": "bis",
      "accept": [],
      "why": "bis لحد لحظة الرجوع."
     }
    ]
   },
   {
    "id": "b2-26",
    "level": "B2",
    "order": 26,
    "source": "DW B2 follow-on – Gründe und Gegensätze",
    "title": "السبب والتنازل الرسمي",
    "explanation": "weil وda للسبب والفعل آخر الجملة، وda غالبًا لسبب معروف. denn رابط رئيسي والفعل ثانٍ. obwohl وobgleich وwenngleich للتنازل والفعل آخر الجملة، أما trotzdem فظرف والفعل بعده. zumal بيضيف سببًا مقويًا: Er blieb zu Hause, zumal er krank war.",
    "examples": [
     {
      "de": "Da die Straße gesperrt war, nahmen wir einen Umweg.",
      "ar": "لأن الشارع كان مقفول خدنا طريق بديل."
     },
     {
      "de": "Obwohl er müde war, arbeitete er weiter.",
      "ar": "رغم إنه كان تعبان كمل شغل."
     }
    ],
    "questions": [
     {
      "id": "b2-26-q1",
      "type": "write",
      "prompt": "اربط بـ da: الطريق زحمة، هنمشي بدري.",
      "answer": "Da der Verkehr stark ist, fahren wir früh los.",
      "accept": [],
      "why": "da سبب معروف وفعلها أخير."
     },
     {
      "id": "b2-26-q2",
      "type": "write",
      "prompt": "اربط بـ denn: Ich bleibe zu Hause. Ich bin krank.",
      "answer": "Ich bleibe zu Hause, denn ich bin krank.",
      "accept": [],
      "why": "denn رابط رئيسي لا يغير ترتيب الفعل."
     },
     {
      "id": "b2-26-q3",
      "type": "write",
      "prompt": "استخدم obgleich: رغم إن السعر عالي اشتراه.",
      "answer": "Obgleich der Preis hoch war, kaufte er es.",
      "accept": [],
      "why": "obgleich تنازل رسمي."
     },
     {
      "id": "b2-26-q4",
      "type": "correct",
      "prompt": "صحح: Trotzdem er müde war, arbeitete er.",
      "answer": "Er war müde, trotzdem arbeitete er weiter.",
      "accept": [
       "Obwohl er müde war, arbeitete er weiter."
      ],
      "why": "trotzdem ظرف لا رابط فرعي."
     },
     {
      "id": "b2-26-q5",
      "type": "write",
      "prompt": "استخدم zumal: مش هخرج، خصوصًا إن الجو مطر.",
      "answer": "Ich gehe nicht aus, zumal es regnet.",
      "accept": [],
      "why": "zumal سبب إضافي مقوٍّ."
     },
     {
      "id": "b2-26-q6",
      "type": "fill",
      "prompt": "أكمل: Er kam zu spät, ___ der Bus ausgefallen war. (لأن رسمي)",
      "answer": "da",
      "accept": [
       "weil"
      ],
      "why": "da/weil فعل الجملة أخير."
     }
    ]
   },
   {
    "id": "b2-27",
    "level": "B2",
    "order": 27,
    "source": "DW B2 follow-on – Fragen und Verweise",
    "title": "الضمائر الظرفية da-/wo-",
    "explanation": "لشيء غير عاقل بنستخدم da + حرف جر للإشارة: darauf, damit, davon، وwo + حرف جر للسؤال أو الوصل: Worauf wartest du? لو حرف الجر بيبدأ بحرف متحرك بنزود r: darauf, worüber. للأشخاص بنستخدم حرف الجر + ضمير: auf ihn, mit ihr، مش darauf. مكان da- قبل المصدر أو جملة dass بيعلن عنها.",
    "examples": [
     {
      "de": "Ich freue mich darauf, dich zu sehen.",
      "ar": "مبسوط إني هشوفك."
     },
     {
      "de": "Worüber habt ihr gesprochen? – Über den neuen Plan.",
      "ar": "اتكلمتوا عن إيه؟ عن الخطة الجديدة."
     }
    ],
    "questions": [
     {
      "id": "b2-27-q1",
      "type": "write",
      "prompt": "اسأل بـ worauf: Du wartest auf den Bus.",
      "answer": "Worauf wartest du?",
      "accept": [],
      "why": "شيء غير عاقل مع auf."
     },
     {
      "id": "b2-27-q2",
      "type": "write",
      "prompt": "استخدم darauf قبل مصدر: Ich freue mich auf den Urlaub. (أعدها بمصدر السفر)",
      "answer": "Ich freue mich darauf, in den Urlaub zu fahren.",
      "accept": [],
      "why": "darauf تعلن عن تركيب المصدر."
     },
     {
      "id": "b2-27-q3",
      "type": "write",
      "prompt": "اكتب عن شخص: Ich warte auf meinen Bruder. استبدل الاسم بضمير.",
      "answer": "Ich warte auf ihn.",
      "accept": [],
      "why": "للأشخاص حرف جر + ضمير."
     },
     {
      "id": "b2-27-q4",
      "type": "correct",
      "prompt": "صحح: Womit hast du gesprochen? (المقصود شخص)",
      "answer": "Mit wem hast du gesprochen?",
      "accept": [],
      "why": "للسؤال عن شخص mit wem."
     },
     {
      "id": "b2-27-q5",
      "type": "write",
      "prompt": "استخدم davon: Er träumt von einer eigenen Firma. أعدها بجملة dass.",
      "answer": "Er träumt davon, dass er eine eigene Firma gründet.",
      "accept": [],
      "why": "davon قبل جملة dass."
     },
     {
      "id": "b2-27-q6",
      "type": "fill",
      "prompt": "أكمل: ___ denkst du gerade? – An die Prüfung.",
      "answer": "Woran",
      "accept": [],
      "why": "denken an لشيء تصبح woran."
     }
    ]
   },
   {
    "id": "b2-28",
    "level": "B2",
    "order": 28,
    "source": "DW B2 follow-on – Satzbau und Konnektoren",
    "title": "أنواع الروابط وموضع الفعل",
    "explanation": "روابط التنسيق und/aber/denn/sondern/or لا تغير موضع الفعل. الروابط الفرعية weil/dass/obwohl ترسل الفعل للآخر. الظروف الرابطة deshalb/trotzdem/dann تحتل أول الجملة فييجي الفعل ثانيًا. في الجملة الفرعية مع modal في التام بييجي الفعل المساعد قبل الـmodalين: weil er hat kommen müssen. ولو بدأت بجملة فرعية، الرئيسية تبدأ بالفعل.",
    "examples": [
     {
      "de": "Er war krank, deshalb blieb er zu Hause.",
      "ar": "كان عيان، عشان كده قعد في البيت."
     },
     {
      "de": "Weil er früh aufstehen musste, ging er zeitig ins Bett.",
      "ar": "لأنه كان لازم يصحى بدري نام بدري."
     }
    ],
    "questions": [
     {
      "id": "b2-28-q1",
      "type": "write",
      "prompt": "اربط بـ deshalb: Es ist spät. Wir gehen nach Hause.",
      "answer": "Es ist spät, deshalb gehen wir nach Hause.",
      "accept": [],
      "why": "deshalb ظرف رابط فالفعل بعدها."
     },
     {
      "id": "b2-28-q2",
      "type": "write",
      "prompt": "ابدأ بجملة weil: Er kam nicht, weil er krank war.",
      "answer": "Weil er krank war, kam er nicht.",
      "accept": [],
      "why": "بعد الفرعية تبدأ الرئيسية بالفعل."
     },
     {
      "id": "b2-28-q3",
      "type": "write",
      "prompt": "اكتب فرعية بـ modal تام: ...لأنه كان لازم يمشي بدري. (weil / früh gehen müssen)",
      "answer": "..., weil er früh hat gehen müssen.",
      "accept": [
       "..., weil er früh gehen musste."
      ],
      "why": "في التام مع modal: hat + مصدر + مصدر modal."
     },
     {
      "id": "b2-28-q4",
      "type": "correct",
      "prompt": "صحح: Er lernt Deutsch, aber er hat wenig Zeit hat.",
      "answer": "Er lernt Deutsch, aber er hat wenig Zeit.",
      "accept": [],
      "why": "aber لا ترسل الفعل للآخر."
     },
     {
      "id": "b2-28-q5",
      "type": "order",
      "prompt": "رتب: trotzdem / er / weiter / arbeitete / müde / war / er / ,",
      "answer": "Er war müde, trotzdem arbeitete er weiter.",
      "accept": [],
      "why": "trotzdem أول الجملة الثانية والفعل بعدها."
     },
     {
      "id": "b2-28-q6",
      "type": "fill",
      "prompt": "أكمل: Sie wollte kommen, ___ sie hatte keine Zeit. (لكن كرابط تنسيق)",
      "answer": "aber",
      "accept": [],
      "why": "aber رابط تنسيق."
     }
    ]
   }
  ]
 },
 "gateQuestions": {
  "A1": [
   {
    "accept": [],
    "answer": "Ich arbeite im E-Commerce und wohne in Saudi-Arabien.",
    "id": "gate-a1-01",
    "prompt": "اكتب بالألماني: أنا أعمل في التجارة الإلكترونية وأسكن في السعودية.",
    "type": "write",
    "why": "الفعل في المكان التاني في الجملتين."
   },
   {
    "accept": [],
    "answer": "Ich trinke einen Kaffee.",
    "id": "gate-a1-02",
    "prompt": "صحح: Ich trinke ein Kaffee.",
    "type": "correct",
    "why": "Kaffee مذكر وفي Akkusativ يبقى einen."
   },
   {
    "accept": [],
    "answer": "Ich stehe um sieben Uhr auf.",
    "id": "gate-a1-03",
    "prompt": "رتّب: auf / ich / um sieben Uhr / stehe",
    "type": "order",
    "why": "الفعل المنفصل aufstehen بيروح آخره auf."
   },
   {
    "accept": [],
    "answer": "Wo wohnst du?",
    "id": "gate-a1-04",
    "prompt": "اكتب سؤال: أين تسكن؟",
    "type": "write",
    "why": "Wo للسؤال عن المكان الثابت."
   },
   {
    "accept": [],
    "answer": "Das ist mein Handy.",
    "id": "gate-a1-05",
    "prompt": "صحح: Das ist meine Handy.",
    "type": "correct",
    "why": "Handy محايد das، فالملكية mein."
   },
   {
    "accept": [],
    "answer": "Ich habe kein Auto.",
    "id": "gate-a1-06",
    "prompt": "اكتب: أنا لا أملك سيارة.",
    "type": "write",
    "why": "نفي الاسم بـ kein، وAuto محايد."
   },
   {
    "accept": [],
    "answer": "mit",
    "id": "gate-a1-07",
    "prompt": "املأ: Ich fahre ___ dem Bus zur Arbeit.",
    "type": "fill",
    "why": "mit بتاخد Dativ: mit dem Bus."
   },
   {
    "accept": [
     "Ich möchte einen Kaffee bitte."
    ],
    "answer": "Ich möchte einen Kaffee, bitte.",
    "id": "gate-a1-08",
    "prompt": "اكتب: أريد قهوة من فضلك.",
    "type": "write",
    "why": "möchte + Akkusativ."
   },
   {
    "accept": [],
    "answer": "Gestern habe ich gearbeitet.",
    "id": "gate-a1-09",
    "prompt": "صحح: Gestern ich habe gearbeitet.",
    "type": "correct",
    "why": "بعد ظرف الزمان الفعل يفضل في المكان التاني."
   },
   {
    "accept": [],
    "answer": "Sprichst du Arabisch?",
    "id": "gate-a1-10",
    "prompt": "اكتب: هل تتكلم العربية؟",
    "type": "write",
    "why": "سؤال نعم/لا بيبدأ بالفعل."
   }
  ],
  "A2": [
   {
    "accept": [],
    "answer": "Ich bin zu Hause geblieben, weil ich krank war.",
    "id": "gate-a2-01",
    "prompt": "اكتب: بقيت في البيت لأنني كنت مريضًا.",
    "type": "write",
    "why": "weil بتبعت الفعل لآخر الجملة."
   },
   {
    "accept": [],
    "answer": "Ich bin gestern nach Hause gegangen.",
    "id": "gate-a2-02",
    "prompt": "صحح: Ich habe gestern nach Hause gegangen.",
    "type": "correct",
    "why": "gehen بياخد sein في Perfekt."
   },
   {
    "accept": [
     "Ich lerne Deutsch, damit ich in Deutschland arbeiten kann."
    ],
    "answer": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
    "id": "gate-a2-03",
    "prompt": "اكتب: أتعلم الألمانية لكي أعمل في ألمانيا.",
    "type": "write",
    "why": "um...zu لما الفاعل واحد."
   },
   {
    "accept": [],
    "answer": "dem",
    "id": "gate-a2-04",
    "prompt": "املأ: Das Buch liegt auf ___ Tisch. (der Tisch)",
    "type": "fill",
    "why": "مكان ثابت مع auf يبقى Dativ."
   },
   {
    "accept": [],
    "answer": "Ich freue mich nicht über deinen Besuch.",
    "id": "gate-a2-05",
    "prompt": "صحح: Ich freue mich über deinen Besuch nicht.",
    "type": "correct",
    "why": "nicht بتيجي قبل حرف الجر الثابت مع الفعل."
   },
   {
    "accept": [],
    "answer": "Der Mann, der hier wohnt, arbeitet mit mir.",
    "id": "gate-a2-06",
    "prompt": "اكتب: الرجل الذي يسكن هنا يعمل معي.",
    "type": "write",
    "why": "ضمير الوصل للمذكر الفاعل der."
   },
   {
    "accept": [
     "Könntest du mir helfen?"
    ],
    "answer": "Könnten Sie mir helfen?",
    "id": "gate-a2-07",
    "prompt": "اكتب بأدب: هل يمكن أن تساعدني؟",
    "type": "write",
    "why": "Konjunktiv II للأدب، وhelfen بتاخد Dativ."
   },
   {
    "accept": [],
    "answer": "Obwohl es regnet, gehe ich zur Arbeit.",
    "id": "gate-a2-08",
    "prompt": "صحح: Obwohl es regnet, aber ich gehe zur Arbeit.",
    "type": "correct",
    "why": "ما بنجمعش obwohl مع aber في نفس الجملة."
   },
   {
    "accept": [],
    "answer": "für",
    "id": "gate-a2-09",
    "prompt": "املأ: Ich interessiere mich ___ Musik.",
    "type": "fill",
    "why": "sich interessieren für ثابتة."
   },
   {
    "accept": [
     "Morgen werde ich nach Ägypten fahren."
    ],
    "answer": "Ich werde morgen nach Ägypten fahren.",
    "id": "gate-a2-10",
    "prompt": "اكتب: سأسافر غدًا إلى مصر.",
    "type": "write",
    "why": "werden + مصدر في الآخر للمستقبل."
   }
  ],
  "B1": [
   {
    "accept": [
     "Nachdem ich mit der Arbeit fertig war, bin ich nach Hause gegangen."
    ],
    "answer": "Nachdem ich die Arbeit beendet hatte, bin ich nach Hause gegangen.",
    "id": "gate-b1-01",
    "prompt": "اكتب: بعد أن انتهيت من العمل، ذهبت إلى البيت.",
    "type": "write",
    "why": "nachdem مع حدث أسبق بياخد Plusquamperfekt غالبًا."
   },
   {
    "accept": [],
    "answer": "Das Auto wurde von mir repariert.",
    "id": "gate-b1-02",
    "prompt": "صحح: Das Auto wurde von mir repariert worden.",
    "type": "correct",
    "why": "المبني للمجهول في الماضي: wurde + Partizip II."
   },
   {
    "accept": [],
    "answer": "Wenn ich Zeit gehabt hätte, hätte ich dir geholfen.",
    "id": "gate-b1-03",
    "prompt": "اكتب: لو كان عندي وقت، كنت ساعدتك.",
    "type": "write",
    "why": "شرط غير حقيقي في الماضي بـ hätte."
   },
   {
    "accept": [],
    "answer": "des",
    "id": "gate-b1-04",
    "prompt": "املأ: Wegen ___ Wetters bleiben wir zu Hause. (das Wetter)",
    "type": "fill",
    "why": "wegen بتاخد Genitiv."
   },
   {
    "accept": [],
    "answer": "Ich habe ein neues Handy gekauft.",
    "id": "gate-b1-05",
    "prompt": "صحح: Ich habe einen neuen Handy gekauft.",
    "type": "correct",
    "why": "Handy محايد، نهاية الصفة في Akkusativ هي -es."
   },
   {
    "accept": [
     "Je mehr ich lerne, umso leichter wird Deutsch."
    ],
    "answer": "Je mehr ich lerne, desto leichter wird Deutsch.",
    "id": "gate-b1-06",
    "prompt": "اكتب: كلما تعلمت أكثر، أصبحت الألمانية أسهل.",
    "type": "write",
    "why": "je...desto للمقارنة المتزايدة."
   },
   {
    "accept": [
     "Anstatt zu schlafen, lerne ich."
    ],
    "answer": "Statt zu schlafen, lerne ich.",
    "id": "gate-b1-07",
    "prompt": "اكتب: بدلًا من أن أنام، أذاكر.",
    "type": "write",
    "why": "statt...zu لما الفاعل واحد."
   },
   {
    "accept": [],
    "answer": "dem",
    "id": "gate-b1-08",
    "prompt": "املأ: Der Kollege, mit ___ ich arbeite, ist nett. (der Kollege)",
    "type": "fill",
    "why": "mit بتاخد Dativ في جملة الوصل."
   },
   {
    "accept": [
     "Gestern habe ich mein Auto reparieren lassen."
    ],
    "answer": "Ich habe mein Auto gestern reparieren lassen.",
    "id": "gate-b1-09",
    "prompt": "صحح: Ich lasse mein Auto reparieren gestern.",
    "type": "correct",
    "why": "lassen في Perfekt بيبقى مصدر مزدوج في الآخر."
   },
   {
    "accept": [
     "Nicht nur lerne ich Deutsch, sondern ich arbeite auch."
    ],
    "answer": "Ich lerne nicht nur Deutsch, sondern ich arbeite auch.",
    "id": "gate-b1-10",
    "prompt": "اكتب: ليس فقط أتعلم الألمانية، بل أعمل أيضًا.",
    "type": "write",
    "why": "nicht nur...sondern auch."
   }
  ],
  "B2": [
   {
    "accept": [],
    "answer": "Er sagte, er habe keine Zeit.",
    "id": "gate-b2-01",
    "prompt": "انقل الكلام: Er sagte: „Ich habe keine Zeit.“",
    "type": "write",
    "why": "Konjunktiv I في الكلام المنقول: habe."
   },
   {
    "accept": [],
    "answer": "Das Problem lässt sich nicht lösen.",
    "id": "gate-b2-02",
    "prompt": "صحح: Das Problem lässt sich nicht lösen können.",
    "type": "correct",
    "why": "sich lassen + مصدر بيعبر عن الإمكانية لوحده."
   },
   {
    "accept": [
     "Wegen der gestiegenen Preise sank die Nachfrage."
    ],
    "answer": "Aufgrund der gestiegenen Preise sank die Nachfrage.",
    "id": "gate-b2-03",
    "prompt": "اكتب بأسلوب اسمي: لأن الأسعار ارتفعت، قل الطلب.",
    "type": "write",
    "why": "aufgrund + Genitiv وأسلوب اسمي رسمي."
   },
   {
    "accept": [],
    "answer": "der",
    "id": "gate-b2-04",
    "prompt": "املأ: Angesichts ___ Lage müssen wir handeln. (die Lage)",
    "type": "fill",
    "why": "angesichts بتاخد Genitiv."
   },
   {
    "accept": [
     "Er tut so, als wüsste er alles."
    ],
    "answer": "Er tut so, als ob er alles wüsste.",
    "id": "gate-b2-05",
    "prompt": "صحح: Er tut so, als ob er alles weiß.",
    "type": "correct",
    "why": "als ob بياخد Konjunktiv II."
   },
   {
    "accept": [],
    "answer": "Das vom Staat finanzierte Projekt war erfolgreich.",
    "id": "gate-b2-06",
    "prompt": "اكتب: المشروع الذي تم تمويله من الدولة نجح.",
    "type": "write",
    "why": "اسم مفعول كصفة قبل الاسم: finanzierte."
   },
   {
    "accept": [],
    "answer": "Weder der Chef noch das Team war bereit.",
    "id": "gate-b2-07",
    "prompt": "اكتب: لا المدير ولا الفريق كان مستعدًا.",
    "type": "write",
    "why": "weder...noch للنفي المزدوج."
   },
   {
    "accept": [],
    "answer": "haben",
    "id": "gate-b2-08",
    "prompt": "املأ: Er muss den Bericht schon geschrieben ___ . (استنتاج)",
    "type": "fill",
    "why": "muss + Partizip II + haben لاستنتاج عن الماضي."
   },
   {
    "accept": [],
    "answer": "Trotz des Regens fand das Spiel statt.",
    "id": "gate-b2-09",
    "prompt": "صحح: Trotz dem Regen fand das Spiel statt.",
    "type": "correct",
    "why": "trotz بتاخد Genitiv في الألمانية الفصيحة."
   },
   {
    "accept": [
     "Je besser die Vorbereitung, desto weniger Fehler gibt es."
    ],
    "answer": "Je besser die Vorbereitung ist, desto weniger Fehler gibt es.",
    "id": "gate-b2-10",
    "prompt": "اكتب: كلما كان التحضير أفضل، قلت الأخطاء.",
    "type": "write",
    "why": "je...desto مع مقارنة."
   }
  ]
 }
};
