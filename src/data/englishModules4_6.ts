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
      'Present Simple vs Continuous, V+to-V vs V-ing, 10 cặp tính từ tính cách trái nghĩa, Past Simple & Past Continuous (when/while) và Review 7–8.',
    lessons: [
      {
        id: 'eng-u7',
        title: 'Unit 7: Activities',
        duration: '25 phút',
        subtitle: 'Daily Activities, Personality Opposites & Infinitive vs Gerund',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 7,
              title: 'Activities',
              pages: 'Trang 72–78',
              warmUp:
                'Phân biệt hoạt động thường ngày và việc đang diễn ra; nắm vững động từ theo sau bởi to-V (Infinitive) hay V-ing (Gerund) và 10 cặp tính từ tính cách trái nghĩa.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Daily Activities (Trang 73)',
                  items: [
                    { word: 'wash the dishes / iron the clothes', pos: 'v-phr', meaning: 'rửa bát đĩa / ủi quần áo', example: 'I wash the dishes after dinner.', emoji: '🍽️' },
                    { word: 'make the bed / make a cake', pos: 'v-phr', meaning: 'dọn giường / làm bánh ngọt', example: 'Make the bed every morning.', emoji: '🛏️' },
                    { word: 'do homework / study English', pos: 'v-phr', meaning: 'làm bài tập / học tiếng Anh', example: 'Students should do homework on time.', emoji: '📚' },
                    { word: 'watch a movie / go shopping / play a computer game', pos: 'v-phr', meaning: 'xem phim / đi mua sắm / chơi game máy tính', example: 'We often go shopping on Sunday.', emoji: '🛍️' },
                  ],
                },
                {
                  title: 'Vocabulary 2: 10 Personality Opposites (Trang 78)',
                  items: [
                    { word: 'kind ↔ unkind / polite ↔ rude', pos: 'adj', meaning: 'tốt bụng ↔ không tử tế / lịch sự ↔ thô lỗ', example: 'Always be polite to customers.', emoji: '🙏' },
                    { word: 'confident ↔ shy / talkative ↔ quiet', pos: 'adj', meaning: 'tự tin ↔ nhút nhát / nói nhiều ↔ ít nói', example: 'She is confident in presentations.', emoji: '✨' },
                    { word: 'optimistic ↔ pessimistic / funny ↔ serious', pos: 'adj', meaning: 'lạc quan ↔ bi quan / hài hước ↔ nghiêm túc', example: 'Stay optimistic about the future.', emoji: '🌈' },
                    { word: 'hard-working ↔ lazy / patient ↔ impatient', pos: 'adj', meaning: 'chăm chỉ ↔ lười biếng / kiên nhẫn ↔ nóng vội', example: 'Teachers need to be patient.', emoji: '💼' },
                    { word: 'friendly ↔ unfriendly / generous ↔ mean', pos: 'adj', meaning: 'thân thiện ↔ khó gần / hào phóng ↔ keo kiệt', example: 'He is generous with his time.', emoji: '🎁' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Present Simple vs Present Continuous (Trang 74)',
                  summary:
                    'Ôn lại qua hội thoại Rose & Anne về ban nhạc và bài hát đang nghe.',
                  notes: [
                    'Rose: What are you listening to? — Anne: I’m listening to a new song. I always listen to music while studying.',
                  ],
                },
                {
                  title: '2. Verb + to-V (Infinitive) vs Verb + V-ing (Gerund — Trang 77)',
                  summary: 'Nhóm động từ bắt buộc đi với to-V, V-ing hoặc dùng được cả hai.',
                  table: {
                    headers: ['Nhóm', 'Động từ trong giáo trình', 'Ví dụ'],
                    rows: [
                      ['V + to-V', 'agree, arrange, ask, decide, expect, hope, learn, offer, plan, promise, refuse, want', 'She decided to study in Dalat.'],
                      ['V + V-ing', 'avoid, consider, enjoy, fancy, keep, mind, practice, postpone, finish, dislike', 'Do you mind opening the window?'],
                      ['Cả hai', 'begin, continue, hate, like, love, prefer, propose, start', 'I love reading / to read books.'],
                    ],
                  },
                },
              ],
              listening: {
                title: 'Listening: Steven’s Activities (Trang 75)',
                instruction: 'Nghe Steven chia sẻ về các hoạt động trong tuần và cuối tuần (video games, camping, hiking, shopping, surfing the internet).',
                transcript: [
                  'Interviewer: What do you usually do after school, Steven?',
                  'Steven: I usually do my homework first, then I enjoy surfing the internet and playing video games for an hour.',
                  'Interviewer: What about weekends?',
                  'Steven: On Saturdays I sometimes go shopping with my mom, and once a month my friends and I go camping and hiking in the mountains.',
                ],
                exercises: [
                  {
                    title: 'Listening Questions',
                    items: [
                      { prompt: 'What does Steven do first after school?', options: ['Plays video games', 'Does homework', 'Goes shopping', 'Goes hiking'], answer: 1, explain: 'Steven nói: "I usually do my homework first".' },
                      { prompt: 'How often does Steven go camping and hiking?', options: ['Every day', 'Every weekend', 'Once a month', 'Never'], answer: 2, explain: 'Trong bài: "once a month my friends and I go camping and hiking".' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: Susan’s Letter from Dalat City to Jenny (Trang 76)',
                paragraphs: [
                  'Dear Jenny, I am writing this letter from my aunt’s house in Dalat! Right now, my little cousins are watching cartoons on TV while my aunt is cooking dinner. Yesterday, we went sightseeing around Xuan Huong Lake and visited the flower garden.',
                  'I love Vietnamese culture and delicious food here, although it is quite cold in December. I can speak a little Vietnamese now, but I still can’t read or write it well. I am sending you a photo of us in Dalat. Hope to see you soon! Love, Susan.',
                ],
                questions: [
                  { prompt: 'Who is Susan staying with in Dalat?', options: ['Her parents', 'Her aunt’s family', 'Jenny', 'Her classmates'], answer: 1, explain: 'Susan viết: "from my aunt’s house in Dalat".' },
                  { prompt: 'Yes / No / Don’t know: Susan can speak, read, and write Vietnamese fluently.', options: ['Yes', 'No', 'Don’t know'], answer: 1, explain: 'Susan chỉ nói được một ít, chưa đọc/viết tốt ("can’t read or write it well").' },
                  { prompt: 'Yes / No / Don’t know: The weather in Dalat is cold in December.', options: ['Yes', 'No', 'Don’t know'], answer: 0, explain: 'Trong thư: "it is quite cold in December".' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Describing Personality & Habits',
                phrases: [
                  { en: 'What is your best friend like? — She is kind, funny, and optimistic.', vi: 'Bạn thân của bạn tính cách thế nào? — Cô ấy tốt bụng, hài hước và lạc quan.' },
                  { en: 'What do you enjoy doing at weekends? — I enjoy making cakes.', vi: 'Cuối tuần bạn thích làm gì? — Tôi thích làm bánh.' },
                ],
                writingPrompt: 'Viết 4–5 câu mô tả tính cách và sở thích của một người bạn thân (dùng V+to-V và V+V-ing).',
                sample:
                  'My best friend is Minh. He is very hard-working, polite, and generous. In his free time, he enjoys playing basketball and practicing English. Next year, we plan to travel to Dalat together.',
              },
              drills: [
                { prompt: 'Do you mind ___ the dishes tonight?', options: ['wash', 'to wash', 'washing', 'washed'], answer: 2, explain: 'Sau "mind" dùng V-ing → washing.' },
                { prompt: 'She promised ___ me with my English homework.', options: ['help', 'helping', 'to help', 'helped'], answer: 2, explain: 'Sau "promise" dùng to-V → to help.' },
                { prompt: 'He avoids ___ too much coffee in the evening.', options: ['drink', 'to drink', 'drinking', 'drank'], answer: 2, explain: 'Sau "avoid" dùng V-ing → drinking.' },
                { prompt: 'A person who never tells jokes and rarely smiles is ___.', options: ['funny', 'serious', 'generous', 'talkative'], answer: 1, explain: 'Serious = nghiêm túc (trái nghĩa với funny).' },
                { prompt: 'They decided ___ camping despite the cold weather.', options: ['go', 'going', 'to go', 'went'], answer: 2, explain: 'Sau "decide" dùng to-V → to go.' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u8',
        title: 'Unit 8: Hobbies and Interests',
        duration: '25 phút',
        subtitle: 'Hobbies & Interests, Past Continuous & Past Simple (when/while)',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 8,
              title: 'Hobbies and Interests',
              pages: 'Trang 79–84',
              warmUp:
                'Kết nối hoạt động sở thích với lĩnh vực yêu thích (photography, gardening, collecting, travel...); phân biệt Quá khứ đơn và Quá khứ tiếp diễn.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: 8 Hobbies ↔ Interests (Trang 79–80)',
                  items: [
                    { word: 'take photos ↔ photography / plant flowers ↔ gardening', pos: 'n-phr', meaning: 'chụp ảnh ↔ nhiếp ảnh / trồng hoa ↔ làm vườn', example: 'My hobby is gardening.', emoji: '📸' },
                    { word: 'read a book ↔ reading / collect stamps ↔ collecting', pos: 'n-phr', meaning: 'đọc sách / sưu tầm tem', example: 'He has been collecting stamps for years.', emoji: '📮' },
                    { word: 'learn a language ↔ languages / visit places ↔ travel', pos: 'n-phr', meaning: 'học ngoại ngữ / tham quan du lịch', example: 'Travel broadens the mind.', emoji: '✈️' },
                    { word: 'go to a concert ↔ music / watch a movie ↔ movies', pos: 'n-phr', meaning: 'đi nghe hòa nhạc ↔ âm nhạc / xem phim ↔ điện ảnh', example: 'We love going to live concerts.', emoji: '🎵' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Sports with play / go / do (Trang 82–83)',
                  items: [
                    { word: 'play: badminton, baseball, golf, table tennis', pos: 'v', meaning: 'chơi các môn đối kháng / dùng bóng', example: 'She plays table tennis very fast.', emoji: '🏓' },
                    { word: 'go: cycling, swimming, surfing', pos: 'v', meaning: 'đi tập các môn đuôi -ing', example: 'They go cycling along the river.', emoji: '🚴' },
                    { word: 'do: aerobics, judo, weightlifting', pos: 'v', meaning: 'tập thể dục thẩm mỹ / võ judo / cử tạ', example: 'He does weightlifting at the gym.', emoji: '🏋️' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Past Simple & Past Continuous (Mary & John — Trang 80)',
                  summary:
                    'Quá khứ tiếp diễn (was/were + V-ing) diễn tả hành động ĐANG xảy ra tại một thời điểm trong quá khứ hoặc khi hành động khác (Quá khứ đơn) xen vào.',
                  table: {
                    headers: ['Mẫu câu', 'Ý nghĩa', 'Ví dụ (Mary & John)'],
                    rows: [
                      ['When + Past Simple, Past Continuous', 'Hành động ngắn xen vào hành động đang diễn ra', 'When Mary came to John’s house, he was watching TV.'],
                      ['While + Past Continuous, Past Continuous', 'Hai hành động diễn ra song song', 'While John was cooking, Mary was reading a magazine.'],
                    ],
                  },
                },
              ],
              listening: {
                title: 'Listening: Uyen, Carey & Alex’s Hobbies (Trang 81)',
                instruction: 'Nghe đoạn hội thoại về sở thích cuối tuần và chọn đáp án đúng.',
                transcript: [
                  'Uyen: What are your main hobbies, Carey?',
                  'Carey: I really enjoy gardening and taking photos of flowers. Yesterday afternoon, while I was watering the roses, it suddenly started to rain!',
                  'Alex: Oh! At that time, I was playing table tennis indoors with my brother, so we didn’t get wet.',
                ],
                exercises: [
                  {
                    title: 'Listening Multiple Choice',
                    items: [
                      { prompt: 'What was Carey doing when it started to rain?', options: ['Playing table tennis', 'Watering the roses', 'Reading a book', 'Cooking'], answer: 1, explain: 'Carey nói: "while I was watering the roses, it suddenly started to rain".' },
                      { prompt: 'What was Alex doing at that time?', options: ['Gardening', 'Playing table tennis indoors', 'Taking photos', 'Cycling'], answer: 1, explain: 'Alex đang chơi bóng bàn trong nhà cùng anh trai.' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: What is a Hobby? (Trang 82)',
                paragraphs: [
                  'A hobby is an activity that you do in your free time for pleasure, not for profit. Common hobbies include collecting stamps, photography, fishing, painting, and gardening.',
                  'To have a good hobby, remember a few simple rules: it should do no harm to others, it should not be too expensive for your budget, it should be creative and relaxing, and you should not turn it into a stressful profession.',
                ],
                questions: [
                  { prompt: 'True / False / Not Given: People do hobbies mainly to earn money.', options: ['True', 'False', 'Not Given'], answer: 1, explain: 'Đoạn 1: "for pleasure, not for profit" (để vui, không phải vì lợi nhuận).' },
                  { prompt: 'True / False / Not Given: A good hobby should be creative and relaxing.', options: ['True', 'False', 'Not Given'], answer: 0, explain: 'Đoạn 2: "it should be creative and relaxing".' },
                  { prompt: 'True / False / Not Given: Collecting stamps is the most expensive hobby.', options: ['True', 'False', 'Not Given'], answer: 2, explain: 'Bài đọc không so sánh sưu tầm tem là đắt nhất → Not Given.' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Asking about Past Moments',
                phrases: [
                  { en: 'What were you doing at 8 p.m. yesterday? — I was watching a movie.', vi: 'Lúc 8 giờ tối qua bạn đang làm gì? — Tôi đang xem phim.' },
                  { en: 'What are your hobbies? — Photography and cycling.', vi: 'Sở thích của bạn là gì? — Nhiếp ảnh và đạp xe.' },
                ],
                writingPrompt: 'Kể một tình huống bất ngờ xảy ra trong quá khứ dùng When/While + Past Continuous & Past Simple.',
                sample:
                  'Last Sunday morning, I was cycling in the park while the birds were singing. Suddenly, I saw my old high school friend near the lake. We stopped and talked for half an hour.',
              },
              drills: [
                { prompt: 'Yesterday, when Mary ___ to John’s house, he ___ TV.', options: ['came / was watching', 'was coming / watched', 'came / watched', 'comes / is watching'], answer: 0, explain: 'Hành động đến (came - quá khứ đơn) xen vào việc đang xem TV (was watching).' },
                { prompt: 'While I ___ dinner, the phone rang.', options: ['cooked', 'was cooking', 'cook', 'am cooking'], answer: 1, explain: 'Sau "while" dùng hành động đang diễn ra → was cooking.' },
                { prompt: 'Which verb goes with "weightlifting" and "judo"?', options: ['play', 'go', 'do', 'make'], answer: 2, explain: 'Weightlifting và judo đi với "do".' },
                { prompt: 'Planting flowers and taking care of trees is called ___.', options: ['photography', 'gardening', 'collecting', 'travel'], answer: 1, explain: 'Gardening = làm vườn.' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r4',
        title: 'Review & Expansion: Units 7–8',
        duration: '20 phút',
        subtitle: 'James Grant Shark Story, Gatwick Airport & Infinitive/Gerund (Trang 85–87)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion 7 & 8 (Drills A–G)',
              pages: 'Trang 85–87',
              covers: 'Past Continuous, câu chuyện James Grant & cá mập, bài đọc sân bay Gatwick và V+to-V / V-ing.',
              drills: [
                {
                  section: 'Part A–E: Past Simple vs Past Continuous (James Grant Shark Story)',
                  instruction: 'Chọn dạng động từ đúng cho câu chuyện tai nạn cá mập của James Grant.',
                  items: [
                    { prompt: 'James Grant ___ (fish) in shallow water when a shark ___ (attack) his leg.', options: ['was fishing / attacked', 'fished / was attacking', 'was fishing / was attacking', 'fished / attacked'], answer: 0, explain: 'Đang câu cá (was fishing) thì cá mập bất ngờ tấn công (attacked).' },
                    { prompt: 'He ___ (use) a knife to fight the shark and ___ (swim) back to the beach.', options: ['was using / swam', 'used / swam', 'used / was swimming', 'uses / swims'], answer: 1, explain: 'Chuỗi hành động liên tiếp trong quá khứ → đều chia Quá khứ đơn (used / swam).' },
                  ],
                },
                {
                  section: 'Part F–G: Infinitive/Gerund & Gatwick Airport Virtual Shop',
                  instruction: 'Chọn to-V hoặc V-ing phù hợp.',
                  items: [
                    { prompt: 'At Gatwick Airport, travelers enjoy ___ (use) the virtual shopping wall while waiting.', options: ['to use', 'use', 'using', 'used'], answer: 2, explain: 'Sau "enjoy" luôn dùng V-ing → using.' },
                    { prompt: 'Passengers don’t want ___ (carry) heavy bags onto the plane.', options: ['carrying', 'to carry', 'carry', 'carried'], answer: 1, explain: 'Sau "want" luôn dùng to-V → to carry.' },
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
  /* MODULE 5: UNITS 9 & 10 + REVIEW 9–10                                     */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m5',
    number: 'Module 5 (Units 9–10)',
    title: 'Future Plans, Appearance & Personality',
    description:
      'Will vs Going to, lượng từ (a little/a few/many/much/a lot of), so sánh hơn/nhất/bằng (as...as) và Review 9–10.',
    lessons: [
      {
        id: 'eng-u9',
        title: 'Unit 9: Future Plans',
        duration: '25 phút',
        subtitle: 'Celebrations, Will vs Going to & Quantifiers',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 9,
              title: 'Future Plans',
              pages: 'Trang 88–94',
              warmUp:
                'Lên kế hoạch cho lễ hội và tương lai bằng Will vs Be going to; sử dụng chính xác lượng từ (a little, a few, many, much, a lot of) và tính từ mô tả địa điểm.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Celebrations & Collocations (Trang 88–89)',
                  items: [
                    { word: 'put up decorations / blow up balloons', pos: 'v-phr', meaning: 'treo đồ trang trí / thổi bóng bay', example: 'We are going to put up decorations tomorrow.', emoji: '🎈' },
                    { word: 'set off fireworks / light candles', pos: 'v-phr', meaning: 'bắn pháo hoa / thắp nến', example: 'People set off fireworks on New Year’s Eve.', emoji: '🎆' },
                    { word: 'dress up in traditional clothes / exchange presents', pos: 'v-phr', meaning: 'mặc trang phục truyền thống / trao quà', example: 'Vietnamese people wear ao dai at Tet.', emoji: '👘' },
                    { word: 'visit relatives / watch a parade / stay up late', pos: 'v-phr', meaning: 'thăm họ hàng / xem diễu hành / thức khuya', example: 'Children stay up late on New Year’s Eve.', emoji: '🎊' },
                  ],
                },
                {
                  title: 'Vocabulary 2: 7 Place Adjective Opposites (Trang 93–94)',
                  items: [
                    { word: 'boring ↔ exciting / noisy ↔ quiet', pos: 'adj', meaning: 'nhàm chán ↔ thú vị / ồn ào ↔ yên tĩnh', example: 'Dalat is quiet and relaxing.', emoji: '🏞️' },
                    { word: 'clean ↔ polluted / safe ↔ dangerous', pos: 'adj', meaning: 'sạch sẽ ↔ ô nhiễm / an toàn ↔ nguy hiểm', example: 'This neighborhood is clean and safe.', emoji: '🌿' },
                    { word: 'modern ↔ old / pretty ↔ ugly / relaxing ↔ stressful', pos: 'adj', meaning: 'hiện đại ↔ cũ / đẹp ↔ xấu / thư giãn ↔ căng thẳng', example: 'City life can be stressful.', emoji: '🏙️' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Will vs Be going to (Trang 90)',
                  summary: 'Phân biệt quyết định tức thời / dự đoán chung (will) với kế hoạch đã dự định trước (be going to).',
                  table: {
                    headers: ['Cấu trúc', 'Cách dùng chính', 'Ví dụ'],
                    rows: [
                      ['S + will + V', 'Quyết định ngay lúc nói, lời hứa, dự đoán không có căn cứ rõ', 'Oh, we are out of sugar. I will buy some.'],
                      ['S + am/is/are + going to + V', 'Kế hoạch/dự định có sẵn, dự đoán có dấu hiệu rõ ràng', 'We are going to visit Dalat next week.'],
                    ],
                  },
                },
                {
                  title: '2. Quantifiers: a little, a few, many, much, a lot of (Trang 93)',
                  summary: 'Chọn lượng từ đúng theo danh từ đếm được / không đếm được.',
                  table: {
                    headers: ['Lượng từ', 'Loại danh từ', 'Nghĩa'],
                    rows: [
                      ['a few / many', 'Danh từ đếm được số nhiều', 'một vài / nhiều'],
                      ['a little / much', 'Danh từ không đếm được', 'một ít / nhiều (thường dùng câu -, ?)'],
                      ['a lot of / lots of', 'Cả đếm được & không đếm được', 'rất nhiều (câu +)'],
                    ],
                  },
                },
              ],
              listening: {
                title: 'Listening: Living Places — Likes & Dislikes (Trang 90–91)',
                instruction: 'Nghe nhận xét về nơi sinh sống (ưu điểm & nhược điểm) của các nhân vật.',
                transcript: [
                  'Speaker 1: I love living in the countryside because the air is clean and the streets are safe and quiet. However, there aren’t many entertainment centers, so it can be a little boring.',
                  'Speaker 2: I live in the city center. It’s modern and exciting, with a lot of restaurants and cinemas, but the traffic is noisy and polluted.',
                ],
                exercises: [
                  {
                    title: 'Listening Check',
                    items: [
                      { prompt: 'Why does Speaker 1 think the countryside is a little boring?', options: ['Too noisy', 'Not many entertainment centers', 'Polluted air', 'Dangerous streets'], answer: 1, explain: 'Trong bài: "there aren’t many entertainment centers".' },
                      { prompt: 'What does Speaker 2 dislike about the city center?', options: ['Too quiet', 'Noisy and polluted traffic', 'Ugly buildings', 'Expensive food'], answer: 1, explain: 'Trong bài: "the traffic is noisy and polluted".' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: New Year Celebrations Around the World (Trang 92)',
                paragraphs: [
                  'Robert Howard (England): We believe in "first-footing"—the first visitor to enter the house after midnight brings luck for the year, often carrying bread, salt, and coal. Mishima Yukio (Japan): Families decorate doorways with pine, plum, and bamboo branches symbolizing strength and longevity.',
                  'Jonas Elmer (Denmark): People throw and break old dishes at their friends’ front doors to show friendship and good wishes! Dao Hoang Long (Vietnam): We wear traditional ao dai, visit relatives, and give children lucky money.',
                ],
                questions: [
                  { prompt: 'In which country do people break old dishes at friends’ doors?', options: ['England', 'Japan', 'Denmark', 'Vietnam'], answer: 2, explain: 'Jonas Elmer (Denmark): "throw and break old dishes at their friends’ front doors".' },
                  { prompt: 'What do Japanese families decorate doorways with?', options: ['Pine, plum, and bamboo', 'Bread, salt, and coal', 'Red envelopes', 'Balloons'], answer: 0, explain: 'Mishima Yukio (Japan): "pine, plum, and bamboo branches".' },
                  { prompt: 'True / False / Not Given: In England, the "first-footer" often brings bread, salt, and coal.', options: ['True', 'False', 'Not Given'], answer: 0, explain: 'Đoạn 1 xác nhận đúng chi tiết này.' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Talking about Future Plans',
                phrases: [
                  { en: 'What are you going to do this weekend? — I’m going to visit my relatives.', vi: 'Cuối tuần này bạn định làm gì? — Tôi định đi thăm họ hàng.' },
                  { en: 'I’m thirsty. — I’ll get you a glass of water.', vi: 'Tôi khát quá. — Để tôi lấy cho bạn ly nước.' },
                ],
                writingPrompt: 'Viết 4–5 câu về kế hoạch cho kỳ nghỉ hoặc dịp lễ sắp tới (dùng be going to).',
                sample:
                  'Next New Year’s Eve, my family is going to stay home and cook a big dinner. We are going to put up decorations and invite our relatives. At midnight, we will watch the fireworks on TV.',
              },
              drills: [
                { prompt: 'Look at those dark clouds! It ___ rain soon.', options: ['will', 'is going to', 'rains', 'rained'], answer: 1, explain: 'Dự đoán có dấu hiệu rõ ràng ("dark clouds") → is going to.' },
                { prompt: 'A: "The phone is ringing." — B: "I ___ answer it."', options: ['am going to', 'will', 'am answering', 'answered'], answer: 1, explain: 'Quyết định tức thời ngay lúc nói → will.' },
                { prompt: 'We only have ___ time left, so hurry up!', options: ['a few', 'many', 'a little', 'lots'], answer: 2, explain: '"time" không đếm được, nghĩa "một ít" → a little.' },
                { prompt: 'There are ___ friendly students in our class.', options: ['much', 'a little', 'a lot of', 'any'], answer: 2, explain: 'Câu khẳng định với danh từ đếm được số nhiều → a lot of.' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u10',
        title: 'Unit 10: Appearance and Personality',
        duration: '25 phút',
        subtitle: 'Personality Synonyms, Comparatives, Superlatives & as...as',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 10,
              title: 'Appearance and Personality',
              pages: 'Trang 95–101',
              warmUp:
                'Mở rộng vốn từ tính cách nâng cao & cặp từ đồng nghĩa; thành thạo so sánh hơn, so sánh nhất và so sánh bằng (as + adj + as).',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Personality Adjectives (Trang 95–96)',
                  items: [
                    { word: 'punctual / outgoing / confident / optimistic', pos: 'adj', meaning: 'đúng giờ / cởi mở / tự tin / lạc quan', example: 'Punctual employees are always respected.', emoji: '⏰' },
                    { word: 'disorganized / forgetful / bad-tempered / stingy', pos: 'adj', meaning: 'bừa bộn / hay quên / nóng tính / keo kiệt', example: 'Don’t be stingy with compliments.', emoji: '😅' },
                    { word: 'easygoing / sensitive / sociable / strict', pos: 'adj', meaning: 'dễ tính / nhạy cảm / hòa đồng / nghiêm khắc', example: 'Our manager is strict but fair.', emoji: '🤝' },
                  ],
                },
                {
                  title: 'Vocabulary 2: 8 Personality Synonym Pairs (Trang 100)',
                  items: [
                    { word: 'reliable = dependable / efficient = well-organized', pos: 'adj', meaning: 'đáng tin cậy / làm việc hiệu quả, ngăn nắp', example: 'She is a reliable teammate.', emoji: '🛡️' },
                    { word: 'smart = intelligent / imaginative = creative', pos: 'adj', meaning: 'thông minh / giàu trí tưởng tượng, sáng tạo', example: 'Designers need to be creative.', emoji: '💡' },
                    { word: 'thoughtful = considerate / lively = energetic', pos: 'adj', meaning: 'chu đáo / sôi nổi, tràn đầy năng lượng', example: 'He is thoughtful and considerate.', emoji: '💛' },
                    { word: 'moody = irritable / fashionable = stylish', pos: 'adj', meaning: 'thất thường, dễ cáu / hợp thời trang, phong cách', example: 'She always looks stylish.', emoji: '🕶️' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Comparatives & Superlatives (Trang 96–97)',
                  summary:
                    'Bảng so sánh phim trong sách: Fast and Furious 7 (137 phút) vs Beauty and the Beast (129 phút).',
                  table: {
                    headers: ['Loại tính từ', 'So sánh hơn (+ than)', 'So sánh nhất (the + ...)'],
                    rows: [
                      ['Ngắn (1 âm tiết)', 'adj-er + than (longer than)', 'the + adj-est (the longest)'],
                      ['Dài (≥ 2 âm tiết)', 'more + adj + than (more exciting)', 'the most + adj (the most exciting)'],
                      ['Bất quy tắc', 'good → better, bad → worse', 'good → the best, bad → the worst'],
                    ],
                  },
                },
                {
                  title: '2. Equality: (not) as + adj + as (Trang 100)',
                  summary: 'So sánh ngang bằng hoặc kém hơn giữa hai đối tượng.',
                  notes: [
                    'Bằng nhau: Lagi Town is as beautiful as other coastal towns.',
                    'Không bằng: Lagi Town is not as noisy as Ho Chi Minh City.',
                  ],
                },
              ],
              listening: {
                title: 'Listening: Lost Children in a Department Store (Trang 97–98)',
                instruction: 'Nghe thông báo tìm trẻ lạc tại trung tâm thương mại (tuổi & đặc điểm ngoại hình).',
                transcript: [
                  'Announcement 1: Attention please. We have a 6-year-old boy named Leo. He has short curly brown hair and is wearing a blue T-shirt and white sandals.',
                  'Announcement 2: We are also looking for the parents of 8-year-old Mia. She is quite tall for her age, has long straight black hair, and is wearing a yellow dress.',
                ],
                exercises: [
                  {
                    title: 'Listening Details',
                    items: [
                      { prompt: 'How old is Leo and what is he wearing?', options: ['8 years old, yellow dress', '6 years old, blue T-shirt & white sandals', '6 years old, red jacket', '7 years old, jeans'], answer: 1, explain: 'Leo 6 tuổi, mặc áo phông xanh và dép trắng.' },
                      { prompt: 'What does Mia look like?', options: ['Short curly hair', 'Tall, long straight black hair', 'Blond hair, glasses', 'Short hair, hat'], answer: 1, explain: 'Mia cao, tóc đen dài thẳng và mặc váy vàng.' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: My Travel Page — Lagi Town vs HCMC (Maria — Trang 99)',
                paragraphs: [
                  'Hi! I’m Maria from Australia. Last month I visited Ho Chi Minh City and Lagi Town in Binh Thuan Province. Ho Chi Minh City is much bigger, busier, and more modern, with tall buildings and exciting nightlife.',
                  'However, I fell in love with Lagi Town. It is smaller and quieter, and the beaches are cleaner than the city streets. Seafood in Lagi is fresher and cheaper, and the town is not as stressful as Ho Chi Minh City.',
                ],
                questions: [
                  { prompt: 'True / False / Not Given: Maria is from Binh Thuan Province.', options: ['True', 'False', 'Not Given'], answer: 1, explain: 'Maria đến từ Australia ("I’m Maria from Australia").' },
                  { prompt: 'True / False / Not Given: Lagi Town is quieter and less stressful than Ho Chi Minh City.', options: ['True', 'False', 'Not Given'], answer: 0, explain: 'Đoạn 2: "smaller and quieter... not as stressful as Ho Chi Minh City".' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Comparing Two Places or Movies',
                phrases: [
                  { en: 'Fast and Furious 7 is longer than Beauty and the Beast.', vi: 'Fast and Furious 7 dài hơn Beauty and the Beast.' },
                  { en: 'My hometown is not as crowded as Ho Chi Minh City.', vi: 'Quê tôi không đông đúc bằng TP.HCM.' },
                ],
                writingPrompt: 'So sánh thành phố bạn đang học với quê hương của bạn (3–4 câu dùng so sánh hơn & as...as).',
                sample:
                  'Ho Chi Minh City is bigger and more modern than my hometown. However, my hometown is quieter and cleaner. The cost of living in my hometown is not as expensive as in the big city.',
              },
              drills: [
                { prompt: 'Fast and Furious 7 (137 min) is ___ than Beauty and the Beast (129 min).', options: ['long', 'longer', 'longest', 'more long'], answer: 1, explain: '"long" là tính từ ngắn → longer than.' },
                { prompt: 'Which synonym means the same as "reliable"?', options: ['moody', 'dependable', 'stingy', 'forgetful'], answer: 1, explain: 'Reliable = dependable (đáng tin cậy).' },
                { prompt: 'This is ___ film I have ever watched!', options: ['the better', 'the best', 'best', 'more good'], answer: 1, explain: 'So sánh nhất của good là the best.' },
                { prompt: 'The bus is not as ___ as the train.', options: ['faster', 'fast', 'fastest', 'more fast'], answer: 1, explain: 'Cấu trúc (not) as + adj nguyên mẫu + as → fast.' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r5',
        title: 'Review & Expansion: Units 9–10',
        duration: '20 phút',
        subtitle: 'Will/Going to, Quantifiers, Philadelphia vs NY & Mexico/Tokyo/NY (Trang 102–107)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion 9 & 10 (Drills A–O)',
              pages: 'Trang 102–107',
              covers: 'Ôn tập will/going to, lượng từ, so sánh hơn/nhất qua bảng số liệu Philadelphia, New York, Tokyo, Mexico City.',
              drills: [
                {
                  section: 'Part A–F: Will / Going to & Quantifiers',
                  instruction: 'Chọn đáp án đúng.',
                  items: [
                    { prompt: 'Tony ___ (visit) his grandparents this Saturday; he already bought the train ticket.', options: ['will visit', 'is going to visit', 'visited', 'visits'], answer: 1, explain: 'Đã mua vé sẵn (kế hoạch chắc chắn) → is going to visit.' },
                    { prompt: 'There are ___ oranges on the table, enough for two of us.', options: ['a little', 'a few', 'much', 'any'], answer: 1, explain: 'Oranges đếm được số nhiều → a few.' },
                  ],
                },
                {
                  section: 'Part G–O: Comparatives & Superlatives (Cities)',
                  instruction: 'Hoàn thành câu so sánh các thành phố.',
                  items: [
                    { prompt: 'Tokyo is one of ___ cities in the world.', options: ['the most crowded', 'more crowded', 'the crowdedest', 'crowded'], answer: 0, explain: 'So sánh nhất tính từ dài: the most crowded.' },
                    { prompt: 'Philadelphia is quieter and ___ expensive than New York.', options: ['less', 'least', 'fewer', 'little'], answer: 0, explain: 'Ít đắt đỏ hơn (không đếm được/tính từ) → less expensive than.' },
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
  /* MODULE 6: UNITS 11 & 12 + REVIEW 11–12                                   */
  /* ------------------------------------------------------------------------ */
  {
    id: 'eng-m6',
    number: 'Module 6 (Units 11–12)',
    title: 'Technology & Shopping',
    description:
      'Thiết bị công nghệ & lỗi kỹ thuật, Present Perfect (for/since/How long), lượng từ mua sắm, Present Perfect vs Past Simple và Review 11–12.',
    lessons: [
      {
        id: 'eng-u11',
        title: 'Unit 11: Technology',
        duration: '25 phút',
        subtitle: 'Devices, Tech Problems & Present Perfect (for / since)',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 11,
              title: 'Technology',
              pages: 'Trang 108–112',
              warmUp:
                'Gọi tên thiết bị công nghệ và sự cố thường gặp; dùng thì Hiện tại hoàn thành với for, since và câu hỏi How long...?.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: Devices & Tech Problems (Trang 108–109)',
                  items: [
                    { word: 'laptop / tablet / smart TV / wireless router', pos: 'n', meaning: 'máy tính xách tay / máy tính bảng / TV thông minh / bộ phát Wi-Fi', example: 'My laptop just crashed!', emoji: '💻' },
                    { word: 'digital camera / camcorder / printer / photocopier', pos: 'n', meaning: 'máy ảnh số / máy quay / máy in / máy photocopy', example: 'The paper is jammed in the printer.', emoji: '🖨️' },
                    { word: 'battery is dead / screen’s gone blank / lens is scratched', pos: 'phr', meaning: 'hết pin / màn hình tối đen / ống kính bị xước', example: 'I can’t turn on my phone because the battery is dead.', emoji: '🪫' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Computer & Internet Terms (Trang 111–112)',
                  items: [
                    { word: 'web browser / monitor / hard disk / modem', pos: 'n', meaning: 'trình duyệt web / màn hình / ổ cứng / thiết bị điều giải mạng', example: 'Save your files on the hard disk.', emoji: '🖥️' },
                    { word: 'spam / virus / firewall', pos: 'n', meaning: 'thư rác / vi-rút máy tính / tường lửa bảo mật', example: 'Install a firewall to block viruses.', emoji: '🛡️' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Present Perfect with For / Since & How long...? (Trang 109–110)',
                  summary:
                    'Diễn tả hành động bắt đầu trong quá khứ và kéo dài đến hiện tại (S + have/has + V3/ed).',
                  table: {
                    headers: ['Giới từ', 'Đi với', 'Ví dụ'],
                    rows: [
                      ['for', 'Khoảng thời gian (3 years, two months, a long time)', 'I have had this laptop for two years.'],
                      ['since', 'Mốc thời gian (2020, last Monday, I was 15)', 'She has worked here since 2021.'],
                    ],
                  },
                },
              ],
              listening: {
                title: 'Listening: Machines & Appliances (Trang 110)',
                instruction: 'Nghe mô tả 5 thiết bị gia dụng & công nghệ (Flat screen TV, Laptop, Air conditioner, Dishwasher, Lawn mower).',
                transcript: [
                  'Device 1: This flat screen TV has a 55-inch display and connects directly to Wi-Fi.',
                  'Device 2: My new laptop is lightweight with a 10-hour battery life, great for college.',
                  'Device 3: The air conditioner keeps our classroom cool even in hot summer afternoons.',
                  'Device 4: A dishwasher saves a lot of time after big family dinners.',
                ],
                exercises: [
                  {
                    title: 'Listening Match',
                    items: [
                      { prompt: 'Which device is described as lightweight with a 10-hour battery life?', options: ['Flat screen TV', 'Laptop', 'Dishwasher', 'Air conditioner'], answer: 1, explain: 'Trong bài: "My new laptop is lightweight with a 10-hour battery life".' },
                      { prompt: 'Which appliance saves time after big family dinners?', options: ['Lawn mower', 'Dishwasher', 'Router', 'Printer'], answer: 1, explain: 'Dishwasher = máy rửa bát.' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: The Rise of Digital Media (Trang 111)',
                paragraphs: [
                  'Over the last twenty years, digital media has changed how people read news, listen to music, and communicate. Instead of buying printed newspapers or CDs, millions of people now read online articles and stream videos on smartphones and tablets.',
                  'Digital media makes information faster and easier to share worldwide. However, users should also protect their devices from spam and viruses, and check whether online news comes from reliable sources.',
                ],
                questions: [
                  { prompt: 'True / False / Not Given: Digital media has changed how people read news and listen to music.', options: ['True', 'False', 'Not Given'], answer: 0, explain: 'Đoạn 1 khẳng định rõ điều này.' },
                  { prompt: 'True / False / Not Given: Printed newspapers are completely free everywhere.', options: ['True', 'False', 'Not Given'], answer: 2, explain: 'Bài đọc không đề cập giá báo giấy → Not Given.' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: Asking How Long & Reporting Tech Problems',
                phrases: [
                  { en: 'How long have you had your smartphone? — For three years.', vi: 'Bạn dùng điện thoại này bao lâu rồi? — Được 3 năm rồi.' },
                  { en: 'What’s wrong with the printer? — The paper is jammed.', vi: 'Máy in bị làm sao thế? — Bị kẹt giấy rồi.' },
                ],
                writingPrompt: 'Viết 4 câu về một thiết bị công nghệ bạn đang dùng (mua từ khi nào, dùng làm gì, đã từng gặp lỗi gì chưa).',
                sample:
                  'I have had my laptop since 2023. I use it every day to study English and write assignments. It is fast and light, and I have never had any serious virus problems thanks to a good firewall.',
              },
              drills: [
                { prompt: 'I have lived in Ho Chi Minh City ___ five years.', options: ['since', 'for', 'in', 'from'], answer: 1, explain: '"five years" là khoảng thời gian → for.' },
                { prompt: 'She has studied English ___ she was ten years old.', options: ['for', 'since', 'during', 'when'], answer: 1, explain: 'Mệnh đề mốc thời gian quá khứ → since.' },
                { prompt: '___ have you known your best friend?', options: ['How many', 'How much', 'How long', 'How often'], answer: 2, explain: 'Hỏi khoảng thời gian kéo dài đến hiện tại → How long.' },
                { prompt: 'A program or hardware that protects a computer from unauthorized access is a ___.', options: ['spam', 'firewall', 'monitor', 'webcam'], answer: 1, explain: 'Firewall = tường lửa.' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-u12',
        title: 'Unit 12: Shopping',
        duration: '25 phút',
        subtitle: 'Shopping Quantifiers, Food Categories & Present Perfect vs Past Simple',
        blocks: [
          {
            type: 'english-unit',
            data: {
              unitNumber: 12,
              title: 'Shopping',
              pages: 'Trang 113–117',
              warmUp:
                'Dùng 10 đơn vị đóng gói khi đi siêu thị (bag, bottle, box, bunch, can, carton, jar...); phân biệt thì Hiện tại hoàn thành và Quá khứ đơn.',
              vocabSections: [
                {
                  title: 'Vocabulary 1: 10 Packaging Quantifiers (Trang 113)',
                  items: [
                    { word: 'a bag of coffee / a jar of sugar / a box of chocolates', pos: 'phr', meaning: 'một túi cà phê / một hũ đường / một hộp sô-cô-la', example: 'Susan bought three bags of coffee.', emoji: '🛍️' },
                    { word: 'a bottle of water / a can of soda / a carton of milk', pos: 'phr', meaning: 'một chai nước / một lon nước ngọt / một hộp giấy sữa', example: 'Get a carton of milk from the fridge.', emoji: '🥛' },
                    { word: 'a bunch of bananas / a bowl of soup / a slice of bread / a piece of cake', pos: 'phr', meaning: 'một nải chuối / một tô súp / một lát bánh mì / một miếng bánh', example: 'Would you like a slice of bread?', emoji: '🍌' },
                  ],
                },
                {
                  title: 'Vocabulary 2: Food Market Categories (Trang 116–117)',
                  items: [
                    { word: 'Fruit: lemon, melon, oranges, pear, strawberries', pos: 'n', meaning: 'chanh, dưa, cam, lê, dâu tây', example: 'Fresh strawberries are sweet.', emoji: '🍓' },
                    { word: 'Vegetables: beans, broccoli, cabbage, cauliflower, zucchini', pos: 'n', meaning: 'đậu, bông cải xanh, bắp cải, súp lơ trắng, bí ngòi', example: 'Broccoli and cabbage are healthy.', emoji: '🥦' },
                    { word: 'Meat, Fish & Seafood: beef, chicken, lamb, sausage, salmon, tuna, eel, crab, lobster, shrimps, oysters, mussels', pos: 'n', meaning: 'thịt bò/gà/cừu/xúc xích; cá hồi/ngừ/lươn; cua/tôm hùm/tôm/hàu/vẹm', example: 'We bought salmon and shrimps.', emoji: '🦞' },
                  ],
                },
              ],
              grammarSections: [
                {
                  title: '1. Present Perfect vs Past Simple (Trang 114–115)',
                  summary:
                    'Hiện tại hoàn thành nói về trải nghiệm hoặc việc chưa rõ thời gian; Quá khứ đơn nói về việc đã kết thúc ở một mốc thời gian xác định (yesterday, last week, in 2022).',
                  table: {
                    headers: ['Thì', 'Dấu hiệu nhận biết', 'Ví dụ (John & Peter / Chris & Ann)'],
                    rows: [
                      ['Present Perfect', 'ever, never, already, yet, just, for, since', 'Have you ever bought clothes online? — Yes, I have.'],
                      ['Past Simple', 'yesterday, last..., ...ago, in + năm cũ', 'When did you buy it? — I bought it last Sunday.'],
                    ],
                  },
                },
              ],
              listening: {
                title: 'Listening: 3 Shopping Dialogues (Trang 115)',
                instruction: 'Nghe 3 đoạn hội thoại mua sắm tại cửa hàng quần áo, siêu thị và hiệu sách.',
                transcript: [
                  'Dialogue 1 (Clothes shop): Customer: Excuse me, have you got this jacket in medium? — Clerk: Yes, we have. It’s 450,000 VND. — Customer: Great, I’ll take it.',
                  'Dialogue 2 (Supermarket): Mom: Did you buy a carton of milk and two jars of jam? — Son: I got the milk, but they didn’t have any strawberry jam left.',
                  'Dialogue 3 (Bookstore): Girl: I bought this dictionary yesterday, but some pages are missing. — Clerk: I’m sorry. Let me exchange it for a new one.',
                ],
                exercises: [
                  {
                    title: 'Listening Comprehension',
                    items: [
                      { prompt: 'In Dialogue 1, what size jacket does the customer want?', options: ['Small', 'Medium', 'Large', 'Extra large'], answer: 1, explain: 'Khách hỏi: "have you got this jacket in medium?"' },
                      { prompt: 'In Dialogue 2, what was out of stock?', options: ['Milk', 'Coffee', 'Strawberry jam', 'Bread'], answer: 2, explain: 'Không còn mứt dâu ("didn’t have any strawberry jam left").' },
                      { prompt: 'In Dialogue 3, why does the girl return the dictionary?', options: ['Too expensive', 'Wrong language', 'Some pages are missing', 'Cover is dirty'], answer: 2, explain: 'Bị thiếu vài trang ("some pages are missing").' },
                    ],
                  },
                ],
              },
              reading: {
                title: 'Reading: My Shopping Day (Susan — Trang 116)',
                paragraphs: [
                  'Every Sunday morning, Susan goes shopping at the big supermarket near her apartment. First, she buys three bags of coffee for her father because he loves drinking coffee every morning. Next, she picks up fresh fruit—oranges, apples, and a sweet watermelon.',
                  'At the meat counter, she buys some pork and chicken for the week, and then she takes two jars of sugar. She usually spends about two hours shopping before returning home to cook lunch.',
                ],
                questions: [
                  { prompt: 'How many bags of coffee does Susan buy for her father?', options: ['One bag', 'Two bags', 'Three bags', 'Four bags'], answer: 2, explain: 'Đoạn 1: "three bags of coffee for her father".' },
                  { prompt: 'How long does Susan usually spend shopping?', options: ['30 minutes', '1 hour', '2 hours', '3 hours'], answer: 2, explain: 'Đoạn 2: "usually spends about two hours shopping".' },
                  { prompt: 'True / False / Not Given: Susan buys two jars of sugar.', options: ['True', 'False', 'Not Given'], answer: 0, explain: 'Đoạn 2: "she takes two jars of sugar".' },
                ],
              },
              speakingAndWriting: {
                speakingTitle: 'Speaking: At the Shop',
                phrases: [
                  { en: 'Can I help you? — Yes, I’m looking for a bunch of bananas.', vi: 'Tôi giúp gì được bạn? — Vâng, tôi đang tìm một nải chuối.' },
                  { en: 'Have you ever been to this mall before? — Yes, I came here last month.', vi: 'Bạn từng tới trung tâm này chưa? — Rồi, tôi tới tháng trước.' },
                ],
                writingPrompt: 'Viết danh sách đi chợ cuối tuần gồm 5 món kèm đơn vị đóng gói (bag, bottle, carton, jar, bunch...).',
                sample:
                  'This Sunday, I am going to buy a bag of coffee, two cartons of fresh milk, a jar of honey, a bunch of bananas, and a bottle of mineral water.',
              },
              drills: [
                { prompt: 'Can you buy a ___ of milk and a ___ of bread?', options: ['carton / loaf', 'jar / bunch', 'can / bottle', 'box / bowl'], answer: 0, explain: 'Hộp sữa = carton of milk; ổ bánh mì = loaf of bread (hoặc slice).' },
                { prompt: '___ you ever ___ to Phu Quoc Island?', options: ['Did / go', 'Have / been', 'Were / been', 'Do / go'], answer: 1, explain: 'Hỏi trải nghiệm với "ever" → Have you ever been.' },
                { prompt: 'Yes, I ___ there with my family two years ago.', options: ['have gone', 'went', 'go', 'was going'], answer: 1, explain: 'Có mốc thời gian xác định "two years ago" → Quá khứ đơn: went.' },
                { prompt: 'Which item belongs to the "Seafood" category?', options: ['broccoli', 'cauliflower', 'shrimps', 'lamb'], answer: 2, explain: 'Shrimps (tôm) là hải sản (seafood).' },
              ],
            },
          },
        ],
      },
      {
        id: 'eng-r6',
        title: 'Review & Expansion: Units 11–12',
        duration: '20 phút',
        subtitle: 'Present Perfect, For/Since, Mary’s Travel Email & Mini-Dialogues (Trang 118–120)',
        blocks: [
          {
            type: 'english-review',
            data: {
              title: 'Review & Expansion 11 & 12 (Drills A–F)',
              pages: 'Trang 118–120',
              covers: 'Tổng ôn Hiện tại hoàn thành, for/since, đối chiếu Present Perfect vs Past Simple qua email du lịch của Mary (Paris, Amsterdam, Florence, Rome) và 4 hội thoại ngắn.',
              drills: [
                {
                  section: 'Part A–D: Present Perfect vs Past Simple',
                  instruction: 'Chọn đáp án đúng theo ngữ cảnh.',
                  items: [
                    { prompt: 'I ___ (not see) my cousin since last Tet.', options: ['didn’t see', 'haven’t seen', 'don’t see', 'wasn’t seeing'], answer: 1, explain: 'Có "since last Tet" → Hiện tại hoàn thành: haven’t seen.' },
                    { prompt: 'When ___ you ___ your new tablet?', options: ['have / bought', 'did / buy', 'do / buy', 'did / bought'], answer: 1, explain: 'Câu hỏi thời điểm cụ thể với "When" → Quá khứ đơn: did you buy.' },
                  ],
                },
                {
                  section: 'Part E–F: Mary’s Travel Email & Mini-Dialogues',
                  instruction: 'Hoàn thành trích đoạn email của Mary và hội thoại trải nghiệm.',
                  items: [
                    { prompt: 'Mary: "We ___ (arrive) in Paris last Monday, and so far we ___ (visit) Amsterdam and Florence too."', options: ['arrived / have visited', 'have arrived / visited', 'arrived / visited', 'arrive / visit'], answer: 0, explain: '"last Monday" (mốc quá khứ) → arrived; "so far" (cho tới nay) → have visited.' },
                    { prompt: 'A: "Have you ever tried an extreme sport?" — B: "Yes, I ___ bungee jumping in 2022."', options: ['have tried', 'tried', 'try', 'am trying'], answer: 1, explain: 'Có năm cụ thể "in 2022" → Quá khứ đơn: tried.' },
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
