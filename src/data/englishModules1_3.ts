import type { Chapter } from '../types/course'

export const englishModules1to3: Chapter[] = [
  /* ------------------------------------------------------------------------ */
  /* MODULE 1: UNITS 1 & 2 + REVIEW 1–2                                       */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m1',
    number: 'Module 1 (Units 1–2)',
    title: 'Family, Friends & Leisure Time',
    description:
      'Nghề nghiệp, gia đình, động từ To Be, Present Simple, trạng từ tần suất, Can/Can’t và Review Units 1–2.',
    lessons: [
      {
        id: 'eng-u1',
        title: 'Unit 1: Family and Friends',
        duration: '20 phút',
        subtitle: 'Jobs, Family, To Be, Possessives & Present Simple',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 1,
              title: 'Family and Friends',
              pages: 'Trang 2–11',
              warmUp:
                'Giới thiệu bản thân, gia đình, nghề nghiệp; sử dụng thành thạo động từ To Be, tính từ sở hữu, đại từ chỉ định (this/that/these/those) và thì Hiện tại đơn.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Jobs & Family',
                  items: [
                    { word: 'teacher', pos: 'n', meaning: 'giáo viên', example: 'My sister is an English teacher.', emoji: '👩‍🏫' },
                    { word: 'singer', pos: 'n', meaning: 'ca sĩ', example: 'He wants to be a famous singer.', emoji: '🎤' },
                    { word: 'doctor', pos: 'n', meaning: 'bác sĩ', example: 'My father works as a doctor.', emoji: '👨‍⚕️' },
                    { word: 'taxi driver', pos: 'n', meaning: 'tài xế taxi', example: 'His uncle is a taxi driver in Hanoi.', emoji: '🚕' },
                    { word: 'shop assistant', pos: 'n', meaning: 'nhân viên bán hàng', example: 'Lan is a friendly shop assistant.', emoji: '🧑‍💼' },
                    { word: 'worker', pos: 'n', meaning: 'công nhân', example: 'Many workers live near the factory.', emoji: '👷' },
                    { word: 'parents', pos: 'n', meaning: 'bố mẹ', example: 'My parents live in Da Nang.', emoji: '👪' },
                    { word: 'cousin', pos: 'n', meaning: 'anh/chị/em họ', example: 'Minh is my cousin.', emoji: '🧒' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Common Daily Verbs',
                  items: [
                    { word: 'go', pos: 'v', meaning: 'đi', example: 'I go to college at 7 a.m.', emoji: '🚶' },
                    { word: 'have', pos: 'v', meaning: 'có / ăn', example: 'We have lunch at 11:30.', emoji: '🍽️' },
                    { word: 'play', pos: 'v', meaning: 'chơi', example: 'They play football after school.', emoji: '⚽' },
                    { word: 'study', pos: 'v', meaning: 'học', example: 'She studies English every evening.', emoji: '📖' },
                    { word: 'do', pos: 'v', meaning: 'làm', example: 'I do my homework at night.', emoji: '📝' },
                    { word: 'eat', pos: 'v', meaning: 'ăn', example: 'He eats breakfast at 6:30.', emoji: '🥐' },
                    { word: 'work', pos: 'v', meaning: 'làm việc', example: 'My mother works in a hospital.', emoji: '💼' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Verb "Be", Possessives & Demonstratives',
                  summary:
                    'Động từ To Be chia theo chủ ngữ: I am, He/She/It is, You/We/They are. Dùng tính từ sở hữu (my, your, his, her, our, their) trước danh từ; dùng this/these (gần) và that/those (xa).',
                  table: {
                    headers: ['Chủ ngữ', 'To Be (+)', 'To Be (-)', 'Tính từ sở hữu'],
                    rows: [
                      ['I', 'am (’m)', 'am not', 'my'],
                      ['He / She / It', 'is (’s)', 'is not (isn’t)', 'his / her / its'],
                      ['You / We / They', 'are (’re)', 'are not (aren’t)', 'your / our / their'],
                    ],
                  },
                  notes: [
                    'This / That + danh từ số ít + is; These / Those + danh từ số nhiều + are.',
                    'Đại từ sở hữu (mine, yours, his, hers, ours, theirs) đứng một mình thay cho "tính từ sở hữu + danh từ".',
                  ],
                },
                {
                  title: '2. Present Simple (Thì Hiện tại đơn)',
                  summary:
                    'Diễn tả thói quen hằng ngày, sự thật hiển nhiên hoặc nghề nghiệp cố định.',
                  table: {
                    headers: ['Dạng câu', 'I / You / We / They', 'He / She / It'],
                    rows: [
                      ['Khẳng định (+)', 'S + V (nguyên mẫu)', 'S + V-s / -es (goes, studies, watches)'],
                      ['Phủ định (-)', 'S + do not (don’t) + V', 'S + does not (doesn’t) + V'],
                      ['Nghi vấn (?)', 'Do + S + V?', 'Does + S + V?'],
                    ],
                  },
                  notes: [
                    'Động từ tận cùng -o, -s, -sh, -ch, -x, -z thêm -es (go → goes, watch → watches).',
                    'Phụ âm + y đổi thành -ies (study → studies); nguyên âm + y chỉ thêm -s (play → plays).',
                  ],
                },
              ],
              reading: {
                title: 'Reading: My friend Minh',
                paragraphs: [
                  'Minh is my best friend at college. He is nineteen years old and he comes from Hai Phong. His father is a taxi driver and his mother is a shop assistant.',
                  'Every weekday, Minh gets up at 6:00 a.m. He has breakfast with his parents and goes to school by bus. In the afternoon, he studies in the library and plays football with our classmates. He doesn’t watch TV much because he wants to improve his English.',
                ],
                questions: [
                  {
                    prompt: 'What does Minh’s father do?',
                    options: ['He is a doctor.', 'He is a taxi driver.', 'He is a teacher.', 'He is a worker.'],
                    answer: 1,
                    explain: 'Trong bài đọc: "His father is a taxi driver".',
                  },
                  {
                    prompt: 'How does Minh go to school?',
                    options: ['By motorbike', 'On foot', 'By bus', 'By bike'],
                    answer: 2,
                    explain: 'Trong bài đọc: "goes to school by bus".',
                  },
                  {
                    prompt: 'Why doesn’t Minh watch TV much?',
                    options: [
                      'Because he doesn’t have a TV.',
                      'Because he works at night.',
                      'Because he wants to improve his English.',
                      'Because he sleeps early.',
                    ],
                    answer: 2,
                    explain: 'Câu cuối: "because he wants to improve his English".',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Giới thiệu bản thân & người thân',
                phrases: [
                  { en: 'Hi, I’m Nam. I’m a college student.', vi: 'Chào bạn, mình là Nam. Mình là sinh viên cao đẳng.' },
                  { en: 'What does your mother do? — She’s a doctor.', vi: 'Mẹ bạn làm nghề gì? — Bà ấy là bác sĩ.' },
                  { en: 'This is my friend, Minh. He comes from Hai Phong.', vi: 'Đây là bạn mình, Minh. Cậu ấy đến từ Hải Phòng.' },
                  { en: 'Do you live with your parents?', vi: 'Bạn có sống cùng bố mẹ không?' },
                ],
                writingPrompt: 'Viết 4–5 câu giới thiệu hồ sơ cá nhân (tên, tuổi, quê quán, nghề nghiệp gia đình, thói quen).',
                sample:
                  'My name is Nga. I am 19 years old and I live in Hanoi. My father is a worker and my mother is a teacher. Every day I go to college at 7 a.m. and study English in the evening.',
              },
              drills: [
                {
                  prompt: 'My brother ___ a doctor at Bach Mai Hospital.',
                  options: ['am', 'is', 'are', 'be'],
                  answer: 1,
                  explain: 'Chủ ngữ "My brother" (số ít, ngôi thứ 3) đi với "is".',
                },
                {
                  prompt: '___ books on the table over there are mine.',
                  options: ['This', 'That', 'These', 'Those'],
                  answer: 3,
                  explain: '"books" là số nhiều và "over there" chỉ khoảng cách xa → dùng Those.',
                },
                {
                  prompt: 'She ___ English every morning before class.',
                  options: ['study', 'studys', 'studies', 'studying'],
                  answer: 2,
                  explain: 'Ngôi She + động từ tận cùng phụ âm + y → đổi y thành ies (studies).',
                },
                {
                  prompt: '___ your parents live in Ho Chi Minh City?',
                  options: ['Do', 'Does', 'Is', 'Are'],
                  answer: 0,
                  explain: '"your parents" là số nhiều, động từ thường "live" → trợ động từ Do.',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u2',
        title: 'Unit 2: Leisure Time',
        duration: '20 phút',
        subtitle: 'Sports (Play/Do/Go), Adverbs of Frequency & Can / Can’t',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 2,
              title: 'Leisure Time',
              pages: 'Trang 12–19',
              warmUp:
                'Nói về sở thích, thể thao, hoạt động lúc rảnh rỗi; sử dụng đúng Play / Do / Go, trạng từ chỉ tần suất và động từ khuyết thiếu Can / Can’t.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Sports & Play / Do / Go',
                  items: [
                    { word: 'swim', pos: 'v', meaning: 'bơi lội', example: 'Can you swim across the pool?', emoji: '🏊' },
                    { word: 'ski', pos: 'v', meaning: 'trượt tuyết', example: 'People ski in winter.', emoji: '⛷️' },
                    { word: 'play basketball', pos: 'v-phr', meaning: 'chơi bóng rổ (PLAY + bóng/thi đấu)', example: 'They play basketball on Sundays.', emoji: '🏀' },
                    { word: 'do karate / yoga', pos: 'v-phr', meaning: 'tập karate / yoga (DO + võ/thể dục)', example: 'Mai does yoga every morning.', emoji: '🥋' },
                    { word: 'go jogging', pos: 'v-phr', meaning: 'chạy bộ (GO + V-ing)', example: 'I often go jogging in the park.', emoji: '🏃' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Free-time Activities',
                  items: [
                    { word: 'listening to music', pos: 'phr', meaning: 'nghe nhạc', example: 'She loves listening to music.', emoji: '🎧' },
                    { word: 'reading magazines', pos: 'phr', meaning: 'đọc tạp chí', example: 'He likes reading sports magazines.', emoji: '📰' },
                    { word: 'surfing the internet', pos: 'phr', meaning: 'lướt internet', example: 'Students often surf the internet.', emoji: '🌐' },
                    { word: 'taking photos', pos: 'phr', meaning: 'chụp ảnh', example: 'Taking photos is my favorite hobby.', emoji: '📸' },
                    { word: 'playing video games', pos: 'phr', meaning: 'chơi điện tử', example: 'Don’t spend too much time playing video games.', emoji: '🎮' },
                    { word: 'watching films', pos: 'phr', meaning: 'xem phim', example: 'We enjoy watching films on Saturdays.', emoji: '🎬' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Adverbs of Frequency (Trạng từ chỉ tần suất)',
                  summary:
                    'Thứ tự từ 0% đến 100%: never → hardly ever → sometimes → often → usually → always.',
                  table: {
                    headers: ['Mức độ', 'Trạng từ', 'Vị trí trong câu'],
                    rows: [
                      ['0% → 100%', 'never → hardly ever → sometimes → often → usually → always', 'Đứng TRƯỚC động từ thường: He usually gets up early.'],
                      ['Với To Be', 'am / is / are + trạng từ', 'Đứng SAU To Be: She is often late for class.'],
                    ],
                  },
                  notes: [
                    'Câu hỏi tần suất dùng: How often do/does + S + V?',
                    'Sometimes có thể đứng đầu câu để nhấn mạnh.',
                  ],
                },
                {
                  title: '2. Can / Can’t (Khả năng & Xin phép)',
                  summary:
                    'Can (/kæn/) và Can’t (/kɑːnt/) dùng chung cho mọi chủ ngữ, không thêm -s/-es và theo sau luôn là động từ nguyên mẫu (bare infinitive).',
                  table: {
                    headers: ['Dạng', 'Cấu trúc', 'Ví dụ'],
                    rows: [
                      ['Khẳng định', 'S + can + V', 'She can draw very well.'],
                      ['Phủ định', 'S + cannot (can’t) + V', 'I can’t ski.'],
                      ['Nghi vấn', 'Can + S + V?', 'Can you ride a bike? — Yes, I can.'],
                    ],
                  },
                },
              ],
              reading: {
                title: 'Reading: Mai on Saturdays & Hoa’s Country House',
                paragraphs: [
                  'On Saturdays, Mai usually gets up at 7:00. She does yoga for thirty minutes, then has breakfast with her family. In the afternoon, she often goes jogging or reads books in the garden. She never plays video games because she thinks they are boring.',
                  'Mai’s friend, Hoa, has a second house in the country. It is quiet and surrounded by green trees. Every weekend, Hoa’s family goes there to relax, take photos, and enjoy fresh air.',
                ],
                questions: [
                  {
                    prompt: 'What does Mai do after getting up on Saturdays?',
                    options: ['She plays video games.', 'She does yoga.', 'She goes shopping.', 'She watches films.'],
                    answer: 1,
                    explain: 'Bài đọc nêu: "She does yoga for thirty minutes".',
                  },
                  {
                    prompt: 'How often does Mai play video games?',
                    options: ['Always', 'Usually', 'Sometimes', 'Never'],
                    answer: 3,
                    explain: '"She never plays video games".',
                  },
                  {
                    prompt: 'What is Hoa’s second house in the country like?',
                    options: ['Noisy and crowded', 'Quiet with green trees', 'Small and dark', 'In the city center'],
                    answer: 1,
                    explain: '"It is quiet and surrounded by green trees."',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Hỏi về sở thích & khả năng',
                phrases: [
                  { en: 'What do you do in your free time?', vi: 'Bạn làm gì vào thời gian rảnh?' },
                  { en: 'How often do you go swimming? — Twice a week.', vi: 'Bạn đi bơi thường xuyên không? — Hai lần một tuần.' },
                  { en: 'Can you play the guitar? — No, I can’t, but I can sing.', vi: 'Bạn chơi đàn guitar được không? — Không, nhưng mình hát được.' },
                ],
                writingPrompt: 'Viết 4–5 câu về hoạt động cuối tuần của bạn (dùng ít nhất 2 trạng từ tần suất).',
                sample:
                  'On Sundays, I always get up late at 8:00. I usually go jogging with my friend in the park, and sometimes we play badminton. In the evening, I often listen to music.',
              },
              drills: [
                {
                  prompt: 'My sister ___ aerobics three times a week.',
                  options: ['plays', 'does', 'goes', 'makes'],
                  answer: 1,
                  explain: 'Aerobics (thể dục nhịp điệu) đi với động từ DO → does.',
                },
                {
                  prompt: 'Chọn câu đúng vị trí trạng từ tần suất:',
                  options: [
                    'They are always happy on weekends.',
                    'They always are happy on weekends.',
                    'He goes never to the cinema.',
                    'She can plays chess very well.',
                  ],
                  answer: 0,
                  explain: 'Trạng từ tần suất (always) đứng sau To Be (are).',
                },
                {
                  prompt: 'Can your brother ___ a horse?',
                  options: ['rides', 'riding', 'ride', 'to ride'],
                  answer: 2,
                  explain: 'Sau Can/Can’t + động từ nguyên mẫu không to (ride).',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r12',
        title: 'Review & Expansion: Units 1 & 2',
        duration: '15 phút',
        subtitle: 'Tổng ôn To Be, Present Simple, Word Order & Can/Can’t (Trang 20–23)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion — Units 1 & 2',
              pages: 'Trang 20–23',
              covers: 'Kiểm tra tổng hợp am/is/are, Present Simple (+ / - / ?), trật tự trạng từ tần suất và Can / Can’t.',
              drills: [
                {
                  section: 'Drills A–E: Verb "Be" & Present Simple',
                  instruction: 'Chọn đáp án đúng để hoàn thành câu theo đúng thì và chủ ngữ.',
                  items: [
                    {
                      prompt: 'My parents ___ at work right now; they ___ at home.',
                      options: ['aren’t / are', 'isn’t / is', 'don’t / do', 'am not / am'],
                      answer: 0,
                      explain: '"My parents" là số nhiều, không có động từ thường → dùng aren’t / are.',
                    },
                    {
                      prompt: 'What time ___ the first train ___?',
                      options: ['do / leave', 'does / leave', 'does / leaves', 'is / leave'],
                      answer: 1,
                      explain: '"the first train" là ngôi thứ 3 số ít → Does + S + V nguyên mẫu (leave).',
                    },
                    {
                      prompt: 'Hoa ___ coffee; she prefers green tea.',
                      options: ['don’t drink', 'doesn’t drinks', 'doesn’t drink', 'isn’t drink'],
                      answer: 2,
                      explain: 'Phủ định Hiện tại đơn với chủ ngữ Hoa: doesn’t + V nguyên mẫu (drink).',
                    },
                  ],
                },
                {
                  section: 'Drills F–J: Word Order, Adverbs & Can/Can’t',
                  instruction: 'Chọn câu có trật tự từ và ngữ pháp chính xác.',
                  items: [
                    {
                      prompt: 'Sắp xếp: (often / in the library / studies / Minh / after class)',
                      options: [
                        'Minh studies often in the library after class.',
                        'Minh often studies in the library after class.',
                        'Often Minh studies after class in the library.',
                        'Minh studies in the library after class often.',
                      ],
                      answer: 1,
                      explain: 'Trạng từ tần suất (often) đứng ngay trước động từ thường (studies).',
                    },
                    {
                      prompt: '“___ you speak Japanese?” — “Only a little, I ___ write kanji.”',
                      options: ['Can / can’t', 'Do / am not', 'Can / don’t', 'Are / can’t'],
                      answer: 0,
                      explain: 'Hỏi và phủ định về khả năng → Can / can’t.',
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
        id: 'q-eng-m1-1',
        question: 'My uncle is ___ engineer and his wife is ___ nurse.',
        options: ['a / a', 'an / a', 'an / an', 'a / an'],
        correctIndex: 1,
        explanation: '"engineer" bắt đầu bằng nguyên âm /e/ → dùng "an"; "nurse" bắt đầu bằng phụ âm /n/ → dùng "a".',
      },
      {
        id: 'q-eng-m1-2',
        question: 'Chọn câu đúng ngữ pháp với trạng từ chỉ tần suất:',
        options: [
          'He gets usually up early.',
          'He usually gets up early.',
          'She is late often for class.',
          'She can sings very well.',
        ],
        correctIndex: 1,
        explanation: 'Trạng từ tần suất (usually) đứng trước động từ thường (gets) và sau To Be.',
      },
      {
        id: 'q-eng-m1-3',
        question: 'They often ___ swimming on hot summer days.',
        options: ['play', 'do', 'go', 'make'],
        correctIndex: 2,
        explanation: 'Cụm cố định: go + V-ing (go swimming, go jogging).',
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* MODULE 2: UNITS 3 & 4 + REVIEW 3–4                                       */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m2',
    number: 'Module 2 (Units 3–4)',
    title: 'Places, Directions, Food & Drink',
    description:
      'There is/are, a/an/some/any, giới từ nơi chốn, chỉ đường, danh từ đếm được/không đếm được & Should.',
    lessons: [
      {
        id: 'eng-u3',
        title: 'Unit 3: Places',
        duration: '20 phút',
        subtitle: 'City Places, There is/are, Prepositions & Giving Directions',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 3,
              title: 'Places',
              pages: 'Trang 24–34',
              warmUp:
                'Mô tả địa điểm trong thành phố, đồ vật trong nhà, dùng There is/There are với a/an/some/any và chỉ đường lịch sự.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Places & Opposite Adjectives',
                  items: [
                    { word: 'library', pos: 'n', meaning: 'thư viện', example: 'The library is opposite the bank.', emoji: '📚' },
                    { word: 'post office', pos: 'n', meaning: 'bưu điện', example: 'I need to send a parcel at the post office.', emoji: '📮' },
                    { word: 'train station', pos: 'n', meaning: 'ga tàu hỏa', example: 'Turn left at the train station.', emoji: '🚉' },
                    { word: 'shopping mall', pos: 'n', meaning: 'trung tâm thương mại', example: 'There is a big shopping mall downtown.', emoji: '🏬' },
                    { word: 'expensive ↔ cheap', pos: 'adj', meaning: 'đắt ↔ rẻ', example: 'That hotel is expensive, not cheap.', emoji: '💸' },
                    { word: 'busy ↔ quiet', pos: 'adj', meaning: 'đông đúc, nhộn nhịp ↔ yên tĩnh', example: 'The street is busy in the morning.', emoji: '🏙️' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Things in a House & Prepositions',
                  items: [
                    { word: 'armchair', pos: 'n', meaning: 'ghế bành', example: 'There is an armchair near the window.', emoji: '🛋️' },
                    { word: 'carpet', pos: 'n', meaning: 'thảm trải sàn', example: 'The carpet is under the coffee table.', emoji: '🧶' },
                    { word: 'pillow', pos: 'n', meaning: 'cái gối', example: 'There are two pillows on the bed.', emoji: '🛏️' },
                    { word: 'lamp', pos: 'n', meaning: 'đèn bàn/đèn ngủ', example: 'The lamp is next to the bed.', emoji: '💡' },
                    { word: 'between / opposite / behind', pos: 'prep', meaning: 'ở giữa / đối diện / phía sau', example: 'The cafe is between the bank and the hotel.', emoji: '📍' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. There is / There are & a / an / some / any',
                  summary:
                    'Dùng để nói có cái gì ở đâu. Khẳng định dùng some; phủ định & câu hỏi dùng any.',
                  table: {
                    headers: ['Loại danh từ', 'Khẳng định (+)', 'Phủ định (-)', 'Nghi vấn (?)'],
                    rows: [
                      ['Số ít', 'There is a / an + N', 'There isn’t a / an + N', 'Is there a / an + N?'],
                      ['Số nhiều', 'There are some + Ns', 'There aren’t any + Ns', 'Are there any + Ns?'],
                      ['Không đếm được', 'There is some + N', 'There isn’t any + N', 'Is there any + N?'],
                    ],
                  },
                },
                {
                  title: '2. Prepositions of Place & Giving Directions',
                  summary:
                    'Giới từ vị trí: in, on, under, near, in front of, behind, opposite, between ... and ...',
                  notes: [
                    'Chỉ đường: Go along / Go straight on (đi thẳng), Go past (đi qua), Go through (đi xuyên qua), Turn left / Turn right (rẽ trái/phải).',
                    'Hỏi đường: Excuse me, how can I get to the...? / Is there a bank near here?',
                  ],
                },
              ],
              reading: {
                title: 'Reading: Da Nang City — A Worth-Living City in Vietnam',
                paragraphs: [
                  'Da Nang is one of the most popular coastal cities in central Vietnam. It is famous for clean streets, modern bridges like the Dragon Bridge, and beautiful beaches such as My Khe Beach.',
                  'Tourists also love visiting Ngu Hanh Son (Marble Mountains) and enjoying fresh seafood at reasonable prices. Local people in Da Nang are well-known for being honest, helpful, and friendly.',
                ],
                questions: [
                  {
                    prompt: 'Where is Da Nang located?',
                    options: ['In northern Vietnam', 'In central Vietnam', 'In southern Vietnam', 'On an island'],
                    answer: 1,
                    explain: 'Trong bài: "in central Vietnam".',
                  },
                  {
                    prompt: 'Which famous bridge is mentioned in the text?',
                    options: ['Golden Gate Bridge', 'Long Bien Bridge', 'Dragon Bridge', 'My Thuan Bridge'],
                    answer: 2,
                    explain: 'Bài đọc nhắc tới "modern bridges like the Dragon Bridge".',
                  },
                  {
                    prompt: 'How are the local people in Da Nang described?',
                    options: ['Quiet and shy', 'Busy and stressed', 'Honest, helpful, and friendly', 'Strict and serious'],
                    answer: 2,
                    explain: '"honest, helpful, and friendly".',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Hỏi & Chỉ đường',
                phrases: [
                  { en: 'Excuse me, is there a post office near here?', vi: 'Xin lỗi, gần đây có bưu điện nào không?' },
                  { en: 'Go along this street and turn right at the traffic lights.', vi: 'Đi dọc đường này rồi rẽ phải ở đèn giao thông.' },
                  { en: 'It’s opposite the supermarket, next to the coffee shop.', vi: 'Nó ở đối diện siêu thị, cạnh quán cà phê.' },
                ],
                writingPrompt: 'Mô tả phòng ngủ hoặc khu phố nơi bạn sống bằng There is / There are (4–5 câu).',
                sample:
                  'My bedroom is small but very quiet. There is a comfortable bed near the window and a desk next to the wall. There are some books on the shelf, and there is a small lamp on the table.',
              },
              drills: [
                {
                  prompt: '___ any supermarkets near your college?',
                  options: ['Is there', 'Are there', 'There are', 'There is'],
                  answer: 1,
                  explain: '"supermarkets" số nhiều + câu hỏi → Are there.',
                },
                {
                  prompt: 'The bank is ___ the post office and the hotel.',
                  options: ['opposite', 'between', 'under', 'behind'],
                  answer: 1,
                  explain: 'Cấu trúc "between A and B" (ở giữa A và B).',
                },
                {
                  prompt: 'There isn’t ___ milk left in the fridge.',
                  options: ['some', 'a', 'any', 'many'],
                  answer: 2,
                  explain: 'Câu phủ định với danh từ không đếm được → dùng any.',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u4',
        title: 'Unit 4: Food and Drink',
        duration: '20 phút',
        subtitle: 'Menu, Countable/Uncountable, How much/many & Should',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 4,
              title: 'Food and Drink',
              pages: 'Trang 35–43',
              warmUp:
                'Gọi món theo thực đơn nhà hàng, phân biệt danh từ đếm được và không đếm được, hỏi số lượng với How much / How many và đưa ra lời khuyên bằng Should / Shouldn’t.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Food & Seafood',
                  items: [
                    { word: 'beefsteak', pos: 'n', meaning: 'bít tết bò', example: 'I’d like a medium beefsteak, please.', emoji: '🥩' },
                    { word: 'prawn', pos: 'n', meaning: 'tôm', example: 'Grilled prawns are delicious.', emoji: '🦐' },
                    { word: 'salmon', pos: 'n', meaning: 'cá hồi', example: 'Salmon is rich in omega-3.', emoji: '🍣' },
                    { word: 'mushroom', pos: 'n', meaning: 'nấm', example: 'Add some mushrooms to the soup.', emoji: '🍄' },
                    { word: 'cheese / butter', pos: 'n (U)', meaning: 'phô mai / bơ (không đếm được)', example: 'Do we have any cheese?', emoji: '🧀' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Drinks & Menu Sections',
                  items: [
                    { word: 'lemon juice', pos: 'n (U)', meaning: 'nước chanh', example: 'A glass of fresh lemon juice, please.', emoji: '🍋' },
                    { word: 'smoothie', pos: 'n', meaning: 'sinh tố', example: 'Mango smoothies are very popular.', emoji: '🥤' },
                    { word: 'mineral water', pos: 'n (U)', meaning: 'nước khoáng', example: 'You should drink more mineral water.', emoji: '💧' },
                    { word: 'main course / dessert', pos: 'n', meaning: 'món chính / món tráng miệng', example: 'What would you like for dessert?', emoji: '🍨' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Countable vs Uncountable Nouns & How much / How many',
                  summary:
                    'Danh từ đếm được có dạng số ít/số nhiều (an apple, two carrots); danh từ không đếm được không có số nhiều và luôn chia động từ số ít (water, sugar, butter, coffee).',
                  table: {
                    headers: ['Từ hỏi', 'Loại danh từ', 'Ví dụ'],
                    rows: [
                      ['How many + Ns', 'Đếm được số nhiều', 'How many potatoes do we need?'],
                      ['How much + N', 'Không đếm được / Hỏi giá tiền', 'How much sugar is there? / How much is this?'],
                    ],
                  },
                },
                {
                  title: '2. Should / Shouldn’t (Lời khuyên sức khỏe & ăn uống)',
                  summary:
                    'Dùng cho mọi chủ ngữ, theo sau là động từ nguyên mẫu không to.',
                  table: {
                    headers: ['Cấu trúc', 'Ý nghĩa', 'Ví dụ'],
                    rows: [
                      ['S + should + V', 'Nên làm gì', 'You should eat more vegetables.'],
                      ['S + shouldn’t + V', 'Không nên làm gì', 'You shouldn’t eat too much fast food.'],
                      ['Should + S + V?', 'Hỏi xin lời khuyên', 'Should I drink coffee at night?'],
                    ],
                  },
                },
              ],
              reading: {
                title: 'Reading: Restaurant Menu & Frank–Susan Dialogue',
                paragraphs: [
                  'GREEN GARDEN RESTAURANT MENU — Main Courses: Grilled Beefsteak (180,000 VND), Fried Salmon with Butter (165,000 VND), Chicken & Mushroom Noodles (85,000 VND). Desserts & Fruit: Fresh Oranges (40,000 VND), Banana Cake (50,000 VND). Drinks: Lemon Juice (35,000 VND), Mango Smoothie (45,000 VND), Mineral Water (20,000 VND).',
                  'In the conversation, Susan advises Frank: "You eat hamburgers and soft drinks every day. You shouldn’t eat so much fast food! You should eat more fruit, vegetables, and drink mineral water instead."',
                ],
                questions: [
                  {
                    prompt: 'How much are Grilled Beefsteak and a Mango Smoothie in total?',
                    options: ['215,000 VND', '225,000 VND', '200,000 VND', '230,000 VND'],
                    answer: 1,
                    explain: '180,000 + 45,000 = 225,000 VND.',
                  },
                  {
                    prompt: 'What does Susan say Frank shouldn’t do?',
                    options: [
                      'Drink mineral water',
                      'Eat so much fast food',
                      'Eat fruit and vegetables',
                      'Order salmon',
                    ],
                    answer: 1,
                    explain: 'Susan nói: "You shouldn’t eat so much fast food!"',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Gọi món & Khuyên về ăn uống',
                phrases: [
                  { en: 'Are you ready to order? — Yes, I’d like the fried salmon, please.', vi: 'Quý khách sẵn sàng gọi món chưa? — Vâng, cho tôi cá hồi chiên.' },
                  { en: 'How much is a glass of lemon juice?', vi: 'Một ly nước chanh giá bao nhiêu?' },
                  { en: 'You shouldn’t drink too many soft drinks.', vi: 'Bạn không nên uống quá nhiều nước ngọt có gas.' },
                ],
                writingPrompt: 'Viết 4 lời khuyên ăn uống lành mạnh dùng should / shouldn’t.',
                sample:
                  'To stay healthy, we should eat plenty of fruit and vegetables every day. We should drink at least two liters of water. We shouldn’t eat too much fast food or drink sugary soft drinks at night.',
              },
              drills: [
                {
                  prompt: '___ butter do we need for the cake?',
                  options: ['How many', 'How much', 'How often', 'How long'],
                  answer: 1,
                  explain: 'Butter (bơ) không đếm được → dùng How much.',
                },
                {
                  prompt: 'You have a stomachache. You ___ eat spicy food tonight.',
                  options: ['should', 'shouldn’t', 'should to', 'don’t should'],
                  answer: 1,
                  explain: 'Đau bụng thì không nên ăn đồ cay → shouldn’t.',
                },
                {
                  prompt: 'Danh từ nào sau đây là danh từ ĐẾM ĐƯỢC?',
                  options: ['cheese', 'mineral water', 'carrot', 'butter'],
                  answer: 2,
                  explain: 'Carrot (cà rốt) đếm được (one carrot, two carrots); cheese, water, butter không đếm được.',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r34',
        title: 'Review & Expansion: Units 3 & 4',
        duration: '15 phút',
        subtitle: 'Tổng ôn There is/are, some/any, much/many & How much/many (Trang 44–46)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion — Units 3 & 4',
              pages: 'Trang 44–46',
              covers: 'Drills A–G: There is/are, some/any, much/many và câu hỏi How much/How many + is/are there.',
              drills: [
                {
                  section: 'Drills A–D: There is/are & Some/Any',
                  instruction: 'Chọn dạng đúng của There is/are và từ định lượng.',
                  items: [
                    {
                      prompt: 'There ___ some fresh oranges in the basket, but there ___ any bananas.',
                      options: ['is / isn’t', 'are / aren’t', 'are / isn’t', 'is / aren’t'],
                      answer: 1,
                      explain: 'Oranges và bananas đều là danh từ số nhiều → are / aren’t.',
                    },
                    {
                      prompt: 'Would you like ___ tea? — Yes, please.',
                      options: ['any', 'many', 'some', 'a'],
                      answer: 2,
                      explain: 'Trong lời mời lịch sự ("Would you like...?"), dùng "some" thay vì "any".',
                    },
                  ],
                },
                {
                  section: 'Drills E–G: How much / How many + is/are there',
                  instruction: 'Hoàn thành câu hỏi số lượng chính xác.',
                  items: [
                    {
                      prompt: '___ bottles of mineral water ___ in the fridge?',
                      options: ['How much / is there', 'How many / are there', 'How many / is there', 'How much / are there'],
                      answer: 1,
                      explain: '"bottles" là danh từ đếm được số nhiều → How many ... are there.',
                    },
                    {
                      prompt: '___ coffee ___ in the jar?',
                      options: ['How many / is there', 'How much / are there', 'How much / is there', 'How many / are there'],
                      answer: 2,
                      explain: '"coffee" không đếm được → How much ... is there.',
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
        id: 'q-eng-m2-1',
        question: '___ sugar do you need for this cake?',
        options: ['How many', 'How much', 'How long', 'How often'],
        correctIndex: 1,
        explanation: 'Sugar (đường) là danh từ không đếm được nên dùng How much.',
      },
      {
        id: 'q-eng-m2-2',
        question: 'The library is right ___ the bank. You just need to cross the street.',
        options: ['under', 'opposite', 'between', 'in'],
        correctIndex: 1,
        explanation: 'Qua đường là tới → đối diện (opposite).',
      },
      {
        id: 'q-eng-m2-3',
        question: 'You look tired. You ___ go to bed early tonight.',
        options: ['should', 'shouldn’t', 'can’t', 'mustn’t'],
        correctIndex: 0,
        explanation: 'Lời khuyên nên đi ngủ sớm → should.',
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* MODULE 3: UNITS 5 & 6 + REVIEW 5–6                                       */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m3',
    number: 'Module 3 (Units 5–6)',
    title: 'Special Occasions & Vacation',
    description:
      'Ngoại hình, trang phục, Present Continuous vs Present Simple, Past Simple (Be, Can, Regular & Irregular Verbs) và Review 5–6.',
    lessons: [
      {
        id: 'eng-u5',
        title: 'Unit 5: Special Occasions',
        duration: '20 phút',
        subtitle: 'Appearance, Clothes, Present Continuous & Tet in Vietnam',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 5,
              title: 'Special Occasions',
              pages: 'Trang 47–54',
              warmUp:
                'Miêu tả ngoại hình, trang phục & màu sắc trong các dịp lễ hội; phân biệt Present Simple (thói quen) và Present Continuous (đang diễn ra).',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Describing Appearance',
                  items: [
                    { word: 'straight black hair', pos: 'phr', meaning: 'tóc đen thẳng (have)', example: 'She has long straight black hair.', emoji: '💇' },
                    { word: 'curly / blond hair', pos: 'phr', meaning: 'tóc xoăn / tóc vàng hoe (have)', example: 'He has short curly hair.', emoji: '👱' },
                    { word: 'mustache / beard', pos: 'n', meaning: 'ria mép / râu quai nón (have)', example: 'My uncle has a neat mustache.', emoji: '🧔' },
                    { word: 'bald', pos: 'adj', meaning: 'hói đầu (be)', example: 'The old man is bald.', emoji: '🧑‍🦲' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Clothes & Colours',
                  items: [
                    { word: 'jacket / coat', pos: 'n', meaning: 'áo khoác', example: 'Put on your warm jacket.', emoji: '🧥' },
                    { word: 'trousers / jeans', pos: 'n (pl)', meaning: 'quần tây / quần bò', example: 'He is wearing dark blue jeans.', emoji: '👖' },
                    { word: 'scarf / gloves', pos: 'n', meaning: 'khăn quàng / găng tay', example: 'She wears a red scarf in winter.', emoji: '🧣' },
                    { word: 'tie / dress', pos: 'n', meaning: 'cà vạt / váy liền', example: 'He is wearing a suit and a tie.', emoji: '👔' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Present Continuous (Thì Hiện tại tiếp diễn)',
                  summary:
                    'Công thức: S + am / is / are + V-ing. Diễn tả hành động đang xảy ra ngay lúc nói hoặc xung quanh thời điểm nói.',
                  table: {
                    headers: ['Yếu tố', 'Hiện tại đơn', 'Hiện tại tiếp diễn'],
                    rows: [
                      ['Công thức', 'S + V / V-s(es)', 'S + am / is / are + V-ing'],
                      ['Dấu hiệu', 'always, usually, often, every day', 'now, right now, at the moment, at present, today, Look!, Listen!, Be quiet!'],
                      ['Ý nghĩa', 'Thói quen, lịch trình cố định', 'Đang diễn ra lúc nói, hành động tạm thời'],
                    ],
                  },
                  notes: [
                    'Quy tắc thêm -ing: bỏ e câm (make → making), gấp đôi phụ âm cuối 1 âm tiết CVC (run → running, sit → sitting), ie → ying (lie → lying).',
                  ],
                },
              ],
              reading: {
                title: 'Reading: Tet in Vietnam & Halloween',
                paragraphs: [
                  'Tet, or Lunar New Year, is the biggest and most important traditional festival in Vietnam. Before Tet, people clean and decorate their houses with peach blossoms or apricot flowers. Families make traditional banh chung and prepare sweet candied fruit (mut).',
                  'During Tet, people wear new clothes, visit relatives, give children lucky money in red envelopes, and go to pagodas to wish for health and good luck. Meanwhile, on Halloween (October 31st), children in Western countries dress up in costumes and go trick-or-treating.',
                ],
                questions: [
                  {
                    prompt: 'What do Vietnamese people do BEFORE Tet?',
                    options: [
                      'Go trick-or-treating',
                      'Clean and decorate houses, make banh chung',
                      'Wear Halloween costumes',
                      'Go back to work immediately',
                    ],
                    answer: 1,
                    explain: 'Bài đọc: "Before Tet, people clean and decorate their houses... make traditional banh chung".',
                  },
                  {
                    prompt: 'What do children receive in red envelopes during Tet?',
                    options: ['Candies', 'Toys', 'Lucky money', 'Books'],
                    answer: 2,
                    explain: '"give children lucky money in red envelopes".',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Tả người & Hoạt động đang diễn ra',
                phrases: [
                  { en: 'What does she look like? — She is tall and has curly brown hair.', vi: 'Cô ấy trông thế nào? — Cô ấy cao và có mái tóc nâu xoăn.' },
                  { en: 'What is he wearing today? — He’s wearing a white shirt and blue jeans.', vi: 'Hôm nay anh ấy mặc gì? — Áo sơ mi trắng và quần jeans xanh.' },
                  { en: 'Listen! Someone is singing in the next room.', vi: 'Nghe kìa! Có ai đó đang hát ở phòng bên cạnh.' },
                ],
                writingPrompt: 'Viết 4–5 câu mô tả một thành viên gia đình đang làm gì ngay lúc này và đang mặc gì.',
                sample:
                  'Right now, my mother is cooking dinner in the kitchen. She is wearing a light blue dress and an apron. My father is sitting in the living room and reading a newspaper.',
              },
              drills: [
                {
                  prompt: 'Be quiet! The baby ___ in the bedroom.',
                  options: ['sleeps', 'is sleeping', 'slept', 'sleep'],
                  answer: 1,
                  explain: 'Dấu hiệu "Be quiet!" → hành động đang diễn ra → Hiện tại tiếp diễn (is sleeping).',
                },
                {
                  prompt: 'She ___ straight black hair and dark brown eyes.',
                  options: ['is', 'has', 'wears', 'does'],
                  answer: 1,
                  explain: 'Mô tả bộ phận cơ thể (tóc, mắt) dùng động từ "have / has".',
                },
                {
                  prompt: 'My father usually ___ a tie to work, but today he ___ a T-shirt.',
                  options: [
                    'wears / is wearing',
                    'is wearing / wears',
                    'wear / is wearing',
                    'wears / wears',
                  ],
                  answer: 0,
                  explain: '"usually" → Hiện tại đơn (wears); "today" (tạm thời) → Hiện tại tiếp diễn (is wearing).',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u6',
        title: 'Unit 6: Vacation',
        duration: '25 phút',
        subtitle: 'Past Simple of Be, Can & Regular / Irregular Verbs',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 6,
              title: 'Vacation',
              pages: 'Trang 55–64',
              warmUp:
                'Kể lại kỳ nghỉ trong quá khứ: hoạt động du lịch, vật dụng mang theo, quá khứ của Be (was/were), Can (could) và động từ có quy tắc / bất quy tắc.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Vacation Activities',
                  items: [
                    { word: 'go sightseeing', pos: 'v-phr', meaning: 'đi ngắm cảnh', example: 'We went sightseeing around Hanoi.', emoji: '🗺️' },
                    { word: 'sunbathe on the beach', pos: 'v-phr', meaning: 'tắm nắng trên bãi biển', example: 'Tourists love sunbathing on My Khe Beach.', emoji: '🏖️' },
                    { word: 'go on a guided tour', pos: 'v-phr', meaning: 'đi tour có hướng dẫn', example: 'They went on a guided tour of the museum.', emoji: '🧭' },
                    { word: 'visit pagodas', pos: 'v-phr', meaning: 'viếng chùa', example: 'We visited Tran Quoc Pagoda.', emoji: '🏯' },
                    { word: 'go hiking / camping', pos: 'v-phr', meaning: 'đi leo núi / cắm trại', example: 'Last summer we went camping in Dalat.', emoji: '⛺' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Vacation Items',
                  items: [
                    { word: 'passport', pos: 'n', meaning: 'hộ chiếu', example: 'Don’t forget your passport at the airport.', emoji: '🛂' },
                    { word: 'first aid kit', pos: 'n', meaning: 'hộp sơ cứu', example: 'Always pack a first aid kit for hiking.', emoji: '⛑️' },
                    { word: 'sunglasses / sandals', pos: 'n (pl)', meaning: 'kính râm / dép xăng-đan', example: 'Bring sunglasses for the beach.', emoji: '🕶️' },
                    { word: 'map / umbrella / tent', pos: 'n', meaning: 'bản đồ / ô dù / lều', example: 'We pitched a tent near the lake.', emoji: '⛺' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Past Simple of Be (was/were) & Can (could)',
                  summary:
                    'Quá khứ đơn diễn tả hành động đã xảy ra và kết thúc hoàn toàn trong quá khứ (yesterday, last week/year, ... ago, in 2020).',
                  table: {
                    headers: ['Động từ', 'I / He / She / It', 'You / We / They'],
                    rows: [
                      ['Be (+)', 'was', 'were'],
                      ['Be (-)', 'was not (wasn’t)', 'were not (weren’t)'],
                      ['Can (+ / -)', 'could / couldn’t + V', 'could / couldn’t + V'],
                    ],
                  },
                },
                {
                  title: '2. Past Simple: Regular (-ed) & 20 Irregular Verbs (Giáo trình)',
                  summary:
                    'Động từ thường: khẳng định dùng V2/V-ed; phủ định dùng didn’t + V nguyên mẫu; nghi vấn dùng Did + S + V nguyên mẫu?',
                  table: {
                    headers: ['V1 (Nguyên mẫu)', 'V2 (Quá khứ)', 'V1 (Nguyên mẫu)', 'V2 (Quá khứ)'],
                    rows: [
                      ['go / come', 'went / came', 'see / meet', 'saw / met'],
                      ['have / do', 'had / did', 'buy / bring', 'bought / brought'],
                      ['eat / drink', 'ate / drank', 'take / make', 'took / made'],
                      ['get / give', 'got / gave', 'write / read', 'wrote / read (/red/)'],
                      ['sleep / leave', 'slept / left', 'spend / lose', 'spent / lost'],
                    ],
                  },
                  notes: [
                    'Phát âm đuôi -ed: /ɪd/ sau t, d (wanted, needed); /t/ sau âm vô thanh p, k, f, s, sh, ch (watched, liked); /d/ sau các âm còn lại (played, stayed).',
                  ],
                },
              ],
              reading: {
                title: 'Reading: My First Trip to Hanoi',
                paragraphs: [
                  'Last summer, I went to Hanoi for the first time with my classmates. On the first day, we visited Hoan Kiem Lake and Tran Quoc Pagoda, and took lots of photos. The weather was sunny and warm.',
                  'However, something funny happened at the hotel: my friend Nam and I mixed up our luggage because our suitcases looked almost identical! Luckily, we discovered it before going out for dinner and laughed a lot.',
                ],
                questions: [
                  {
                    prompt: 'When did the writer go to Hanoi?',
                    options: ['Last winter', 'Last summer', 'Two days ago', 'Next month'],
                    answer: 1,
                    explain: 'Câu đầu tiên: "Last summer, I went to Hanoi".',
                  },
                  {
                    prompt: 'What problem did the writer and Nam have at the hotel?',
                    options: [
                      'They lost their passports.',
                      'The hotel was closed.',
                      'They mixed up their luggage.',
                      'It rained all day.',
                    ],
                    answer: 2,
                    explain: '"my friend Nam and I mixed up our luggage".',
                  },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Kể về kỳ nghỉ vừa qua',
                phrases: [
                  { en: 'Where did you go on your last vacation? — I went to Da Lat.', vi: 'Kỳ nghỉ vừa rồi bạn đi đâu? — Mình đi Đà Lạt.' },
                  { en: 'How was the weather? — It was cool and pleasant.', vi: 'Thời tiết thế nào? — Mát mẻ và dễ chịu.' },
                  { en: 'What did you do there? — We went sightseeing and ate local food.', vi: 'Bạn đã làm gì ở đó? — Bọn mình đi ngắm cảnh và ăn đặc sản.' },
                ],
                writingPrompt: 'Viết 5 câu kể về chuyến đi gần nhất của bạn bằng thì Quá khứ đơn.',
                sample:
                  'Last year, I went to Nha Trang with my family by train. We stayed at a small hotel near the beach. Every morning, we swam in the sea and sunbathed. We also visited Vinpearl and ate fresh seafood. It was a wonderful trip!',
              },
              drills: [
                {
                  prompt: 'We ___ to Ha Long Bay two years ago.',
                  options: ['go', 'went', 'gone', 'going'],
                  answer: 1,
                  explain: '"two years ago" → Quá khứ đơn, V2 của go là went.',
                },
                {
                  prompt: 'Where ___ you yesterday evening? I called you twice.',
                  options: ['was', 'were', 'did', 'are'],
                  answer: 1,
                  explain: 'Chủ ngữ "you", không có động từ thường → dùng were.',
                },
                {
                  prompt: 'She ___ her camera on the bus, so she couldn’t take any photos.',
                  options: ['didn’t bring', 'didn’t brought', 'not brought', 'wasn’t bring'],
                  answer: 0,
                  explain: 'Phủ định Quá khứ đơn: didn’t + V nguyên mẫu (bring).',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r56',
        title: 'Review & Expansion: Units 5 & 6',
        duration: '15 phút',
        subtitle: 'Tổng ôn Present Continuous, Email gap-fills & Past Simple (Trang 65–71)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion — Units 5 & 6',
              pages: 'Trang 65–71',
              covers: 'Drills A–N: Present Continuous, Present Simple vs Continuous, Past Simple (regular/irregular) & sửa lỗi sai.',
              drills: [
                {
                  section: 'Drills A–G: Present Simple vs Present Continuous',
                  instruction: 'Chọn thì đúng cho ngữ cảnh email / hội thoại.',
                  items: [
                    {
                      prompt: 'Look! Nam ___ a traditional ao dai for the school festival.',
                      options: ['wears', 'is wearing', 'wore', 'wear'],
                      answer: 1,
                      explain: 'Có "Look!" → hành động đang diễn ra → is wearing.',
                    },
                    {
                      prompt: 'In Vietnam, people always ___ their houses before Tet.',
                      options: ['clean', 'are cleaning', 'cleaned', 'cleans'],
                      answer: 0,
                      explain: 'Phong tục lặp lại + "always" → Hiện tại đơn (clean).',
                    },
                  ],
                },
                {
                  section: 'Drills H–N: Past Simple & Error Correction',
                  instruction: 'Tìm đáp án đúng cho câu Quá khứ đơn.',
                  items: [
                    {
                      prompt: 'Did you ___ your passport before leaving the hotel?',
                      options: ['checked', 'checking', 'check', 'checks'],
                      answer: 2,
                      explain: 'Sau trợ động từ "Did" luôn dùng động từ nguyên mẫu (check).',
                    },
                    {
                      prompt: 'Tìm phần SAI trong câu: "Yesterday, I (A) go to the beach and (B) swam with (C) my friends (D) all afternoon."',
                      options: ['(A) go → went', '(B) swam → swim', '(C) my → mine', '(D) all → every'],
                      answer: 0,
                      explain: 'Có "Yesterday" nên (A) go phải chia quá khứ thành went.',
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
        id: 'q-eng-m3-1',
        question: 'Listen! Someone ___ at the door.',
        options: ['knocks', 'is knocking', 'knocked', 'knock'],
        correctIndex: 1,
        explanation: 'Dấu hiệu "Listen!" → Hiện tại tiếp diễn (is knocking).',
      },
      {
        id: 'q-eng-m3-2',
        question: 'My family ___ a great time in Da Nang last month.',
        options: ['have', 'has', 'had', 'having'],
        correctIndex: 2,
        explanation: '"last month" → Quá khứ đơn, V2 của have là had.',
      },
      {
        id: 'q-eng-m3-3',
        question: 'Từ nào có đuôi "-ed" phát âm là /ɪd/?',
        options: ['watched', 'played', 'visited', 'cooked'],
        correctIndex: 2,
        explanation: 'visit kết thúc bằng /t/ nên visited đọc là /ˈvɪzɪtɪd/.',
      },
    ],
  },
]
