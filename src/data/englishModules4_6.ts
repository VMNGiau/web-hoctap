import type { Chapter } from '../types/course'

export const englishModules4to6: Chapter[] = [
  /* ------------------------------------------------------------------------ */
  /* MODULE 4: UNITS 7 & 8 + REVIEW 7–8                                       */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m4',
    number: 'Module 4 (Units 7–8)',
    title: 'Activities, Hobbies & Interests',
    description:
      'Present Simple vs Continuous, V+to-V vs V-ing, tính từ tính cách trái nghĩa, Past Simple & Past Continuous (when/while) và Review 7–8.',
    lessons: [
      {
        id: 'eng-u7',
        title: 'Unit 7: Activities',
        duration: '20 phút',
        subtitle: 'Daily Activities, Personality Opposites & Infinitive vs Gerund',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 7,
              title: 'Activities',
              pages: 'Trang 72–78',
              warmUp:
                'Phân biệt hoạt động thường ngày và kế hoạch/việc đang làm; nắm vững động từ theo sau bởi to-V (Infinitive) hay V-ing (Gerund) và 10 cặp tính từ tính cách trái nghĩa.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Daily Activities',
                  items: [
                    { word: 'wash the dishes', pos: 'v-phr', meaning: 'rửa bát đĩa', example: 'I wash the dishes after dinner.', emoji: '🍽️' },
                    { word: 'make the bed', pos: 'v-phr', meaning: 'dọn giường', example: 'Make the bed every morning.', emoji: '🛏️' },
                    { word: 'iron the clothes', pos: 'v-phr', meaning: 'ủi / là quần áo', example: 'She is ironing her uniform.', emoji: '👔' },
                    { word: 'do homework', pos: 'v-phr', meaning: 'làm bài tập về nhà', example: 'Students should do homework on time.', emoji: '📚' },
                    { word: 'make a cake', pos: 'v-phr', meaning: 'làm bánh ngọt', example: 'Mom is making a birthday cake.', emoji: '🎂' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Personality Opposites',
                  items: [
                    { word: 'kind ↔ unkind', pos: 'adj', meaning: 'tốt bụng ↔ không tử tế', example: 'Our neighbor is very kind.', emoji: '💛' },
                    { word: 'polite ↔ rude', pos: 'adj', meaning: 'lịch sự ↔ thô lỗ', example: 'Always be polite to customers.', emoji: '🙏' },
                    { word: 'confident ↔ shy', pos: 'adj', meaning: 'tự tin ↔ nhút nhát', example: 'She is confident in presentations.', emoji: '✨' },
                    { word: 'optimistic ↔ pessimistic', pos: 'adj', meaning: 'lạc quan ↔ bi quan', example: 'Stay optimistic about the future.', emoji: '🌈' },
                    { word: 'hard-working ↔ lazy', pos: 'adj', meaning: 'chăm chỉ ↔ lười biếng', example: 'Hard-working students succeed.', emoji: '💼' },
                    { word: 'generous ↔ mean', pos: 'adj', meaning: 'hào phóng ↔ keo kiệt', example: 'He is generous with his time.', emoji: '🎁' },
                    { word: 'patient ↔ impatient', pos: 'adj', meaning: 'kiên nhẫn ↔ thiếu kiên nhẫn', example: 'Teachers need to be patient.', emoji: '🧘' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Verb + Infinitive (to-V) vs Gerund (V-ing)',
                  summary:
                    'Một số động từ đi với to-V, một số đi với V-ing, và một số dùng được cả hai.',
                  table: {
                    headers: ['Nhóm động từ', 'Động từ thường gặp', 'Ví dụ'],
                    rows: [
                      ['V + to-V', 'want, decide, hope, plan, promise, agree, refuse, learn', 'She decided to study in Dalat.'],
                      ['V + V-ing', 'enjoy, avoid, finish, mind, suggest, keep, practice', 'Do you mind opening the window?'],
                      ['V + to-V / V-ing', 'like, love, hate, start, begin, prefer', 'I love reading / to read books.'],
                    ],
                  },
                  notes: [
                    'Sau giới từ (in, on, at, about, of, for...) luôn dùng V-ing: interested in learning, good at cooking.',
                    'Would like / Would love + to-V (khác với like/love + V-ing).',
                  ],
                },
              ],
              reading: {
                title: 'Reading: Susan’s Letter from Dalat City',
                paragraphs: [
                  'Dear Mom and Dad, I am writing this letter from Dalat! I arrived here two days ago and I am staying at a cozy homestay near Xuan Huong Lake. Right now, it is raining lightly outside, and I am drinking a cup of hot artichoke tea.',
                  'The people here are so polite, patient, and kind. Tomorrow, my classmates and I plan to visit the Flower Garden and Langbiang Mountain. I promise to bring back some fresh strawberries and jam for you!',
                ],
                questions: [
                  {
                    prompt: 'Where is Susan staying in Dalat?',
                    options: ['At a five-star hotel', 'At a cozy homestay near Xuan Huong Lake', 'With her relatives', 'In a tent'],
                    answer: 1,
                    explain: '"staying at a cozy homestay near Xuan Huong Lake".',
                  },
                  {
                    prompt: 'What does Susan promise to bring back for her parents?',
                    options: ['Coffee and flowers', 'Artichoke tea', 'Fresh strawberries and jam', 'Warm clothes'],
                    answer: 2,
                    explain: '"I promise to bring back some fresh strawberries and jam".',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Nói về tính cách & thói quen',
                phrases: [
                  { en: 'What is your best friend like? — He is funny, honest, and hard-working.', vi: 'Bạn thân của bạn tính cách thế nào? — Cậu ấy hài hước, thật thà và chăm chỉ.' },
                  { en: 'I enjoy washing the dishes while listening to podcasts.', vi: 'Mình thích rửa bát trong lúc nghe podcast.' },
                  { en: 'We plan to finish the project before Friday.', vi: 'Chúng mình dự định hoàn thành dự án trước thứ Sáu.' },
                ],
                writingPrompt: 'Viết 4 câu về một người bạn thân (tính cách và những việc bạn ấy thích/dự định làm).',
                sample:
                  'My best friend Linh is very kind, patient, and optimistic. She enjoys helping classmates with English homework. Next month, she plans to join an English speaking club at our college.',
              },
              drills: [
                {
                  prompt: 'Would you mind ___ down the music? I’m studying.',
                  options: ['turn', 'to turn', 'turning', 'turned'],
                  answer: 2,
                  explain: 'Sau "mind" dùng V-ing (turning).',
                },
                {
                  prompt: 'They decided ___ to Da Nang for their summer holiday.',
                  options: ['going', 'to go', 'go', 'went'],
                  answer: 1,
                  explain: 'Sau "decide" dùng to-V (to go).',
                },
                {
                  prompt: 'Từ nào trái nghĩa với "generous" (hào phóng)?',
                  options: ['polite', 'mean', 'patient', 'optimistic'],
                  answer: 1,
                  explain: 'generous (hào phóng) ↔ mean (keo kiệt, ích kỷ).',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u8',
        title: 'Unit 8: Hobbies and Interests',
        duration: '20 phút',
        subtitle: 'Past Simple vs Past Continuous (when / while) & Sports',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 8,
              title: 'Hobbies and Interests',
              pages: 'Trang 79–84',
              warmUp:
                'Phân biệt sở thích & lĩnh vực quan tâm; kết hợp thì Quá khứ đơn và Quá khứ tiếp diễn với when / while để kể lại sự việc bị gián đoạn.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Hobbies & Interests',
                  items: [
                    { word: 'collect stamps', pos: 'v-phr', meaning: 'sưu tầm tem (collecting)', example: 'My grandfather used to collect stamps.', emoji: '📮' },
                    { word: 'plant flowers', pos: 'v-phr', meaning: 'trồng hoa (gardening)', example: 'She enjoys planting flowers on the balcony.', emoji: '🌷' },
                    { word: 'take photos', pos: 'v-phr', meaning: 'chụp ảnh (photography)', example: 'Photography is a creative hobby.', emoji: '📷' },
                    { word: 'learn a language', pos: 'v-phr', meaning: 'học ngoại ngữ (languages)', example: 'He is learning Japanese in his free time.', emoji: '🗣️' },
                    { word: 'go to a concert', pos: 'v-phr', meaning: 'đi xem hòa nhạc (music)', example: 'We went to a rock concert last night.', emoji: '🎵' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Sports (Play / Do / Go)',
                  items: [
                    { word: 'play baseball / golf / table tennis', pos: 'v-phr', meaning: 'chơi bóng chày / golf / bóng bàn', example: 'Do you play table tennis?', emoji: '🏓' },
                    { word: 'go cycling / swimming / surfing', pos: 'v-phr', meaning: 'đi đạp xe / bơi / lướt sóng', example: 'They went cycling along the river.', emoji: '🚴' },
                    { word: 'do judo / aerobics / weightlifting', pos: 'v-phr', meaning: 'tập judo / thể dục nhịp điệu / cử tạ', example: 'He does weightlifting at the gym.', emoji: '🏋️' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: 'Past Simple & Past Continuous (when / while)',
                  summary:
                    'Quá khứ tiếp diễn (S + was/were + V-ing) diễn tả hành động ĐANG xảy ra tại một thời điểm trong quá khứ hoặc làm nền cho một hành động khác (Quá khứ đơn) xen vào.',
                  table: {
                    headers: ['Trường hợp', 'Cấu trúc', 'Ví dụ'],
                    rows: [
                      ['Đang xảy ra thì có việc xen vào', 'S + was/were + V-ing + WHEN + S + V2/ed', 'I was reading a book when the phone rang.'],
                      ['Hai việc song song cùng lúc', 'WHILE + S + was/were + V-ing, S + was/were + V-ing', 'While Mom was cooking, Dad was watering the flowers.'],
                      ['Thời điểm cụ thể quá khứ', 'at 8 p.m. yesterday / at that time', 'At 8 p.m. last night, we were watching a movie.'],
                    ],
                  },
                },
              ],
              reading: {
                title: 'Reading: What Is a Hobby?',
                paragraphs: [
                  'A hobby is an activity that people do regularly for pleasure during their free time, rather than for money. Common hobbies include reading, gardening, collecting stamps or coins, photography, and playing sports.',
                  'Having a hobby brings many benefits: it helps reduce stress after school or work, develops creativity, and allows you to meet new friends who share the same interests.',
                ],
                questions: [
                  {
                    prompt: 'Theo bài đọc, người ta làm sở thích (hobby) vì mục đích gì?',
                    options: ['Only to earn money', 'For pleasure in their free time', 'Because teachers force them', 'Only on holidays'],
                    answer: 1,
                    explain: '"for pleasure during their free time, rather than for money".',
                  },
                  {
                    prompt: 'Phát biểu: "Hobbies can help you reduce stress and make new friends."',
                    options: ['True (Đúng)', 'False (Sai)', 'Not Given (Không có thông tin)'],
                    answer: 0,
                    explain: 'Đoạn 2 khẳng định rõ cả hai lợi ích này.',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Kể tình huống khi đang làm việc gì đó',
                phrases: [
                  { en: 'What were you doing at 9 p.m. yesterday? — I was surfing the internet.', vi: 'Tối qua lúc 9 giờ bạn đang làm gì? — Mình đang lướt mạng.' },
                  { en: 'While I was walking to school, it suddenly started to rain.', vi: 'Trong khi mình đang đi bộ tới trường thì trời bỗng đổ mưa.' },
                ],
                writingPrompt: 'Viết 3–4 câu về sở thích của bạn và một kỷ niệm liên quan (dùng when hoặc while).',
                sample:
                  'My favorite hobby is photography. Last month, while I was taking photos in the park, I met an old classmate from high school. We talked for an hour and took many great pictures together.',
              },
              drills: [
                {
                  prompt: 'When the teacher entered the room, the students ___ loudly.',
                  options: ['talk', 'talked', 'were talking', 'are talking'],
                  answer: 2,
                  explain: 'Hành động đang diễn ra làm nền khi giáo viên bước vào → were talking.',
                },
                {
                  prompt: 'While she ___ dinner, she accidentally cut her finger.',
                  options: ['cooked', 'was cooking', 'cooks', 'is cooking'],
                  answer: 1,
                  explain: 'Sau "while" chỉ hành động đang kéo dài → was cooking.',
                },
                {
                  prompt: 'My brother ___ judo every Tuesday and Thursday.',
                  options: ['plays', 'goes', 'does', 'makes'],
                  answer: 2,
                  explain: 'Judo (môn võ) đi với động từ DO → does.',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r78',
        title: 'Review & Expansion: Units 7 & 8',
        duration: '15 phút',
        subtitle: 'Past Continuous, James Grant Shark Story & Infinitive vs Gerund (Trang 85–87)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion — Units 7 & 8',
              pages: 'Trang 85–87',
              covers: 'Drills A–G: Past Simple vs Past Continuous (câu chuyện cá mập của James Grant), V+to-V vs V-ing và bài đọc Gatwick virtual shop.',
              drills: [
                {
                  section: 'Drills A–D: Past Simple vs Past Continuous (James Grant Story)',
                  instruction: 'Chọn thì đúng để hoàn thành câu chuyện.',
                  items: [
                    {
                      prompt: 'James Grant ___ in the sea in New Zealand when a shark attacked him.',
                      options: ['swam', 'was swimming', 'is swimming', 'swims'],
                      answer: 1,
                      explain: 'Đang bơi (nền) thì bị cá mập tấn công (xen vào) → was swimming.',
                    },
                    {
                      prompt: 'While he was trying to escape, he ___ the shark on the nose.',
                      options: ['hits', 'was hitting', 'hit', 'hitting'],
                      answer: 2,
                      explain: 'Hành động ngắn xen vào khi đang cố thoát → Quá khứ đơn (hit).',
                    },
                  ],
                },
                {
                  section: 'Drills E–G: Infinitive vs Gerund & Virtual Shop',
                  instruction: 'Chọn dạng động từ đúng (to-V hoặc V-ing).',
                  items: [
                    {
                      prompt: 'Shoppers at Gatwick Airport enjoy ___ products with their smartphones.',
                      options: ['scan', 'to scan', 'scanning', 'scanned'],
                      answer: 2,
                      explain: 'Sau "enjoy" luôn dùng V-ing (scanning).',
                    },
                    {
                      prompt: 'I hope ___ a digital camera before my vacation.',
                      options: ['buy', 'to buy', 'buying', 'bought'],
                      answer: 1,
                      explain: 'Sau "hope" dùng to-V (to buy).',
                    },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q-eng-m4-1',
        question: 'I ___ a shower when the lights went out.',
        options: ['took', 'was taking', 'take', 'am taking'],
        correctIndex: 1,
        explanation: 'Hành động đang diễn ra trong quá khứ thì mất điện → was taking.',
      },
      {
        id: 'q-eng-m4-2',
        question: 'She suggested ___ to the cinema instead of staying at home.',
        options: ['go', 'to go', 'going', 'went'],
        correctIndex: 2,
        explanation: 'Sau suggest + V-ing (going).',
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* MODULE 5: UNITS 9 & 10 + REVIEW 9–10                                     */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m5',
    number: 'Module 5 (Units 9–10)',
    title: 'Future Plans, Appearance & Personality',
    description:
      'Will vs Going to, lượng từ (a little/a few/much/many/a lot of), so sánh hơn/nhất, as...as, từ đồng nghĩa tính cách và Review 9–10.',
    lessons: [
      {
        id: 'eng-u9',
        title: 'Unit 9: Future Plans',
        duration: '20 phút',
        subtitle: 'Celebrations, Will vs Be Going To & Quantifiers',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 9,
              title: 'Future Plans',
              pages: 'Trang 88–94',
              warmUp:
                'Nói về kế hoạch tương lai và lễ hội; phân biệt Will (quyết định tức thời / dự đoán không căn cứ) và Be going to (kế hoạch có sẵn / dự đoán có dấu hiệu).',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Celebrations & Festivals',
                  items: [
                    { word: 'put up decorations', pos: 'v-phr', meaning: 'treo đồ trang trí', example: 'We are going to put up decorations tomorrow.', emoji: '🎊' },
                    { word: 'set off fireworks', pos: 'v-phr', meaning: 'đốt pháo hoa', example: 'Cities set off fireworks on New Year’s Eve.', emoji: '🎆' },
                    { word: 'exchange presents', pos: 'v-phr', meaning: 'trao đổi quà tặng', example: 'Friends exchange presents at Christmas.', emoji: '🎁' },
                    { word: 'watch a parade', pos: 'v-phr', meaning: 'xem diễu hành', example: 'Thousands of people watched the parade.', emoji: '🎺' },
                    { word: 'stay up late', pos: 'v-phr', meaning: 'thức khuya', example: 'Children stay up late on New Year’s Eve.', emoji: '🌙' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Describing Places',
                  items: [
                    { word: 'clean ↔ polluted', pos: 'adj', meaning: 'sạch sẽ ↔ ô nhiễm', example: 'The countryside is clean, not polluted.', emoji: '🌿' },
                    { word: 'safe ↔ dangerous', pos: 'adj', meaning: 'an toàn ↔ nguy hiểm', example: 'This neighborhood is very safe at night.', emoji: '🛡️' },
                    { word: 'modern ↔ old', pos: 'adj', meaning: 'hiện đại ↔ cổ kính / cũ', example: 'Singapore is a modern city.', emoji: '🏙️' },
                    { word: 'relaxing ↔ stressful', pos: 'adj', meaning: 'thư giãn ↔ căng thẳng', example: 'A beach holiday is relaxing.', emoji: '😌' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Will vs Be Going To',
                  summary: 'Cả hai đều nói về tương lai và đi với V nguyên mẫu.',
                  table: {
                    headers: ['Tiêu chí', 'Will + V', 'am / is / are + going to + V'],
                    rows: [
                      ['Quyết định', 'Tức thời ngay lúc nói: "Wait, I’ll help you."', 'Kế hoạch đã lên từ trước: "I’m going to visit Hue next week."'],
                      ['Dự đoán', 'Theo cảm nghĩ (I think, probably): "It will be fun."', 'Có bằng chứng rõ ràng: "Look at the dark clouds! It’s going to rain."'],
                      ['Lời hứa / Đề nghị', 'Dùng Will: "I’ll call you tonight."', 'Không dùng cho lời hứa tự phát'],
                    ],
                  },
                },
                {
                  title: '2. Quantifiers: a little, a few, much, many, a lot of',
                  summary: 'Chọn lượng từ đúng theo danh từ đếm được (C) hay không đếm được (U).',
                  table: {
                    headers: ['Lượng từ', 'Dùng với', 'Ví dụ'],
                    rows: [
                      ['a few / many', 'Danh từ đếm được số nhiều (C)', 'a few friends, many balloons'],
                      ['a little / much', 'Danh từ không đếm được (U)', 'a little sugar, much time'],
                      ['a lot of / lots of', 'Cả đếm được & không đếm được', 'a lot of presents, a lot of traffic'],
                    ],
                  },
                },
              ],
              reading: {
                title: 'Reading: New Year Celebrations Around the World',
                paragraphs: [
                  'People around the world welcome the New Year in different ways. In England, people gather in London to hear Big Ben strike midnight and watch fireworks. In Japan, families eat soba noodles for a long life and visit shrines.',
                  'In Denmark, people jump off chairs at midnight for good luck and throw old plates at their friends’ doors! In Vietnam, families prepare traditional food, clean their houses, and visit relatives during Tet.',
                ],
                questions: [
                  {
                    prompt: 'Why do Japanese families eat soba noodles on New Year’s Eve?',
                    options: ['For good weather', 'For a long life', 'To save money', 'Because it is cheap'],
                    answer: 1,
                    explain: '"eat soba noodles for a long life".',
                  },
                  {
                    prompt: 'In which country do people jump off chairs at midnight?',
                    options: ['England', 'Japan', 'Denmark', 'Vietnam'],
                    answer: 2,
                    explain: '"In Denmark, people jump off chairs at midnight".',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Nói về dự định cuối tuần / năm mới',
                phrases: [
                  { en: 'What are you going to do this weekend? — I’m going to visit my grandparents.', vi: 'Cuối tuần này bạn định làm gì? — Mình định về thăm ông bà.' },
                  { en: 'I forgot my wallet! — Don’t worry, I’ll pay for lunch.', vi: 'Mình quên ví rồi! — Đừng lo, mình sẽ trả tiền bữa trưa.' },
                ],
                writingPrompt: 'Viết 4–5 câu về kế hoạch kỳ nghỉ hoặc Tết sắp tới của bạn (dùng be going to và will).',
                sample:
                  'Next Tet, my family is going to travel to Da Lat for four days. We are going to book a homestay near the center and visit the flower parks. I think the weather will be cool and we will take lots of great photos.',
              },
              drills: [
                {
                  prompt: 'Look at those black clouds! It ___ soon.',
                  options: ['will rain', 'is going to rain', 'rains', 'rained'],
                  answer: 1,
                  explain: 'Có dấu hiệu rõ ràng ("black clouds") → dùng is going to rain.',
                },
                {
                  prompt: '“The phone is ringing.” — “OK, I ___ it.”',
                  options: ['am going to answer', 'will answer', 'answered', 'answer'],
                  answer: 1,
                  explain: 'Quyết định ngay lúc nói → will answer.',
                },
                {
                  prompt: 'We only have ___ time left before the bus leaves.',
                  options: ['a few', 'many', 'a little', 'few'],
                  answer: 2,
                  explain: 'Time (thời gian) không đếm được → dùng a little.',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u10',
        title: 'Unit 10: Appearance and Personality',
        duration: '20 phút',
        subtitle: 'Personality Synonyms, Comparatives, Superlatives & As...As',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 10,
              title: 'Appearance and Personality',
              pages: 'Trang 95–101',
              warmUp:
                'Mở rộng vốn từ tính cách & từ đồng nghĩa; so sánh hơn, so sánh nhất và so sánh ngang bằng (as ... as / not as ... as) để so sánh người và địa điểm.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Personality Adjectives',
                  items: [
                    { word: 'punctual', pos: 'adj', meaning: 'đúng giờ', example: 'She is always punctual for meetings.', emoji: '⏰' },
                    { word: 'outgoing / sociable', pos: 'adj', meaning: 'hướng ngoại / hòa đồng', example: 'An outgoing person makes friends easily.', emoji: '😄' },
                    { word: 'easygoing', pos: 'adj', meaning: 'dễ tính, thoải mái', example: 'Our new manager is very easygoing.', emoji: '😌' },
                    { word: 'bad-tempered / moody', pos: 'adj', meaning: 'nóng tính / thất thường', example: 'He gets bad-tempered when hungry.', emoji: '😡' },
                    { word: 'stingy / disorganized', pos: 'adj', meaning: 'keo kiệt / bừa bộn', example: 'Don’t be disorganized with your files.', emoji: '🗂️' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Synonym Pairs (Cặp đồng nghĩa trong sách)',
                  items: [
                    { word: 'reliable = dependable', pos: 'adj', meaning: 'đáng tin cậy', example: 'Minh is a reliable teammate.', emoji: '🤝' },
                    { word: 'efficient = well-organized', pos: 'adj', meaning: 'làm việc hiệu quả, ngăn nắp', example: 'She is very efficient at work.', emoji: '📋' },
                    { word: 'smart = intelligent', pos: 'adj', meaning: 'thông minh', example: 'That’s a smart solution.', emoji: '🧠' },
                    { word: 'imaginative = creative', pos: 'adj', meaning: 'giàu trí tưởng tượng, sáng tạo', example: 'Designers need to be creative.', emoji: '🎨' },
                    { word: 'thoughtful = considerate', pos: 'adj', meaning: 'chu đáo, ân cần', example: 'It was thoughtful of you to call.', emoji: '💐' },
                    { word: 'lively = energetic', pos: 'adj', meaning: 'hoạt bát, tràn đầy năng lượng', example: 'The kids are very lively today.', emoji: '⚡' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Comparatives & Superlatives (So sánh hơn & So sánh nhất)',
                  summary:
                    'Chia theo tính từ ngắn (1 âm tiết hoặc 2 âm tiết tận cùng -y, -er, -ow, -et) và tính từ dài.',
                  table: {
                    headers: ['Loại tính từ', 'So sánh hơn (+ than)', 'So sánh nhất (the + ...)'],
                    rows: [
                      ['Ngắn (tall, fast, happy)', 'taller / faster / happier than', 'the tallest / the fastest / the happiest'],
                      ['Dài (modern, expensive)', 'more modern / more expensive than', 'the most modern / the most expensive'],
                      ['Bất quy tắc: good / bad / far', 'better / worse / farther than', 'the best / the worst / the farthest'],
                    ],
                  },
                },
                {
                  title: '2. Equality: as + adj + as & not as + adj + as',
                  summary:
                    'So sánh ngang bằng: S1 + be + as + adj + as + S2. So sánh không bằng: S1 + be + not as + adj + as + S2 (kém hơn).',
                  notes: [
                    'Ví dụ: Lagi Town is not as crowded as Ho Chi Minh City.',
                    'Ví dụ: This laptop is as fast as that one.',
                  ],
                },
              ],
              reading: {
                title: 'Reading: My Travel Page — Lagi Town vs Ho Chi Minh City',
                paragraphs: [
                  'Ho Chi Minh City is the largest and busiest city in Vietnam. It has modern shopping malls, tall buildings, and lively nightlife, so life there is exciting—but also noisier and more expensive.',
                  'In contrast, Lagi Town in Binh Thuan is smaller and much quieter. The beaches are cleaner, seafood is cheaper, and the pace of life is more relaxing. Lagi is not as famous as Nha Trang, yet it is one of the best places for a peaceful weekend.',
                ],
                questions: [
                  {
                    prompt: 'According to the text, how is Lagi Town compared to Ho Chi Minh City?',
                    options: [
                      'Lagi is noisier and more expensive.',
                      'Lagi is smaller, quieter, and more relaxing.',
                      'Lagi has taller buildings.',
                      'Lagi is the largest city in Vietnam.',
                    ],
                    answer: 1,
                    explain: 'Bài đọc: "Lagi Town is smaller and much quieter... more relaxing".',
                  },
                  {
                    prompt: 'Which sentence is TRUE according to the passage?',
                    options: [
                      'Lagi is more famous than Nha Trang.',
                      'Seafood in Lagi is cheaper than in Ho Chi Minh City.',
                      'Ho Chi Minh City is quieter than Lagi.',
                      'Lagi has no beaches.',
                    ],
                    answer: 1,
                    explain: '"The beaches are cleaner, seafood is cheaper".',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: So sánh hai thành phố / hai người',
                phrases: [
                  { en: 'Ho Chi Minh City is much more crowded than my hometown.', vi: 'TP.HCM đông đúc hơn quê mình nhiều.' },
                  { en: 'This coffee shop isn’t as quiet as the library.', vi: 'Quán cà phê này không yên tĩnh bằng thư viện.' },
                  { en: 'Who is the most punctual person in your class?', vi: 'Ai là người đúng giờ nhất lớp bạn?' },
                ],
                writingPrompt: 'Viết 4 câu so sánh quê bạn với một thành phố lớn (dùng so sánh hơn, nhất và as...as).',
                sample:
                  'My hometown is much smaller and quieter than Hanoi. The air is cleaner and food is cheaper here. However, Hanoi has the best universities and more modern shopping centers. Life in my hometown is not as stressful as in the capital.',
              },
              drills: [
                {
                  prompt: 'Ho Chi Minh City is ___ than Lagi Town.',
                  options: ['more noisy', 'noisier', 'noisiest', 'as noisy'],
                  answer: 1,
                  explain: 'noisy (2 âm tiết kết thúc bằng -y) → tính từ ngắn → noisier than.',
                },
                {
                  prompt: 'That was ___ movie I have ever watched!',
                  options: ['the worse', 'worst', 'the worst', 'more bad'],
                  answer: 2,
                  explain: 'So sánh nhất của bad là "the worst".',
                },
                {
                  prompt: 'Từ nào đồng nghĩa với "reliable" (đáng tin cậy)?',
                  options: ['moody', 'dependable', 'stingy', 'forgetful'],
                  answer: 1,
                  explain: 'reliable = dependable.',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r910',
        title: 'Review & Expansion: Units 9 & 10',
        duration: '15 phút',
        subtitle: 'Will/Going to, Quantifiers, Comparatives & City Table (Trang 102–107)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion — Units 9 & 10',
              pages: 'Trang 102–107',
              covers: 'Drills A–O: will/won’t, going to, a little/a few, so sánh hơn/nhất và so sánh as...as.',
              drills: [
                {
                  section: 'Drills A–G: Will / Going to & Quantifiers',
                  instruction: 'Chọn đáp án đúng cho tương lai và lượng từ.',
                  items: [
                    {
                      prompt: 'We bought the plane tickets yesterday. We ___ fly to Phu Quoc on Sunday.',
                      options: ['will', 'are going to', 'are', 'were going to'],
                      answer: 1,
                      explain: 'Đã mua vé hôm qua → kế hoạch có sự chuẩn bị trước → are going to.',
                    },
                    {
                      prompt: 'Only ___ students came to the extra class because of the heavy rain.',
                      options: ['a little', 'much', 'a few', 'little'],
                      answer: 2,
                      explain: 'Students đếm được số nhiều → a few.',
                    },
                  ],
                },
                {
                  section: 'Drills H–O: Comparatives, Superlatives & As...As',
                  instruction: 'Hoàn thành câu so sánh đúng cấu trúc.',
                  items: [
                    {
                      prompt: 'Today the weather is ___ it was yesterday.',
                      options: ['not as cold as', 'not colder as', 'as colder as', 'no cold than'],
                      answer: 0,
                      explain: 'Cấu trúc so sánh không bằng: not as + adj + as.',
                    },
                    {
                      prompt: 'Health is ___ than money.',
                      options: ['importanter', 'more important', 'the most important', 'as important'],
                      answer: 1,
                      explain: 'important là tính từ dài + than → more important.',
                    },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q-eng-m5-1',
        question: 'Look at that boy on the bicycle! He ___ fall off!',
        options: ['will', 'is going to', 'falls', 'fell'],
        correctIndex: 1,
        explanation: 'Dự đoán có dấu hiệu trước mắt → is going to.',
      },
      {
        id: 'q-eng-m5-2',
        question: 'This exercise is ___ than the previous one.',
        options: ['easy', 'easier', 'more easy', 'easiest'],
        correctIndex: 1,
        explanation: 'easy → easier than.',
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* MODULE 6: UNITS 11 & 12 + REVIEW 11–12                                   */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m6',
    number: 'Module 6 (Units 11–12)',
    title: 'Technology & Shopping',
    description:
      'Thiết bị & sự cố công nghệ, Present Perfect (for/since/How long), lượng từ đóng gói, Present Perfect vs Past Simple và Review 11–12.',
    lessons: [
      {
        id: 'eng-u11',
        title: 'Unit 11: Technology',
        duration: '20 phút',
        subtitle: 'Devices, Tech Problems & Present Perfect (for / since)',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 11,
              title: 'Technology',
              pages: 'Trang 108–112',
              warmUp:
                'Gọi tên thiết bị và sự cố công nghệ; sử dụng thì Hiện tại hoàn thành (Present Perfect) với for, since và câu hỏi How long...?',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Tech Devices & Problems',
                  items: [
                    { word: 'digital camera / camcorder', pos: 'n', meaning: 'máy ảnh số / máy quay phim', example: 'The lens on my digital camera is scratched.', emoji: '📷' },
                    { word: 'wireless router', pos: 'n', meaning: 'bộ phát Wi-Fi', example: 'Restart the wireless router if the internet drops.', emoji: '📡' },
                    { word: 'photocopier / printer', pos: 'n', meaning: 'máy photocopy / máy in', example: 'The paper is jammed in the printer.', emoji: '🖨️' },
                    { word: 'battery is dead', pos: 'phr', meaning: 'hết pin hoàn toàn', example: 'My phone battery is dead.', emoji: '🪫' },
                    { word: 'screen’s gone blank / crashed', pos: 'phr', meaning: 'màn hình tối đen / bị treo máy', example: 'My laptop crashed before I saved the file.', emoji: '💻' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Internet & Computing Terms',
                  items: [
                    { word: 'web browser', pos: 'n', meaning: 'trình duyệt web', example: 'Update your web browser for safety.', emoji: '🌐' },
                    { word: 'hard disk / monitor', pos: 'n', meaning: 'ổ cứng / màn hình máy tính', example: 'My hard disk is almost full.', emoji: '💽' },
                    { word: 'spam / virus', pos: 'n', meaning: 'thư rác / vi-rút máy tính', example: 'Never open links in spam emails.', emoji: '🦠' },
                    { word: 'firewall / modem', pos: 'n', meaning: 'tường lửa / bộ điều chế mạng', example: 'Turn on the firewall to protect your PC.', emoji: '🧱' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: 'Present Perfect: S + have / has + V3/ed (with for / since)',
                  summary:
                    'Diễn tả hành động bắt đầu trong quá khứ và còn kéo dài tới hiện tại, hoặc trải nghiệm cho đến nay.',
                  table: {
                    headers: ['Từ khóa', 'Cách dùng', 'Ví dụ'],
                    rows: [
                      ['FOR + khoảng thời gian', 'for 2 years, for 30 minutes, for a long time', 'I have had this laptop for three years.'],
                      ['SINCE + mốc thời gian', 'since 2021, since Monday, since I was a child', 'She has worked here since 2022.'],
                      ['How long...?', 'Hỏi khoảng thời gian kéo dài tới hiện tại', 'How long have you owned your smartphone?'],
                    ],
                  },
                },
              ],
              reading: {
                title: 'Reading: The Rise of Digital Media',
                paragraphs: [
                  'Over the past twenty years, digital media has completely changed how people communicate, learn, and shop. Instead of buying paper newspapers or DVDs, millions of users now read news online, stream videos, and attend video classes on laptops and tablets.',
                  'However, digital devices also bring challenges such as spam emails, computer viruses, and privacy risks. Installing a reliable antivirus program and a strong firewall is essential for every internet user.',
                ],
                questions: [
                  {
                    prompt: 'How has digital media changed people’s habits?',
                    options: [
                      'People buy more DVDs than before.',
                      'People read news online and stream videos on laptops/tablets.',
                      'People stopped using the internet.',
                      'Newspapers became more popular.',
                    ],
                    answer: 1,
                    explain: '"read news online, stream videos, and attend video classes on laptops and tablets".',
                  },
                  {
                    prompt: 'Phát biểu: "A firewall and antivirus program help protect users from viruses."',
                    options: ['True (Đúng)', 'False (Sai)', 'Not Given (Không có thông tin)'],
                    answer: 0,
                    explain: 'Đoạn 2 nêu rõ: "Installing a reliable antivirus program and a strong firewall is essential".',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Báo lỗi thiết bị & Hỏi thời gian sử dụng',
                phrases: [
                  { en: 'What’s wrong with the printer? — The paper is jammed again.', vi: 'Máy in bị làm sao vậy? — Giấy lại bị kẹt rồi.' },
                  { en: 'How long have you had this tablet? — For about two years.', vi: 'Bạn dùng chiếc máy tính bảng này bao lâu rồi? — Khoảng 2 năm.' },
                ],
                writingPrompt: 'Viết 4 câu về một thiết bị công nghệ bạn đang dùng (mua từ bao giờ, dùng làm gì, đã từng gặp lỗi gì chưa).',
                sample:
                  'I have had my laptop since 2023. I use it every day to study English, browse the web, and write assignments. Last month, the screen went blank because the battery was dead, so I had to replace the charger.',
              },
              drills: [
                {
                  prompt: 'Mr. Binh has taught English at this college ___ ten years.',
                  options: ['since', 'for', 'in', 'ago'],
                  answer: 1,
                  explain: '"ten years" là khoảng thời gian → dùng for.',
                },
                {
                  prompt: 'We have lived in this apartment ___ 2019.',
                  options: ['for', 'since', 'from', 'at'],
                  answer: 1,
                  explain: '"2019" là mốc thời gian cụ thể → dùng since.',
                },
                {
                  prompt: '___ have you known your best friend?',
                  options: ['How many', 'How much', 'How long', 'How often'],
                  answer: 2,
                  explain: 'Hỏi độ dài thời gian với Hiện tại hoàn thành → How long.',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u12',
        title: 'Unit 12: Shopping',
        duration: '20 phút',
        subtitle: 'Containers/Quantifiers, Food Categories & Present Perfect vs Past Simple',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 12,
              title: 'Shopping',
              pages: 'Trang 113–117',
              warmUp:
                'Mua sắm tại siêu thị với các từ chỉ đơn vị đóng gói (a carton of, a bunch of, a jar of...), phân nhóm thực phẩm và phân biệt Present Perfect vs Past Simple.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Shopping Quantifiers (Đơn vị đóng gói)',
                  items: [
                    { word: 'a bunch of grapes / bananas', pos: 'phr', meaning: 'một chùm nho / một nải chuối', example: 'She bought a bunch of bananas.', emoji: '🍌' },
                    { word: 'a carton of milk / juice', pos: 'phr', meaning: 'một hộp giấy sữa / nước ép', example: 'Put two cartons of milk in the trolley.', emoji: '🥛' },
                    { word: 'a jar of jam / honey', pos: 'phr', meaning: 'một lọ mứt / mật ong', example: 'I need a jar of strawberry jam.', emoji: '🫙' },
                    { word: 'a slice of pizza / bread', pos: 'phr', meaning: 'một lát pizza / bánh mì', example: 'Would you like a slice of pizza?', emoji: '🍕' },
                    { word: 'a bag of potato chips', pos: 'phr', meaning: 'một túi khoai tây chiên', example: 'He grabbed a bag of potato chips.', emoji: '🥔' },
                    { word: 'a can of tomatoes / soda', pos: 'phr', meaning: 'một lon cà chua / nước ngọt', example: 'We need two cans of tomatoes.', emoji: '🥫' },
                    { word: 'a bottle of vinegar / soy sauce', pos: 'phr', meaning: 'một chai giấm / nước tương', example: 'Pass me the bottle of soy sauce.', emoji: '🍾' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Food Categories',
                  items: [
                    { word: 'Fruit & Vegetables', pos: 'n', meaning: 'Trái cây & Rau củ (grapes, carrots, onions)', example: 'Buy fresh fruit and vegetables first.', emoji: '🥦' },
                    { word: 'Meat, Fish & Seafood', pos: 'n', meaning: 'Thịt, Cá & Hải sản (beef, pork, salmon, prawns)', example: 'Seafood is in aisle 4.', emoji: '🥩' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: 'Present Perfect vs Past Simple',
                  summary:
                    'Phân biệt trải nghiệm chung trong đời (không nêu thời gian cụ thể) với sự kiện xảy ra ở thời điểm xác định trong quá khứ.',
                  table: {
                    headers: ['Tiêu chí', 'Present Perfect (have/has + V3/ed)', 'Past Simple (V2/ed)'],
                    rows: [
                      ['Thời gian', 'Không rõ / chưa kết thúc (ever, never, already, yet, recently)', 'Xác định rõ đã qua (yesterday, last week, in 2022, ... ago)'],
                      ['Hội thoại mẫu', 'Have you ever shopped online?', 'Yes, I bought a jacket online last Sunday.'],
                    ],
                  },
                },
              ],
              reading: {
                title: 'Reading: My Shopping Day (Susan at the Supermarket)',
                paragraphs: [
                  'Every Saturday morning, Susan goes to the local supermarket with a shopping list. First, she visits the fruit and vegetable section to buy a bunch of grapes, some carrots, and fresh tomatoes.',
                  'Next, she picks up a carton of milk, a jar of honey, and a box of cereal for breakfast. Finally, she buys some salmon from the seafood counter and pays by card at the checkout.',
                ],
                questions: [
                  {
                    prompt: 'When does Susan go to the supermarket?',
                    options: ['Every Friday night', 'Every Saturday morning', 'Every Sunday afternoon', 'Twice a month'],
                    answer: 1,
                    explain: '"Every Saturday morning, Susan goes to the local supermarket".',
                  },
                  {
                    prompt: 'Which item does Susan buy for breakfast?',
                    options: ['A slice of pizza', 'A bag of chips', 'A box of cereal', 'A bottle of vinegar'],
                    answer: 2,
                    explain: '"a box of cereal for breakfast".',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Mua sắm & Hỏi trải nghiệm',
                phrases: [
                  { en: 'Have you ever bought groceries online? — Yes, I ordered fruit yesterday.', vi: 'Bạn đã từng mua đồ tạp hóa online chưa? — Rồi, hôm qua mình mới đặt trái cây.' },
                  { en: 'How much is a carton of orange juice?', vi: 'Một hộp nước cam giá bao nhiêu?' },
                ],
                writingPrompt: 'Viết danh sách mua sắm và 3–4 câu kể lại lần đi siêu thị gần nhất của bạn.',
                sample:
                  'Last Saturday, I went to the supermarket with my sister. We bought a bunch of bananas, two cartons of milk, a jar of jam, and some chicken. Everything cost 350,000 VND and we paid at the self-checkout.',
              },
              drills: [
                {
                  prompt: 'Please buy ___ milk and ___ grapes on your way home.',
                  options: [
                    'a jar of / a slice of',
                    'a carton of / a bunch of',
                    'a slice of / a can of',
                    'a bowl of / a bottle of',
                  ],
                  answer: 1,
                  explain: 'Sữa đựng trong hộp giấy (a carton of milk), nho tính theo chùm (a bunch of grapes).',
                },
                {
                  prompt: '___ you ever ___ sushi? — Yes, I ___ it in Tokyo last year.',
                  options: [
                    'Did / eat / have eaten',
                    'Have / eaten / ate',
                    'Have / ate / eaten',
                    'Did / eaten / ate',
                  ],
                  answer: 1,
                  explain: 'Hỏi trải nghiệm chung ("ever") dùng Hiện tại hoàn thành (Have ... eaten); trả lời có mốc "last year" dùng Quá khứ đơn (ate).',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r1112',
        title: 'Review & Expansion: Units 11 & 12',
        duration: '15 phút',
        subtitle: 'Present Perfect, for/since, How long & Present Perfect vs Past Simple (Trang 118–120)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion — Units 11 & 12',
              pages: 'Trang 118–120',
              covers: 'Drills A–F: Present Perfect, for/since, How long...? và email/hội thoại đối chiếu Present Perfect vs Past Simple.',
              drills: [
                {
                  section: 'Drills A–C: Present Perfect & For / Since',
                  instruction: 'Hoàn thành câu với dạng đúng của Present Perfect và giới từ thời gian.',
                  items: [
                    {
                      prompt: 'My sister ___ a web developer ___ 2021.',
                      options: ['was / since', 'has been / since', 'has been / for', 'is / for'],
                      answer: 1,
                      explain: 'Kéo dài từ mốc 2021 tới hiện tại → has been ... since 2021.',
                    },
                    {
                      prompt: 'I ___ my smartphone for two years, and it still works well.',
                      options: ['had', 'have', 'have had', 'am having'],
                      answer: 2,
                      explain: '"for two years" → Hiện tại hoàn thành: have + had (V3 của have).',
                    },
                  ],
                },
                {
                  section: 'Drills D–F: Present Perfect vs Past Simple Mini-Dialogues',
                  instruction: 'Chọn thì phù hợp với từng vế hội thoại.',
                  items: [
                    {
                      prompt: 'A: "Where is Nam?" — B: "He ___ to the supermarket. He ___ ten minutes ago."',
                      options: [
                        'went / has left',
                        'has gone / left',
                        'goes / left',
                        'has went / has left',
                      ],
                      answer: 1,
                      explain: 'Kết quả hiện tại (đã đi và chưa về) → has gone; có "ten minutes ago" → Quá khứ đơn (left).',
                    },
                    {
                      prompt: 'A: "Have you finished the report yet?" — B: "Yes, I ___ it an hour ago."',
                      options: ['have finished', 'finish', 'finished', 'was finishing'],
                      answer: 2,
                      explain: 'Có mốc thời gian cụ thể "an hour ago" → Quá khứ đơn (finished).',
                    },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q-eng-m6-1',
        question: 'They have studied at this college ___ September.',
        options: ['for', 'since', 'in', 'during'],
        correctIndex: 1,
        explanation: 'September là mốc thời gian bắt đầu → dùng since.',
      },
      {
        id: 'q-eng-m6-2',
        question: 'I’m going to the shop to buy ___ strawberry jam and ___ bread.',
        options: [
          'a jar of / a loaf of',
          'a bunch of / a carton of',
          'a can of / a bottle of',
          'a carton of / a jar of',
        ],
        correctIndex: 0,
        explanation: 'Mứt đựng trong lọ (a jar of), bánh mì theo ổ (a loaf of).',
      },
      {
        id: 'q-eng-m6-3',
        question: 'She ___ Paris three times, and she ___ there for the first time in 2018.',
        options: [
          'visited / has gone',
          'has visited / went',
          'visits / went',
          'has visited / has gone',
        ],
        correctIndex: 1,
        explanation: 'Số lần trải nghiệm tới nay ("three times") → has visited; có mốc "in 2018" → went.',
      },
    ],
  },
]
