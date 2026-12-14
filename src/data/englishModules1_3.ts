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
        duration: '25 phút',
        subtitle: 'Jobs, Family, To Be, Possessives, Demonstratives & Present Simple',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 1,
              title: 'Family and Friends',
              pages: 'Trang 2–11',
              warmUp:
                'Giới thiệu bản thân, gia đình, nghề nghiệp; sử dụng động từ To Be, tính từ sở hữu (my, your, his, her, its, our, their), đại từ chỉ định (this/that/these/those) và thì Hiện tại đơn.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Jobs (Nghề nghiệp)',
                  items: [
                    { word: 'teacher', pos: 'n', meaning: 'giáo viên', example: 'My sister is an English teacher.', emoji: '👩‍🏫' },
                    { word: 'singer', pos: 'n', meaning: 'ca sĩ', example: 'He wants to be a famous singer.', emoji: '🎤' },
                    { word: 'doctor', pos: 'n', meaning: 'bác sĩ', example: 'My father works as a doctor.', emoji: '👨‍⚕️' },
                    { word: 'taxi driver', pos: 'n', meaning: 'tài xế taxi', example: 'His uncle is a taxi driver in Ho Chi Minh City.', emoji: '🚕' },
                    { word: 'shop assistant', pos: 'n', meaning: 'nhân viên bán hàng', example: 'Uyen is a friendly shop assistant.', emoji: '🧑‍💼' },
                    { word: 'worker', pos: 'n', meaning: 'công nhân', example: 'Many workers live near the factory.', emoji: '👷' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Daily Verbs & Collocations',
                  items: [
                    { word: 'go', pos: 'v', meaning: 'đi (go to school / go home / go out)', example: 'I go to college at 7 a.m.', emoji: '🚶' },
                    { word: 'have', pos: 'v', meaning: 'có / ăn (have breakfast / have a sister)', example: 'We have lunch at 11:30.', emoji: '🍽️' },
                    { word: 'play', pos: 'v', meaning: 'chơi (play tennis / play the piano)', example: 'Uncle Peter plays tennis on Sunday.', emoji: '🎾' },
                    { word: 'study', pos: 'v', meaning: 'học (study English / study business)', example: 'She studies English every evening.', emoji: '📖' },
                    { word: 'do', pos: 'v', meaning: 'làm (do homework / do exercises)', example: 'I do my homework at night.', emoji: '📝' },
                    { word: 'eat', pos: 'v', meaning: 'ăn (eat rice / eat out)', example: 'He eats breakfast at 6:30.', emoji: '🥐' },
                    { word: 'work', pos: 'v', meaning: 'làm việc (work in a café / work for a company)', example: 'Peter works part-time at a café.', emoji: '💼' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Verb "Be", Possessives & Demonstratives (Trang 3–5)',
                  summary:
                    'Bài đọc mẫu trong giáo trình: "My name is Trinh. I’m 20 years old. I’m from Dong Nai, but now I’m at a college in Ho Chi Minh City. I have two sisters, Thanh and Uyen. Thanh is 19. She’s a student, too. Uyen isn’t a student. She’s a shop assistant."',
                  table: {
                    headers: ['Chủ ngữ', 'To Be (+)', 'To Be (-)', 'Tính từ sở hữu'],
                    rows: [
                      ['I', 'am (’m)', 'am not', 'my'],
                      ['He / She / It', 'is (’s)', 'is not (isn’t)', 'his / her / its'],
                      ['You / We / They', 'are (’re)', 'are not (aren’t)', 'your / our / their'],
                    ],
                  },
                  notes: [
                    'Demonstratives: This (đây - số ít gần), That (kia - số ít xa), These (những cái này - số nhiều gần), Those (những cái kia - số nhiều xa).',
                    'Câu hỏi với To Be: Đảo Am / Is / Are lên đầu câu (Are you from Hue? — Yes, I am / No, I’m not).',
                  ],
                },
                {
                  title: '2. Present Simple (Thì Hiện tại đơn — Trang 9–10)',
                  summary:
                    'Diễn tả thói quen hằng ngày, sự thật hiển nhiên hoặc nghề nghiệp cố định.',
                  table: {
                    headers: ['Dạng câu', 'I / You / We / They', 'He / She / It'],
                    rows: [
                      ['Khẳng định (+)', 'S + V (nguyên mẫu)', 'S + V-s / -es (goes, studies, speaks)'],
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
              listening: {
                title: 'Listening: Alex & Carey talking about family (Trang 6–7)',
                instruction: 'Tải file nghe của lớp hoặc nghe giọng đọc AI, sau đó trả lời các câu hỏi True/False và thông tin gia đình Anna.',
                transcript: [
                  'Alex: Look at this photo of my family, Carey.',
                  'Carey: Who is the old man with the walking stick?',
                  'Alex: That’s my grandpa. He is 85 years old and he walks with a stick, but he is still very cheerful.',
                  'Carey: And who is that man playing tennis?',
                  'Alex: That’s my uncle Peter. He loves sports and plays tennis every weekend.',
                  'Carey: Is that your sister playing the piano?',
                  'Alex: No, that’s my cousin Mary. She speaks three languages—English, French, and Vietnamese—and she plays the piano very well.',
                ],
                exercises: [
                  {
                    title: 'Task 1: True (Đúng) or False (Sai) — Alex’s Family',
                    items: [
                      { prompt: 'Alex’s grandpa is 85 years old.', options: ['True', 'False'], answer: 0, explain: 'Trong hội thoại: "He is 85 years old".' },
                      { prompt: 'Alex’s grandpa can run fast without a stick.', options: ['True', 'False'], answer: 1, explain: 'Ông phải đi bằng gậy ("he walks with a stick").' },
                      { prompt: 'Uncle Peter plays tennis every weekend.', options: ['True', 'False'], answer: 0, explain: 'Trong bài: "my uncle Peter... plays tennis every weekend".' },
                      { prompt: 'Mary is Alex’s sister.', options: ['True', 'False'], answer: 1, explain: 'Mary là chị/em họ ("my cousin Mary"), không phải em gái.' },
                      { prompt: 'Mary can speak three languages and play the piano.', options: ['True', 'False'], answer: 0, explain: 'Mary nói 3 thứ tiếng và chơi piano rất giỏi.' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: My friend Minh (Trang 8–9)',
                paragraphs: [
                  'My friend Minh is from Ho Chi Minh City, Vietnam. He is a businessman. His wife’s name is Jane, and she is from Boston in the United States. They live in France now because Minh works for an international company in Paris.',
                  'At home, they speak three languages: English, French, and Vietnamese. Minh and Jane have two children—a daughter, Rose, and a son, Jack. Both Rose and Jack go to an international school near their house. They are happy and friendly.',
                ],
                questions: [
                  { prompt: 'Where is Minh from?', options: ['Hanoi', 'Ho Chi Minh City', 'Boston', 'Paris'], answer: 1, explain: 'Đoạn 1: "My friend Minh is from Ho Chi Minh City, Vietnam."' },
                  { prompt: 'Where is Minh’s wife Jane from?', options: ['France', 'Vietnam', 'The United States (Boston)', 'England'], answer: 2, explain: 'Đoạn 1: "she is from Boston in the United States."' },
                  { prompt: 'Where do Minh and Jane live now?', options: ['In Vietnam', 'In France', 'In the USA', 'In Australia'], answer: 1, explain: 'Đoạn 1: "They live in France now".' },
                  { prompt: 'How many languages do they speak at home?', options: ['One', 'Two', 'Three', 'Four'], answer: 2, explain: 'Đoạn 2: "they speak three languages: English, French, and Vietnamese."' },
                  { prompt: 'What are their children’s names?', options: ['Tom and Jerry', 'Rose and Jack', 'Alex and Carey', 'Thanh and Uyen'], answer: 1, explain: 'Đoạn 2: "a daughter, Rose, and a son, Jack."' },
                  { prompt: 'True or False: Minh and Jane’s children go to an international school.', options: ['True', 'False'], answer: 0, explain: 'Đoạn 2: "Both Rose and Jack go to an international school near their house."' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking & Writing: Giới thiệu bản thân (Peter & Nga — Trang 10–11)',
                phrases: [
                  { en: 'Where are you from? — I’m from Dong Nai.', vi: 'Bạn đến từ đâu? — Tôi đến từ Đồng Nai.' },
                  { en: 'What do you do? — I’m a college student.', vi: 'Bạn làm nghề gì? — Tôi là sinh viên cao đẳng.' },
                  { en: 'Do you live with your family? — Yes, I live with my parents.', vi: 'Bạn sống cùng gia đình chứ? — Vâng, tôi sống với bố mẹ.' },
                  { en: 'What does your sister do? — She is a shop assistant.', vi: 'Chị bạn làm nghề gì? — Chị ấy là nhân viên bán hàng.' },
                ],
                writingPrompt: 'So sánh Peter (Sydney, Australia — sinh viên kinh doanh, làm thêm quán cà phê) và Nga (TP.HCM — nhân viên văn phòng, ở căn hộ với hai chị, học tiếng Anh buổi tối).',
                sample:
                  'My name is Nga. I am 22 years old and I live in an apartment in Ho Chi Minh City with my two sisters. I am an office worker. In my free time, I often go to the cinema with my friends, and I study English in the evening.',
              },
              drills: [
                { prompt: 'Thanh and Uyen ___ my sisters. (Exercise C)', options: ['am', 'is', 'are', 'be'], answer: 2, explain: 'Chủ ngữ số nhiều (Thanh and Uyen) đi với are.' },
                { prompt: 'Uyen ___ a student. She is a shop assistant.', options: ['am not', 'isn’t', 'aren’t', 'doesn’t'], answer: 1, explain: 'Uyen là ngôi thứ 3 số ít → phủ định dùng isn’t.' },
                { prompt: '___ are my parents over there. (Exercise G)', options: ['This', 'That', 'These', 'Those'], answer: 3, explain: '"parents" là số nhiều, "over there" chỉ vị trí xa → Those.' },
                { prompt: 'Look at ___ photo in my hand.', options: ['this', 'that', 'these', 'those'], answer: 0, explain: '"photo" số ít và đang cầm trên tay (gần) → this.' },
                { prompt: '___ your brother work in a bank?', options: ['Do', 'Does', 'Is', 'Are'], answer: 1, explain: 'Câu hỏi Hiện tại đơn với động từ thường "work" và chủ ngữ "your brother" → Does.' },
                { prompt: 'Minh ___ to college by bus every morning.', options: ['go', 'goes', 'going', 'is go'], answer: 1, explain: 'Ngôi thứ 3 số ít (Minh) + động từ tận cùng -o → goes.' },
                { prompt: 'They ___ watch TV on weekdays because they are busy.', options: ['don’t', 'doesn’t', 'aren’t', 'isn’t'], answer: 0, explain: 'Phủ định Hiện tại đơn với chủ ngữ "They" → don’t.' },
                { prompt: 'That is my uncle. ___ name is Peter.', options: ['My', 'Her', 'His', 'Their'], answer: 2, explain: 'Uncle (chú/bác - nam) → tính từ sở hữu là His.' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u2',
        title: 'Unit 2: Leisure Time',
        duration: '25 phút',
        subtitle: 'Sports (play/do/go), Adverbs of Frequency & Can / Can’t',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 2,
              title: 'Leisure Time',
              pages: 'Trang 12–19',
              warmUp:
                'Nói về sở thích và hoạt động lúc rảnh; phân biệt động từ đi với môn thể thao (play/do/go), trạng từ tần suất (0%–100%) và động từ khuyết thiếu Can/Can’t.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Action Verbs & Sports (Trang 12–13)',
                  items: [
                    { word: 'play (football / tennis / badminton / volleyball)', pos: 'v', meaning: 'chơi môn thể thao có bóng hoặc thi đấu đối kháng', example: 'We play badminton after class.', emoji: '🏸' },
                    { word: 'do (karate / yoga / aerobics / track and field)', pos: 'v', meaning: 'tập võ thuật hoặc thể dục cá nhân', example: 'She does yoga every morning.', emoji: '🧘' },
                    { word: 'go (swimming / jogging)', pos: 'v', meaning: 'đi tập môn kết thúc bằng -ing', example: 'He goes jogging in the park.', emoji: '🏃' },
                    { word: 'swim / jump / ski / draw / ride / sing', pos: 'v', meaning: 'bơi / nhảy / trượt tuyết / vẽ / cưỡi (xe đạp) / hát', example: 'Can you ride a bicycle?', emoji: '🚴' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Free-time Activities (Trang 17–18)',
                  items: [
                    { word: 'listening to music', pos: 'n-phr', meaning: 'nghe nhạc', example: 'I like listening to country music.', emoji: '🎧' },
                    { word: 'surfing the internet', pos: 'n-phr', meaning: 'lướt mạng internet', example: 'Teenagers enjoy surfing the internet.', emoji: '🌐' },
                    { word: 'taking photos', pos: 'n-phr', meaning: 'chụp ảnh', example: 'She loves taking photos of nature.', emoji: '📷' },
                    { word: 'reading books / magazines', pos: 'n-phr', meaning: 'đọc sách / tạp chí', example: 'My dad likes reading magazines.', emoji: '📚' },
                    { word: 'playing video games / basketball', pos: 'n-phr', meaning: 'chơi điện tử / bóng rổ', example: 'Alex plays video games at weekends.', emoji: '🎮' },
                    { word: 'watching films / dancing / drawing', pos: 'n-phr', meaning: 'xem phim / nhảy múa / vẽ tranh', example: 'We enjoy watching films together.', emoji: '🎬' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Adverbs of Frequency (Trạng từ tần suất — Trang 13–14)',
                  summary:
                    'Bài mẫu trong sách ("Peter’s Sunday"): "On Sunday, Peter usually gets up late. He does judo and plays chess in the morning. In the afternoon, he goes to the park and plays football with friends. In the evening, he always does his homework, then goes to the gym for yoga until 10 p.m."',
                  table: {
                    headers: ['Mức độ', 'Trạng từ', 'Nghĩa tiếng Việt', 'Ví dụ'],
                    rows: [
                      ['100%', 'always', 'luôn luôn', 'I always brush my teeth before bed.'],
                      ['80%', 'usually', 'thường xuyên', 'She usually goes jogging at 6 a.m.'],
                      ['60%', 'often', 'thường', 'We often play football on Sunday.'],
                      ['40%', 'sometimes', 'thỉnh thoảng', 'He sometimes eats out.'],
                      ['10%', 'hardly ever', 'hầu như không', 'They hardly ever watch TV.'],
                      ['0%', 'never', 'không bao giờ', 'I never drink coffee at night.'],
                    ],
                  },
                  notes: [
                    'Vị trí: Đứng TRƯỚC động từ thường (I always go...) và SAU động từ To Be (She is always early).',
                  ],
                },
                {
                  title: '2. Modal Verb: Can / Can’t (Trang 18)',
                  summary:
                    'Diễn tả khả năng làm được việc gì (/kæn/ khi nhấn, /kɑːnt/ phủ định). Động từ theo sau luôn ở dạng nguyên mẫu không "to".',
                  table: {
                    headers: ['Dạng', 'Cấu trúc', 'Ví dụ'],
                    rows: [
                      ['Khẳng định (+)', 'S + can + V (nguyên mẫu)', 'She can speak English and Chinese.'],
                      ['Phủ định (-)', 'S + can’t (cannot) + V', 'I can’t drive a car.'],
                      ['Nghi vấn (?)', 'Can + S + V?', 'Can you play the guitar? — Yes, I can.'],
                    ],
                  },
                },
              ],
              listening: {
                title: 'Listening: Free-time Activities & Frequency (Trang 14–15)',
                instruction: 'Nghe đoạn hội thoại giữa Uyen, Carey và Alex về các môn thể thao và tần suất tập luyện.',
                transcript: [
                  'Carey: Do you do much exercise, Uyen?',
                  'Uyen: Well, I usually go jogging in the morning and sometimes go swimming on weekends.',
                  'Alex: How about riding bicycles? I ride my bicycle to school every day and play video games in the evening.',
                  'Carey: I don’t play video games. I like taking walks in the park and playing golf with my dad on Sundays.',
                ],
                exercises: [
                  {
                    title: 'Listening Comprehension (MCQs)',
                    items: [
                      { prompt: 'What does Uyen usually do in the morning?', options: ['Plays golf', 'Goes jogging', 'Plays video games', 'Rides a horse'], answer: 1, explain: 'Uyen nói: "I usually go jogging in the morning".' },
                      { prompt: 'Who rides a bicycle to school every day?', options: ['Carey', 'Uyen', 'Alex', 'Peter'], answer: 2, explain: 'Alex nói: "I ride my bicycle to school every day".' },
                      { prompt: 'What does Carey like doing with her dad on Sundays?', options: ['Playing golf', 'Swimming', 'Playing football', 'Doing karate'], answer: 0, explain: 'Carey thích đi dạo công viên và chơi golf cùng bố vào Chủ nhật.' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading 1: Mai on Saturdays (Trang 16)',
                paragraphs: [
                  'On Saturdays, Mai usually gets up at 7:30. After breakfast, she often goes shopping with her mum at the local market. In the afternoon, she listens to music in her room. Mai loves hip-hop music, while her sister prefers country music. She sometimes downloads MP3 songs from the internet.',
                  'In the evening, Mai goes to a youth club with her best friends. They play table tennis, chat, and practice English songs together.',
                ],
                questions: [
                  { prompt: 'Who does Mai often go shopping with on Saturday mornings?', options: ['Her sister', 'Her mum', 'Her teacher', 'Her cousin'], answer: 1, explain: 'Đoạn 1: "she often goes shopping with her mum".' },
                  { prompt: 'What kind of music does Mai love?', options: ['Country music', 'Rock music', 'Hip-hop music', 'Classical music'], answer: 2, explain: 'Đoạn 1: "Mai loves hip-hop music".' },
                  { prompt: 'Where does Mai go on Saturday evenings?', options: ['To the cinema', 'To a youth club', 'To the supermarket', 'To the gym'], answer: 1, explain: 'Đoạn 2: "Mai goes to a youth club with her best friends."' },
                ],
              },
              secondReading: {
                title: 'Reading 2: Hoa’s Second House in the Country (Trang 16–17)',
                paragraphs: [
                  'Hoa lives in an apartment in Ho Chi Minh City, but her family has a second house in a quiet village about one hour from the city. Every weekend, she visits her grandmother there.',
                  'Her grandmother has a big garden with many fruit trees and a small tennis court behind the house. Hoa loves playing tennis with her cousins and watching football on TV because she is a big football fan.',
                ],
                questions: [
                  { prompt: 'True or False: Hoa’s second house is three hours from Ho Chi Minh City.', options: ['True', 'False'], answer: 1, explain: 'Ngôi nhà cách TP.HCM khoảng 1 giờ đi ("about one hour from the city").' },
                  { prompt: 'True or False: Hoa’s grandmother has a garden and a tennis court.', options: ['True', 'False'], answer: 0, explain: 'Trong bài: "a big garden... and a small tennis court".' },
                  { prompt: 'True or False: Hoa dislikes watching football.', options: ['True', 'False'], answer: 1, explain: 'Hoa là người hâm mộ bóng đá cuồng nhiệt ("a big football fan").' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Asking about Abilities & Free Time',
                phrases: [
                  { en: 'What do you do in your free time? — I often listen to music.', vi: 'Bạn làm gì lúc rảnh? — Tôi thường nghe nhạc.' },
                  { en: 'How often do you go swimming? — Twice a week.', vi: 'Bạn đi bơi bao lâu một lần? — Hai lần một tuần.' },
                  { en: 'Can you play badminton? — Yes, I can, a little.', vi: 'Bạn biết chơi cầu lông không? — Có, một chút.' },
                ],
                writingPrompt: 'Viết 4–5 câu về thói quen ngày Chủ nhật và khả năng của bản thân (dùng trạng từ tần suất + can/can’t).',
                sample:
                  'On Sundays, I usually get up at 7:00 and go jogging in the park. In the afternoon, I often play badminton with my friends. I can swim very well, but I can’t ski. In the evening, I always prepare my lessons for Monday.',
              },
              drills: [
                { prompt: 'My sister ___ yoga three times a week.', options: ['plays', 'does', 'goes', 'makes'], answer: 1, explain: 'Yoga là môn tập cá nhân không dùng bóng → do yoga.' },
                { prompt: 'They ___ swimming at the sports center every Sunday.', options: ['go', 'play', 'do', 'take'], answer: 0, explain: 'Hoạt động có đuôi -ing (swimming) → go swimming.' },
                { prompt: 'She ___ late for class. She is very punctual.', options: ['never is', 'is never', 'never be', 'doesn’t never'], answer: 1, explain: 'Trạng từ tần suất (never) đứng SAU động từ To Be (is).' },
                { prompt: '___ you speak French? — No, I can’t.', options: ['Do', 'Are', 'Can', 'Does'], answer: 2, explain: 'Câu trả lời là "No, I can’t" → câu hỏi dùng Can.' },
                { prompt: 'He can ___ the guitar very well.', options: ['plays', 'to play', 'playing', 'play'], answer: 3, explain: 'Sau modal verb "can" dùng động từ nguyên mẫu không "to".' },
                { prompt: 'Choose the correct word: "___ the internet"', options: ['surf', 'ride', 'play', 'do'], answer: 0, explain: 'Cụm cố định: surf the internet (lướt mạng).' },
                { prompt: 'Peter ___ his homework in the evening.', options: ['always do', 'do always', 'always does', 'does always'], answer: 2, explain: 'Trạng từ tần suất "always" đứng trước động từ thường "does".' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r1',
        title: 'Review & Expansion: Units 1–2',
        duration: '20 phút',
        subtitle: 'Tổng hợp bài tập To Be, Present Simple, Word Order, Can/Can’t (Trang 20–23)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion 1 & 2 (Drills A–J)',
              pages: 'Trang 20–23',
              covers: 'Ôn tập To Be (am/is/are), Present Simple (+ / - / ?), trật tự từ và Can/Can’t.',
              drills: [
                {
                  section: 'Part A–C: Verb "Be" & Questions',
                  instruction: 'Chọn dạng đúng của động từ To Be.',
                  items: [
                    { prompt: 'I ___ a college student and my brother ___ an engineer.', options: ['am / is', 'is / are', 'am / are', 'are / is'], answer: 0, explain: 'I → am; my brother (ngôi thứ 3 số ít) → is.' },
                    { prompt: '___ your parents at home right now?', options: ['Is', 'Are', 'Do', 'Am'], answer: 1, explain: 'Your parents (số nhiều) → Are.' },
                    { prompt: 'No, they ___. They are at work.', options: ['isn’t', 'don’t', 'aren’t', 'not'], answer: 2, explain: 'Trả lời phủ định với they → aren’t.' },
                  ],
                },
                {
                  section: 'Part D–H: Present Simple & Word Order',
                  instruction: 'Hoàn thành câu khẳng định, phủ định và câu hỏi thì Hiện tại đơn.',
                  items: [
                    { prompt: 'She ___ (study) English every Monday and Wednesday.', options: ['study', 'studys', 'studies', 'is study'], answer: 2, explain: 'Phụ âm d + y → đổi y thành ies: studies.' },
                    { prompt: 'Order the words: usually / on / football / Sunday / plays / he', options: ['He plays usually football on Sunday.', 'He usually plays football on Sunday.', 'Usually he football plays on Sunday.', 'He plays football usually on Sunday.'], answer: 1, explain: 'Trạng từ tần suất "usually" đứng trước động từ thường "plays".' },
                    { prompt: 'My father ___ coffee in the evening.', options: ['don’t drink', 'doesn’t drinks', 'doesn’t drink', 'isn’t drink'], answer: 2, explain: 'Phủ định Hiện tại đơn ngôi thứ 3 số ít: doesn’t + V nguyên mẫu.' },
                    { prompt: '___ she ___ near the train station?', options: ['Does / live', 'Do / lives', 'Is / live', 'Does / lives'], answer: 0, explain: 'Câu hỏi với động từ thường "live" → Does + S + V nguyên mẫu.' },
                  ],
                },
                {
                  section: 'Part I–J: Can / Can’t',
                  instruction: 'Sắp xếp câu và chọn đáp án đúng với Can/Can’t.',
                  items: [
                    { prompt: 'Order: swim / can / well / very / sister / my', options: ['My sister can swim very well.', 'Can my sister swim very well.', 'My sister swim can very well.', 'My very well can swim sister.'], answer: 0, explain: 'S + can + V + trạng ngữ chỉ cách thức.' },
                    { prompt: 'I don’t have a driving license, so I ___ drive a car.', options: ['can', 'can’t', 'am not', 'don’t can'], answer: 1, explain: 'Không có bằng lái → không thể lái xe: can’t.' },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    quiz: [],
  },

  /* ------------------------------------------------------------------------ */
  /* MODULE 2: UNITS 3 & 4 + REVIEW 3–4                                       */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m2',
    number: 'Module 2 (Units 3–4)',
    title: 'Places, Food & Drink',
    description:
      'Địa điểm thành phố, chỉ đường, There is/are, giới từ vị trí, a/an/some/any, How much/How many và Should/Shouldn’t.',
    lessons: [
      {
        id: 'eng-u3',
        title: 'Unit 3: Places',
        duration: '25 phút',
        subtitle: 'Places in Town, Prepositions, There is/are & Giving Directions',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 3,
              title: 'Places',
              pages: 'Trang 24–34',
              warmUp:
                'Mô tả địa điểm trong thành phố và đồ vật trong phòng; sử dụng There is/There are, 8 giới từ chỉ vị trí và mẫu câu hỏi/chỉ đường.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Places in Town & Opposite Adjectives (Trang 24–25)',
                  items: [
                    { word: 'cinema / bank / hotel / library', pos: 'n', meaning: 'rạp chiếu phim / ngân hàng / khách sạn / thư viện', example: 'There is a quiet library near my college.', emoji: '🏛️' },
                    { word: 'train station / supermarket / restaurant', pos: 'n', meaning: 'ga tàu / siêu thị / nhà hàng', example: 'The supermarket is opposite the post office.', emoji: '🚉' },
                    { word: 'post office / coffee shop / shopping mall', pos: 'n', meaning: 'bưu điện / quán cà phê / trung tâm mua sắm', example: 'Let’s meet at the coffee shop.', emoji: '☕' },
                    { word: 'expensive ↔ cheap', pos: 'adj', meaning: 'đắt ↔ rẻ', example: 'Seafood here is fresh and cheap.', emoji: '🏷️' },
                    { word: 'busy ↔ quiet', pos: 'adj', meaning: 'nhộn nhịp ↔ yên tĩnh', example: 'The street is busy during rush hour.', emoji: '🏙️' },
                    { word: 'great ↔ terrible / friendly ↔ unfriendly / exciting ↔ boring', pos: 'adj', meaning: 'tuyệt vời ↔ tệ / thân thiện ↔ không thân thiện / thú vị ↔ nhàm chán', example: 'Local people are very friendly.', emoji: '😊' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Bedroom & Living Room Objects (Trang 33–34)',
                  items: [
                    { word: 'bed / pillow / carpet / lamp', pos: 'n', meaning: 'giường / gối / thảm trải sàn / đèn bàn', example: 'There is a lamp on the table next to my bed.', emoji: '🛏️' },
                    { word: 'chair / armchair / table / wall', pos: 'n', meaning: 'ghế / ghế bành / bàn / bức tường', example: 'There are two posters on the wall.', emoji: '🪑' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. There is / There are & a / an / some / any (Trang 26–27)',
                  summary:
                    'Dùng để nói có cái gì ở đâu. Chú ý quy tắc dùng some (khẳng định) và any (phủ định, nghi vấn).',
                  table: {
                    headers: ['Cấu trúc', 'Danh từ số ít / không đếm được', 'Danh từ số nhiều'],
                    rows: [
                      ['Khẳng định (+)', 'There is a / an / some...', 'There are some / two...'],
                      ['Phủ định (-)', 'There isn’t a / an / any...', 'There aren’t any...'],
                      ['Nghi vấn (?)', 'Is there a / an / any...?', 'Are there any...?'],
                    ],
                  },
                },
                {
                  title: '2. Prepositions of Place (8 Giới từ vị trí — Trang 27–28)',
                  summary: 'Xác định vị trí đồ vật và địa điểm trên bản đồ.',
                  table: {
                    headers: ['Giới từ', 'Nghĩa', 'Ví dụ'],
                    rows: [
                      ['in / on / under', 'trong / trên / dưới', 'The keys are on the table; the shoes are under the bed.'],
                      ['in front of ↔ behind', 'phía trước ↔ phía sau', 'The car is in front of the house.'],
                      ['between / near / opposite', 'ở giữa / gần / đối diện', 'The bank is between the hotel and the café.'],
                    ],
                  },
                },
              ],
              listening: {
                title: 'Listening: Uyen’s New Bedroom & Cleaning Up (Trang 28–29)',
                instruction: 'Nghe hội thoại về phòng ngủ mới của Uyên và lúc Alex giúp Uyên tìm đồ vật bị thất lạc.',
                transcript: [
                  'Alex: Wow, Uyen, your new bedroom is nice, but it’s a bit messy! Where are your magazines?',
                  'Uyen: Oh, they are on the floor under the bed.',
                  'Alex: What about the remote control for the TV?',
                  'Uyen: I think it’s between the pillows on the sofa.',
                  'Alex: And look, your keys are in front of the lamp, and your baseball cap is behind the door!',
                  'Uyen: Thanks, Alex! Can you also find my glasses and my belt? My glasses are on the desk and my belt is in the armchair.',
                ],
                exercises: [
                  {
                    title: 'Task: Locate Uyen’s items',
                    items: [
                      { prompt: 'Where are Uyen’s magazines?', options: ['On the desk', 'Under the bed', 'In the bag', 'On the wall'], answer: 1, explain: 'Trong hội thoại: "they are on the floor under the bed".' },
                      { prompt: 'Where is the remote control?', options: ['Between the pillows', 'Behind the door', 'Under the chair', 'In the kitchen'], answer: 0, explain: 'Trong bài: "between the pillows on the sofa".' },
                      { prompt: 'Where are Uyen’s keys?', options: ['In front of the lamp', 'On the bed', 'Behind the TV', 'Next to the window'], answer: 0, explain: 'Trong bài: "your keys are in front of the lamp".' },
                      { prompt: 'Where is the baseball cap?', options: ['On the carpet', 'Behind the door', 'In the drawer', 'On the table'], answer: 1, explain: 'Trong bài: "your baseball cap is behind the door".' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: Da Nang City — A Worth-Living City in Vietnam (Trang 32–33)',
                paragraphs: [
                  'Da Nang is one of the cleanest and most modern coastal cities in central Vietnam. Visitors love walking across the famous Dragon Bridge, which breathes fire and water on weekend nights, and relaxing on My Khe Beach with its white sand and clear blue water.',
                  'Besides beaches, tourists can explore Ngu Hanh Son (Marble Mountains), go shopping at local markets, or play golf and tennis at modern resorts. Da Nang is also well-known for fresh, delicious seafood at reasonable prices. Best of all, the people here are honest, warm, and friendly.',
                ],
                questions: [
                  { prompt: 'What is special about Dragon Bridge on weekend nights?', options: ['It closes to cars', 'It breathes fire and water', 'It has a night market on top', 'It turns off all lights'], answer: 1, explain: 'Đoạn 1: "breathes fire and water on weekend nights".' },
                  { prompt: 'What is My Khe Beach famous for?', options: ['Big shopping malls', 'White sand and clear blue water', 'Old train stations', 'Snowy mountains'], answer: 1, explain: 'Đoạn 1: "white sand and clear blue water".' },
                  { prompt: 'How are the people in Da Nang described?', options: ['Busy and quiet', 'Honest, warm, and friendly', 'Shy and serious', 'Unfriendly'], answer: 1, explain: 'Đoạn 2: "honest, warm, and friendly".' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Giving Directions (Chỉ đường — Trang 30–31)',
                phrases: [
                  { en: 'Excuse me, how can I get to the post office?', vi: 'Xin lỗi, làm sao để tôi đi tới bưu điện?' },
                  { en: 'Go along this street and go past the bank.', vi: 'Đi dọc theo con đường này và đi qua ngân hàng.' },
                  { en: 'Turn left at the traffic lights. It’s opposite the supermarket.', vi: 'Rẽ trái ở đèn giao thông. Nó nằm đối diện siêu thị.' },
                ],
                writingPrompt: 'Mô tả khu phố hoặc căn phòng của bạn (dùng There is/are và giới từ vị trí).',
                sample:
                  'My bedroom is small but clean and quiet. There is a comfortable bed near the window. On the desk, there is a lamp and my laptop. Opposite my bed, there is a bookshelf with many English books.',
              },
              drills: [
                { prompt: '___ a post office near your house?', options: ['Are there', 'Is there', 'There is', 'Have there'], answer: 1, explain: '"a post office" là danh từ số ít → Is there.' },
                { prompt: 'There aren’t ___ cinemas in this small village.', options: ['some', 'a', 'any', 'an'], answer: 2, explain: 'Câu phủ định dùng "any" với danh từ số nhiều.' },
                { prompt: 'The pharmacy is ___ the bank and the bakery.', options: ['opposite', 'between', 'under', 'in'], answer: 1, explain: 'Cấu trúc "between A and B" (ở giữa A và B).' },
                { prompt: 'Go ___ the street and turn right at the corner.', options: ['along', 'under', 'between', 'on'], answer: 0, explain: 'Chỉ đường: go along the street (đi dọc theo đường).' },
                { prompt: 'This restaurant is too ___. Let’s find a cheaper one.', options: ['cheap', 'quiet', 'expensive', 'friendly'], answer: 2, explain: 'Tìm quán rẻ hơn ("cheaper") → quán này quá đắt (expensive).' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u4',
        title: 'Unit 4: Food and Drink',
        duration: '25 phút',
        subtitle: 'Countable/Uncountable, How much/many & Should/Shouldn’t',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 4,
              title: 'Food and Drink',
              pages: 'Trang 35–43',
              warmUp:
                'Phân loại thực phẩm & đồ uống; phân biệt danh từ đếm được / không đếm được, đặt câu hỏi với How much / How many và đưa ra lời khuyên với Should / Shouldn’t.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Food Groups (Trang 35–36)',
                  items: [
                    { word: 'fish / salmon / prawn', pos: 'n', meaning: 'cá / cá hồi / tôm', example: 'Grilled salmon is healthy.', emoji: '🐟' },
                    { word: 'beefsteak / chicken', pos: 'n', meaning: 'bít tết bò / thịt gà', example: 'I’d like chicken with rice.', emoji: '🍗' },
                    { word: 'cheese / butter', pos: 'n', meaning: 'phô mai / bơ', example: 'Do we have any butter for the bread?', emoji: '🧀' },
                    { word: 'bananas / oranges / carrots / potatoes / mushrooms', pos: 'n', meaning: 'chuối / cam / cà rốt / khoai tây / nấm', example: 'Eat more carrots and oranges.', emoji: '🥕' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Drinks (Trang 36)',
                  items: [
                    { word: 'lemon juice / smoothies / mineral water', pos: 'n', meaning: 'nước chanh / sinh tố / nước khoáng', example: 'A glass of lemon juice, please.', emoji: '🥤' },
                    { word: 'tea / coffee / soft drinks / beer / wine', pos: 'n', meaning: 'trà / cà phê / nước ngọt / bia / rượu vang', example: 'You shouldn’t drink too many soft drinks.', emoji: '☕' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Countable vs Uncountable & How much / How many (Trang 37–40)',
                  summary:
                    'Danh từ đếm được (banana, carrot, egg, apple) có dạng số nhiều (-s/-es); danh từ không đếm được (cheese, butter, rice, milk, coffee) luôn ở số ít.',
                  table: {
                    headers: ['Từ hỏi', 'Loại danh từ', 'Ví dụ'],
                    rows: [
                      ['How many + N(s/es)...?', 'Danh từ đếm được số nhiều', 'How many eggs do we need?'],
                      ['How much + N(không đếm được)...?', 'Danh từ không đếm được / hỏi giá', 'How much milk is there in the fridge?'],
                    ],
                  },
                },
                {
                  title: '2. Giving Advice: Should / Shouldn’t (Trang 42–43)',
                  summary:
                    'Hội thoại Frank & Susan: Frank ăn quá nhiều đồ ăn nhanh nên mệt → Susan khuyên dùng "should / shouldn’t + V nguyên mẫu".',
                  table: {
                    headers: ['Dạng', 'Công thức', 'Ví dụ'],
                    rows: [
                      ['Khuyên nên làm', 'S + should + V', 'You should drink more mineral water.'],
                      ['Khuyên không nên', 'S + shouldn’t + V', 'You shouldn’t eat fast food every day.'],
                    ],
                  },
                },
              ],
              listening: {
                title: 'Listening: Uyen & Carey — Food Preferences & Shopping (Trang 38)',
                instruction: 'Nghe đoạn trao đổi về sở thích ăn uống và danh sách đi chợ của Uyên và Carey.',
                transcript: [
                  'Carey: Uyen, do you like seafood like prawns and salmon?',
                  'Uyen: Yes, I love prawns, and I eat fruit like bananas and oranges every day. What about you?',
                  'Carey: I prefer chicken and potatoes, and I always drink green tea instead of soft drinks.',
                  'Uyen: Let’s buy two kilos of carrots, some cheese, and a bottle of mineral water for our picnic.',
                ],
                exercises: [
                  {
                    title: 'True or False: Food & Shopping',
                    items: [
                      { prompt: 'Uyen loves prawns and eats fruit every day.', options: ['True', 'False'], answer: 0, explain: 'Uyen nói: "I love prawns, and I eat fruit... every day".' },
                      { prompt: 'Carey prefers soft drinks to green tea.', options: ['True', 'False'], answer: 1, explain: 'Carey luôn uống trà xanh thay vì nước ngọt ("green tea instead of soft drinks").' },
                      { prompt: 'They plan to buy two kilos of carrots and a bottle of mineral water.', options: ['True', 'False'], answer: 0, explain: 'Đúng với danh sách đi chợ ở cuối hội thoại.' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: Restaurant Menu (Trang 41–42)',
                paragraphs: [
                  'MAIN COURSES: Beefsteak with chips (65,000 VND) | Grilled Chicken & Rice (45,000 VND) | Fried Salmon with vegetables (60,000 VND) | Seafood Noodles (40,000 VND).',
                  'DESSERTS & FRUIT: Chocolate Cake (25,000 VND) | Vanilla Ice-cream (15,000 VND) | Fresh Fruit Salad (20,000 VND) | Mixed Seasonal Fruit Plate (40,000 VND).',
                  'DRINKS: Mineral Water (10,000 VND) | Fresh Lemon Juice (20,000 VND) | Mango Smoothie (35,000 VND) | Hot Tea / Iced Coffee (15,000 VND).',
                ],
                questions: [
                  { prompt: 'Which main course is the most expensive?', options: ['Seafood Noodles', 'Grilled Chicken & Rice', 'Beefsteak with chips', 'Fried Salmon'], answer: 2, explain: 'Beefsteak with chips có giá 65,000 VND — cao nhất.' },
                  { prompt: 'How much are a Mango Smoothie and a Mineral Water together?', options: ['35,000 VND', '45,000 VND', '50,000 VND', '55,000 VND'], answer: 1, explain: '35,000 + 10,000 = 45,000 VND.' },
                  { prompt: 'True or False: Vanilla Ice-cream costs more than Chocolate Cake.', options: ['True', 'False'], answer: 1, explain: 'Kem 15,000 VND rẻ hơn bánh sô-cô-la 25,000 VND.' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Ordering Food & Giving Health Advice',
                phrases: [
                  { en: 'What would you like for your main course? — Grilled chicken, please.', vi: 'Bạn muốn dùng món chính gì? — Cho tôi gà nướng.' },
                  { en: 'I have a stomachache. — You shouldn’t eat spicy food.', vi: 'Tôi bị đau bụng. — Bạn không nên ăn đồ cay.' },
                ],
                writingPrompt: 'Đưa ra 4 lời khuyên ăn uống lành mạnh cho bạn bè bằng Should / Shouldn’t.',
                sample:
                  'To stay healthy, you should eat fresh vegetables and fruit every day. You should drink at least two liters of mineral water. You shouldn’t eat too much fast food, and you shouldn’t drink soft drinks late at night.',
              },
              drills: [
                { prompt: 'How ___ butter do you need for this cake?', options: ['many', 'much', 'any', 'some'], answer: 1, explain: 'Butter là danh từ không đếm được → How much.' },
                { prompt: 'How ___ carrots are there in the basket?', options: ['much', 'many', 'is', 'any'], answer: 1, explain: 'Carrots là danh từ đếm được số nhiều → How many.' },
                { prompt: 'Which word is UNCOUNTABLE?', options: ['banana', 'carrot', 'cheese', 'egg'], answer: 2, explain: 'Cheese (phô mai) là danh từ không đếm được.' },
                { prompt: 'You look tired. You ___ go to bed early tonight.', options: ['shouldn’t', 'should', 'can’t', 'mustn’t'], answer: 1, explain: 'Lời khuyên nên làm → should.' },
                { prompt: 'Error correction: "How many rice do we have?" → Sửa thành:', options: ['How much rice', 'How many rices', 'How much rices', 'No error'], answer: 0, explain: 'Rice không đếm được nên phải dùng How much rice.' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r2',
        title: 'Review & Expansion: Units 3–4',
        duration: '20 phút',
        subtitle: 'Tổng hợp There is/are, some/any, How much/How many (Trang 44–46)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion 3 & 4 (Drills A–G)',
              pages: 'Trang 44–46',
              covers: 'Ôn tập There is/are, some/any, trật tự câu hỏi và How much/How many.',
              drills: [
                {
                  section: 'Part A–D: There is/are & Some/Any',
                  instruction: 'Chọn đáp án đúng hoàn thành câu.',
                  items: [
                    { prompt: '___ two armchairs and a small table in the living room.', options: ['There is', 'There are', 'Is there', 'Are there'], answer: 1, explain: '"two armchairs" số nhiều → There are.' },
                    { prompt: 'Is there ___ orange juice in the fridge?', options: ['some', 'a', 'any', 'many'], answer: 2, explain: 'Câu hỏi với danh từ không đếm được → any.' },
                    { prompt: 'Order: any / aren’t / there / mushrooms / the pizza / on', options: ['There aren’t any mushrooms on the pizza.', 'There any aren’t mushrooms on the pizza.', 'Aren’t there any mushrooms on the pizza.', 'There mushrooms aren’t any on the pizza.'], answer: 0, explain: 'Câu phủ định: There aren’t any + N(s) + nơi chốn.' },
                  ],
                },
                {
                  section: 'Part E–G: How much / How many + is/are there',
                  instruction: 'Phân biệt danh từ đếm được và không đếm được.',
                  items: [
                    { prompt: 'How ___ sugar ___ in your coffee?', options: ['many / are there', 'much / is there', 'much / are there', 'many / is there'], answer: 1, explain: 'Sugar không đếm được → How much sugar is there.' },
                    { prompt: 'How ___ students ___ in your English class?', options: ['many / are there', 'much / is there', 'many / is there', 'much / are there'], answer: 0, explain: 'Students đếm được số nhiều → How many students are there.' },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    quiz: [],
  },

  /* ------------------------------------------------------------------------ */
  /* MODULE 3: UNITS 5 & 6 + REVIEW 5–6                                       */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m3',
    number: 'Module 3 (Units 5–6)',
    title: 'Special Occasions & Vacation',
    description:
      'Present Continuous, mô tả ngoại hình/trang phục, Halloween & Tết, Past Simple (was/were, V-ed/V2) và 20 động từ bất quy tắc.',
    lessons: [
      {
        id: 'eng-u5',
        title: 'Unit 5: Special Occasions',
        duration: '25 phút',
        subtitle: 'Appearance, Clothes, Present Continuous & Festivals',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 5,
              title: 'Special Occasions',
              pages: 'Trang 47–54',
              warmUp:
                'Mô tả ngoại hình (have/be), trang phục & màu sắc; phân biệt Hiện tại đơn và Hiện tại tiếp diễn, tìm hiểu lễ hội Halloween và Tết Nguyên Đán.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Describing Appearance (Trang 47)',
                  items: [
                    { word: 'have straight black hair / curly hair / blond hair', pos: 'v-phr', meaning: 'có tóc đen thẳng / tóc xoăn / tóc vàng hoe', example: 'She has long straight black hair.', emoji: '💇‍♀️' },
                    { word: 'have a mustache / a beard', pos: 'v-phr', meaning: 'có ria mép / bộ râu', example: 'My uncle has a beard.', emoji: '🧔' },
                    { word: 'be bald / tall / short / fat / thin', pos: 'adj', meaning: 'hói đầu / cao / thấp / béo / gầy', example: 'He is tall and thin.', emoji: '🧍' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Clothes & Colours (Trang 53)',
                  items: [
                    { word: 'dress / shirt / T-shirt / jacket', pos: 'n', meaning: 'váy liền / áo sơ mi / áo phông / áo khoác', example: 'She is wearing a red dress.', emoji: '👗' },
                    { word: 'trousers / jeans / shorts / shoes / boots', pos: 'n', meaning: 'quần tây / quần bò / quần đùi / giày / bốt', example: 'He usually wears jeans and boots.', emoji: '👖' },
                    { word: 'hat / scarf / gloves / tie', pos: 'n', meaning: 'mũ / khăn quàng / găng tay / cà vạt', example: 'Wear a scarf when it is cold.', emoji: '🧣' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Present Continuous (Thì Hiện tại tiếp diễn — Trang 48–49)',
                  summary:
                    'Diễn tả hành động đang xảy ra ngay tại thời điểm nói (now, right now, at the moment, at present, today, Look!, Listen!, Be quiet!).',
                  table: {
                    headers: ['Dạng câu', 'Công thức', 'Ví dụ'],
                    rows: [
                      ['Khẳng định (+)', 'S + am/is/are + V-ing', 'Look! They are dancing in the street.'],
                      ['Phủ định (-)', 'S + am/is/are + not + V-ing', 'He isn’t wearing a tie today.'],
                      ['Nghi vấn (?)', 'Am/Is/Are + S + V-ing?', 'Are you preparing for Tet now?'],
                    ],
                  },
                },
                {
                  title: '2. Present Simple vs Present Continuous (Trang 52)',
                  summary:
                    'Hiện tại đơn dùng cho thói quen/sở thích (like, prefer, understand, want) — những động từ chỉ trạng thái không chia tiếp diễn.',
                  notes: [
                    'Thói quen: Every year, we visit our grandparents at Tet.',
                    'Đang diễn ra: Right now, my mother is cooking banh chung.',
                  ],
                },
              ],
              listening: {
                title: 'Listening: Alex & Carey + Halloween Gap-fill (Trang 49–50)',
                instruction: 'Nghe phần mô tả lễ hội Halloween và kế hoạch cuối tuần của Alex & Carey.',
                transcript: [
                  'Halloween is a popular festival on October 31st. People wear fancy costumes and watch horror movies. Many towns organize special events with traditional food and live music bands.',
                  'Children go from house to house saying "Trick or treat!" to get sweets. Families carve pumpkin lanterns and play apple bobbing games.',
                ],
                exercises: [
                  {
                    title: 'Halloween Gap-fill (Trang 50)',
                    items: [
                      { prompt: 'Halloween is a popular ___ on October 31st.', options: ['festival', 'homework', 'weather', 'subject'], answer: 0, explain: 'Từ cần điền: festival (lễ hội).' },
                      { prompt: 'People wear ___ costumes and watch ___ movies.', options: ['fancy / horror', 'boring / quiet', 'cheap / busy', 'old / short'], answer: 0, explain: 'Trong sách: fancy costumes & horror movies.' },
                      { prompt: 'Children say "___ or treat!" and families carve pumpkin ___.', options: ['Trick / lanterns', 'Luck / chairs', 'Cake / tables', 'Gift / pillows'], answer: 0, explain: 'Cụm truyền thống: Trick or treat & pumpkin lanterns.' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: Tet in Vietnam (Trang 51)',
                paragraphs: [
                  'Tet, or Lunar New Year, is the biggest and most important festival in Vietnam. It usually takes place in late January or early February. Before Tet, people clean and decorate their houses with colorful flowers and plants such as peach blossoms and kumquat trees.',
                  'Families prepare traditional foods like banh chung (square sticky rice cakes) and mut (candied fruit). During the holiday, people visit pagodas to pray for good luck, visit relatives, and give children lucky money in red envelopes. Many families also go to amusement parks together.',
                ],
                questions: [
                  { prompt: 'When does Tet usually take place?', options: ['In October', 'In late January or early February', 'In December', 'In July'], answer: 1, explain: 'Đoạn 1: "in late January or early February".' },
                  { prompt: 'What traditional foods do families prepare for Tet?', options: ['Pizza and chips', 'Banh chung and mut', 'Beefsteak and cheese', 'Bread and butter'], answer: 1, explain: 'Đoạn 2: "banh chung and mut".' },
                  { prompt: 'What do adults give children in red envelopes?', options: ['Books', 'Lucky money', 'Toys', 'Tickets'], answer: 1, explain: 'Đoạn 2: "give children lucky money in red envelopes".' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Special Days (Trang 50–51)',
                phrases: [
                  { en: 'What is your favorite special occasion? — Tet and New Year’s Eve.', vi: 'Dịp đặc biệt bạn thích nhất là gì? — Tết và Giao thừa.' },
                  { en: 'What are you wearing today? — A white shirt and blue jeans.', vi: 'Hôm nay bạn mặc gì? — Áo sơ mi trắng và quần bò xanh.' },
                ],
                writingPrompt: 'Viết đoạn ngắn mô tả một người thân (ngoại hình, trang phục đang mặc) hoặc ngày lễ bạn thích.',
                sample:
                  'My favorite festival is Tet. Right now, my family is cleaning the house and buying peach blossoms. My mother is wearing a red jacket and cooking traditional food in the kitchen.',
              },
              drills: [
                { prompt: 'Listen! Someone ___ at the front door.', options: ['knocks', 'is knocking', 'knocked', 'knock'], answer: 1, explain: 'Có dấu hiệu "Listen!" → Hiện tại tiếp diễn: is knocking.' },
                { prompt: 'My father ___ a mustache and short black hair.', options: ['is', 'has', 'have', 'are'], answer: 1, explain: 'Mô tả tóc/râu dùng động từ "have/has".' },
                { prompt: 'He ___ tall and bald.', options: ['has', 'is', 'have', 'does'], answer: 1, explain: 'Mô tả chiều cao/hói đầu dùng To Be (is).' },
                { prompt: 'Right now I ___ what the teacher is saying. (not understand)', options: ['am not understanding', 'don’t understand', 'doesn’t understand', 'not understand'], answer: 1, explain: '"understand" là động từ trạng thái, không chia tiếp diễn → don’t understand.' },
                { prompt: 'What ___ your sister ___ at the moment?', options: ['does / do', 'is / doing', 'are / doing', 'do / doing'], answer: 1, explain: 'Dấu hiệu "at the moment" + "your sister" (số ít) → is ... doing.' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u6',
        title: 'Unit 6: Vacation',
        duration: '25 phút',
        subtitle: 'Vacation Activities, Past Simple (was/were, V-ed/V2) & Travel Items',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 6,
              title: 'Vacation',
              pages: 'Trang 55–64',
              warmUp:
                'Kể về kỳ nghỉ trong quá khứ bằng thì Quá khứ đơn (was/were, động từ có quy tắc V-ed và 20 động từ bất quy tắc); gọi tên 8 vật dụng du lịch thiết yếu.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Vacation Activities (Trang 55)',
                  items: [
                    { word: 'go sightseeing / go camping / go hiking', pos: 'v-phr', meaning: 'đi ngắm cảnh / đi cắm trại / đi bộ đường dài', example: 'We went sightseeing around Hanoi.', emoji: '🗺️' },
                    { word: 'sunbathe on the beach / visit pagodas', pos: 'v-phr', meaning: 'tắm nắng trên bãi biển / thăm chùa', example: 'They visited Tran Quoc Pagoda.', emoji: '🏖️' },
                    { word: 'go on a guided tour / stay on a farm', pos: 'v-phr', meaning: 'đi tour có hướng dẫn / ở nông trại', example: 'We went on a guided city tour.', emoji: '🚌' },
                  ],
                },
                {
                  title: 'Vocabulary 2: 8 Essential Vacation Items (Trang 62–63)',
                  items: [
                    { word: 'passport / map / camera / sunglasses', pos: 'n', meaning: 'hộ chiếu / bản đồ / máy ảnh / kính râm', example: 'Don’t forget your passport at the airport.', emoji: '🛂' },
                    { word: 'umbrella / tent / first aid kit / sandals', pos: 'n', meaning: 'ô (dù) / lều trại / hộp sơ cứu / dép quai hậu', example: 'Bring a first aid kit when camping.', emoji: '🩹' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Past Simple: Was / Were & Could (Trang 56–57)',
                  summary: 'Dùng "was" cho I/He/She/It và "were" cho You/We/They; "could" diễn tả khả năng trong quá khứ.',
                  table: {
                    headers: ['Chủ ngữ', 'Khẳng định (+)', 'Phủ định (-)', 'Nghi vấn (?)'],
                    rows: [
                      ['I / He / She / It', 'was', 'wasn’t', 'Was + S...?'],
                      ['You / We / They', 'were', 'weren’t', 'Were + S...?'],
                    ],
                  },
                },
                {
                  title: '2. Past Simple: Regular & Irregular Verbs (Trang 61–62)',
                  summary: 'Bảng động từ bất quy tắc trọng tâm trong Unit 6 (đã chuẩn hóa chính tả break → broke).',
                  table: {
                    headers: ['V1 → V2', 'V1 → V2', 'V1 → V2', 'V1 → V2'],
                    rows: [
                      ['break → broke', 'buy → bought', 'catch → caught', 'do → did'],
                      ['grow → grew', 'hide → hid', 'keep → kept', 'know → knew'],
                      ['make → made', 'pay → paid', 'read → read', 'say → said'],
                      ['see → saw', 'sell → sold', 'send → sent', 'sleep → slept'],
                      ['speak → spoke', 'spend → spent', 'tell → told', 'wear → wore'],
                    ],
                  },
                },
              ],
              listening: {
                title: 'Listening: Describing Vacations (Trang 58)',
                instruction: 'Nghe nhận xét về các kỳ nghỉ bằng tính từ mô tả (fantastic, terrible, disappointing, clean, awful, terrific).',
                transcript: [
                  'Speaker 1: Our beach holiday was fantastic! The hotel was clean and the weather was terrific.',
                  'Speaker 2: Really? Mine was terrible. The flight was delayed and the food was awful.',
                  'Speaker 3: My trip was quite short, only two days, and the museum was closed, so it was a bit disappointing.',
                ],
                exercises: [
                  {
                    title: 'Listening Match: How was the vacation?',
                    items: [
                      { prompt: 'How was Speaker 1’s hotel and weather?', options: ['Awful and short', 'Clean and terrific', 'Disappointing', 'Terrible'], answer: 1, explain: 'Speaker 1 nói: "The hotel was clean and the weather was terrific."' },
                      { prompt: 'Why was Speaker 2’s trip terrible?', options: ['Lost passport', 'Flight delayed and awful food', 'Too short', 'Rainy'], answer: 1, explain: 'Chuyến bay bị trễ và đồ ăn tệ.' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: My First Trip to Hanoi (Trang 60)',
                paragraphs: [
                  'Last summer, Nam took his first trip to Hanoi by plane. He booked a cheap flight and stayed at a small hotel in the city center. However, at the airport, his luggage was mixed up with a woman’s suitcase full of skirts and books!',
                  'For the first two days, Nam had to wear his brother’s big clothes. Still, he had a great time visiting Hoan Kiem Lake and Tran Quoc Pagoda. Fortunately, the airline returned his bag on the last day of his trip.',
                ],
                questions: [
                  { prompt: 'How did Nam travel to Hanoi?', options: ['By train', 'By bus', 'By plane', 'By motorbike'], answer: 2, explain: 'Đoạn 1: "took his first trip to Hanoi by plane".' },
                  { prompt: 'What problem happened at the airport?', options: ['He lost his passport', 'His luggage was mixed up', 'He missed the flight', 'His hotel was closed'], answer: 1, explain: 'Hành lý của Nam bị nhầm với vali của một phụ nữ.' },
                  { prompt: 'When did the airline return Nam’s bag?', options: ['On the first day', 'After two hours', 'On the last day', 'Never'], answer: 2, explain: 'Đoạn 2: "returned his bag on the last day of his trip".' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Talking about a Past Trip',
                phrases: [
                  { en: 'Where did you go last summer? — I went to Hanoi.', vi: 'Mùa hè trước bạn đi đâu? — Tôi đã đi Hà Nội.' },
                  { en: 'How was your trip? — It was fantastic!', vi: 'Chuyến đi thế nào? — Tuyệt vời lắm!' },
                ],
                writingPrompt: 'Viết 4–5 câu kể về chuyến du lịch gần nhất của bạn (đi đâu, bằng gì, làm gì, cảm nhận).',
                sample:
                  'Last month, I went to Da Nang with my family by train. We stayed at a clean hotel near My Khe Beach. We swam in the sea, visited Ngu Hanh Son, and ate fresh seafood. It was a terrific vacation!',
              },
              drills: [
                { prompt: 'Where ___ you yesterday afternoon?', options: ['was', 'were', 'did', 'are'], answer: 1, explain: 'Chủ ngữ "you" ở Quá khứ đơn → were.' },
                { prompt: 'She ___ a new camera before her vacation last week.', options: ['buy', 'buys', 'bought', 'buyed'], answer: 2, explain: 'Quá khứ bất quy tắc của buy là bought.' },
                { prompt: 'We ___ go camping because it rained heavily.', options: ['didn’t', 'weren’t', 'wasn’t', 'don’t'], answer: 0, explain: 'Phủ định Quá khứ đơn với động từ thường "go" → didn’t.' },
                { prompt: 'Which item helps you treat small cuts during a hike?', options: ['sunglasses', 'passport', 'first aid kit', 'tent'], answer: 2, explain: 'First aid kit = hộp sơ cứu.' },
                { prompt: '___ you see Tran Quoc Pagoda in Hanoi?', options: ['Were', 'Did', 'Was', 'Do'], answer: 1, explain: 'Câu hỏi Quá khứ đơn với động từ thường "see" → Did.' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r3',
        title: 'Review & Expansion: Units 5–6',
        duration: '20 phút',
        subtitle: 'Ôn tập Present Simple vs Continuous (Peter & Dan emails) & Past Simple (Trang 65–71)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion 5 & 6 (Drills A–N)',
              pages: 'Trang 65–71',
              covers: 'Hiện tại tiếp diễn, phân biệt Hiện tại đơn vs Tiếp diễn (email của Peter & Dan) và Quá khứ đơn.',
              drills: [
                {
                  section: 'Part A–F: Present Continuous & Dan’s Email',
                  instruction: 'Chọn thì Hiện tại đơn hoặc Hiện tại tiếp diễn phù hợp.',
                  items: [
                    { prompt: 'Order: reading / now / a book / is / she', options: ['She is reading a book now.', 'She reading is a book now.', 'Is she reading a book now.', 'Now reading she is a book.'], answer: 0, explain: 'S + is + V-ing + O + now.' },
                    { prompt: 'Hi Susan, I ___ (write) this email from a café in London right now.', options: ['write', 'am writing', 'wrote', 'writes'], answer: 1, explain: 'Hành động đang viết ngay lúc này ("right now") → am writing.' },
                    { prompt: 'I usually ___ (drink) tea, but today I ___ (have) coffee.', options: ['drink / am having', 'am drinking / have', 'drinks / have', 'drank / had'], answer: 0, explain: 'Thói quen (usually) → drink; hôm nay khác thường (today) → am having.' },
                  ],
                },
                {
                  section: 'Part G–N: Past Simple',
                  instruction: 'Chia động từ ở thì Quá khứ đơn.',
                  items: [
                    { prompt: 'They ___ (spend) five days in Hue last summer.', options: ['spended', 'spend', 'spent', 'spending'], answer: 2, explain: 'V2 của spend là spent.' },
                    { prompt: 'What time ___ the train ___ yesterday?', options: ['did / arrive', 'did / arrived', 'was / arrive', 'were / arrived'], answer: 0, explain: 'Did + S + V nguyên mẫu.' },
                    { prompt: 'He ___ (wear) a warm scarf because it ___ (be) very cold.', options: ['weared / was', 'wore / was', 'wore / were', 'worn / was'], answer: 1, explain: 'wear → wore; it → was.' },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    quiz: [],
  },
]
