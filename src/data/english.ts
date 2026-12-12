import type { Subject } from '../types/course'

export const englishSubject: Subject = {
  id: 'english',
  name: 'Tiếng Anh Cao Đẳng',
  shortName: 'Tiếng Anh',
  code: 'ENG-12U',
  author: 'Giáo trình 12 Units • DailyQuest',
  description:
    'Hệ thống 12 Units từ cơ bản đến nâng cao: Từ vựng có phát âm, 6 thì cốt lõi, Phát âm & Trọng âm, Đọc hiểu & Sắp xếp câu.',
  chapters: [
    {
      id: 'eng-p1',
      number: 'Chuyên đề 1 (Units 1–4)',
      title: 'Cuộc sống hằng ngày: Gia đình, Giải trí, Địa điểm & Ẩm thực',
      description:
        'Động từ To Be, Hiện tại đơn, Trạng từ tần suất, There is/are, Giới từ nơi chốn, Danh từ đếm được & Should.',
      lessons: [
        {
          id: 'eng-1-1',
          title: 'Units 1–2: Gia đình, Nghề nghiệp & Thời gian rảnh',
          duration: '15 phút',
          subtitle: 'Phân biệt động từ To Be vs Hiện tại đơn và cụm Play / Do / Go trong thể thao',
          blocks: [
            {
              type: 'lead',
              text: 'Hai unit mở đầu xoay quanh việc giới thiệu bản thân, gia đình, nghề nghiệp (teacher, doctor, taxi driver, shop assistant...) và thói quen lúc rảnh rỗi. Điểm mấu chốt là chia đúng động từ To Be và động từ thường ở Hiện tại đơn.',
              keyTakeaways: [
                'To Be: I đi với am; He/She/It đi với is; You/We/They đi với are. Trước danh từ (name, job) dùng tính từ sở hữu (my, his, her).',
                'Hiện tại đơn: He/She/It thêm -s/-es (goes, studies, watches); phủ định dùng doesn’t + V nguyên mẫu.',
                'Thể thao: PLAY + môn dùng bóng/thi đấu (football, volleyball); DO + võ/thể dục (karate, yoga, aerobics); GO + V-ing (swimming, jogging, cycling).',
              ],
            },
            {
              type: 'widget',
              widgetId: 'vocab-flashcards',
              title: 'Kho Flashcards 12 Units (có phát âm)',
              subtitle: 'Chọn Unit, chạm để lật thẻ và bấm Nghe phát âm chuẩn tiếng Anh.',
            },
            {
              type: 'comparison',
              title: 'Vị trí Trạng từ tần suất & Cách dùng Can / Can’t',
              leftTitle: 'Trạng từ tần suất (0% → 100%)',
              rightTitle: 'Động từ khuyết thiếu Can / Can’t',
              rows: [
                {
                  aspect: 'Thứ tự tăng dần',
                  left: 'never (0%) → hardly ever / rarely → sometimes → often → usually → always (100%).',
                  right: 'Dùng chung cho mọi ngôi (I/She/They can), không bao giờ thêm -s.',
                },
                {
                  aspect: 'Vị trí trong câu',
                  left: 'Đứng TRƯỚC động từ thường (He usually gets up early) nhưng đứng SAU To Be (She is often late).',
                  right: 'Sau can/can’t luôn là V nguyên mẫu (She can sing, không dùng can sings hay can to sing).',
                },
              ],
            },
          ],
        },
        {
          id: 'eng-1-2',
          title: 'Units 3–4: Địa điểm, Đường đi & Ăn uống',
          duration: '15 phút',
          subtitle: 'There is/are, giới từ chỉ vị trí, How much/How many và lời khuyên Should',
          blocks: [
            {
              type: 'lead',
              text: 'Unit 3 giúp bạn mô tả thành phố, phòng ở và chỉ đường (library, post office, opposite, behind, between). Unit 4 đi vào thực đơn nhà hàng và phân biệt danh từ đếm được với không đếm được.',
              keyTakeaways: [
                'There is + danh từ số ít / không đếm được; There are + danh từ số nhiều. Câu khẳng định dùng some, câu phủ định & nghi vấn dùng any.',
                'How many + danh từ đếm được số nhiều (apples, people, lights); How much + danh từ không đếm được (water, sugar, coffee, money).',
                'Lời khuyên: You should / shouldn’t + V nguyên mẫu (không dùng to, không thêm -s/-ing).',
              ],
            },
            {
              type: 'concepts',
              title: 'Từ vựng trọng tâm Units 3–4',
              cards: [
                {
                  badge: 'Unit 3 • Places',
                  title: 'Cặp tính từ trái nghĩa',
                  summary: 'expensive (đắt) ↔ cheap (rẻ); busy (đông đúc) ↔ quiet (yên tĩnh). Giới từ: on, under, behind, opposite, between.',
                  accent: 'sky',
                },
                {
                  badge: 'Unit 4 • Seafood & Dairy',
                  title: 'Nhóm thực phẩm hay gặp',
                  summary: 'Seafood: prawn (tôm), salmon (cá hồi). Dairy: cheese (phô mai), butter (bơ). Main course, Dessert, Drink.',
                  accent: 'amber',
                },
                {
                  badge: 'Unit 3 • Reading',
                  title: 'Đà Nẵng — Thành phố đáng sống',
                  summary: 'Dragon Bridge, My Khe Beach, Ngu Hanh Son, fresh seafood, people are honest and friendly.',
                  accent: 'emerald',
                },
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-eng-1-1',
          question: 'Chọn câu đúng ngữ pháp với trạng từ chỉ tần suất:',
          options: [
            'He gets usually up early.',
            'He usually gets up early.',
            'She is late often for class.',
            'She can sings very well.',
          ],
          correctIndex: 1,
          explanation: 'Trạng từ tần suất (usually) đứng trước động từ thường (gets) và đứng sau động từ To Be.',
        },
        {
          id: 'q-eng-1-2',
          question: '___ sugar do you need for this cake?',
          options: ['How many', 'How much', 'How long', 'How often'],
          correctIndex: 1,
          explanation: 'Sugar (đường) là danh từ không đếm được nên phải dùng How much.',
        },
        {
          id: 'q-eng-1-3',
          question: 'Môn thể thao nào đi với động từ "go"?',
          options: ['karate', 'football', 'cycling', 'volleyball'],
          correctIndex: 2,
          explanation: 'Các hoạt động tận cùng bằng -ing (cycling, swimming, jogging) đi với go.',
        },
      ],
    },
    {
      id: 'eng-p2',
      number: 'Chuyên đề 2 (Units 5–8)',
      title: 'Sự kiện, Kỳ nghỉ & Sở thích: Hệ thống 4 Thì cốt lõi',
      description:
        'Hiện tại tiếp diễn, Quá khứ của Be/Can, Quá khứ đơn vs Quá khứ tiếp diễn, và cấu trúc V + to-V / V-ing.',
      lessons: [
        {
          id: 'eng-2-1',
          title: 'Units 5–6: Ngoại hình, Trang phục & Kỳ nghỉ',
          duration: '15 phút',
          subtitle: 'Phân biệt be/have khi tả người, Hiện tại tiếp diễn và Quá khứ đơn (was/were/could)',
          blocks: [
            {
              type: 'lead',
              text: 'Khi miêu tả người (Unit 5), dùng IS với vóc dáng/tóc hói (tall, thin, bald) và HAVE/HAS với đặc điểm sở hữu (straight black hair, a beard, mustache). Sang Unit 6, ta chuyển về quá khứ với was/were, could và động từ bất quy tắc.',
              keyTakeaways: [
                'Hiện tại tiếp diễn (am/is/are + V-ing): đi với now, at the moment, today, Look!, Listen!.',
                'Quá khứ của Be: I/He/She/It + was (wasn’t); You/We/They + were (weren’t).',
                'Could + V nguyên mẫu: diễn tả khả năng trong quá khứ (He could swim when he was five).',
              ],
            },
            {
              type: 'widget',
              widgetId: 'tense-timeline',
              title: 'Trục thời gian 6 Thì Tiếng Anh cốt lõi',
              subtitle: 'Chọn từng thì để xem công thức, dấu hiệu nhận biết và nghe câu ví dụ.',
            },
          ],
        },
        {
          id: 'eng-2-2',
          title: 'Units 7–8: Hoạt động hằng ngày & Sở thích',
          duration: '15 phút',
          subtitle: 'V + to-V vs V + V-ing, và phối hợp Quá khứ đơn – Quá khứ tiếp diễn (When / While)',
          blocks: [
            {
              type: 'lead',
              text: 'Unit 7 tập trung vào tính cách (kind, polite, patient, generous, hard-working) và các động từ theo sau bởi to-V hoặc V-ing. Unit 8 phân biệt hành động đang diễn ra trong quá khứ (was/were + V-ing) bị hành động ngắn cắt ngang (V2/V-ed).',
              keyTakeaways: [
                'Nhóm + to-V: want, decide, refuse, expect, promise (Mary wants to learn Vietnamese).',
                'Nhóm + V-ing: enjoy, finish, keep, avoid, mind (She enjoys going to the cinema).',
                'Quá khứ kết hợp: When she came (cắt ngang, QKĐ), he was watching TV (đang diễn ra, QKTD).',
              ],
            },
            {
              type: 'comparison',
              title: 'Bẫy hay gặp trong đề thi Units 7–8',
              leftTitle: 'Động từ nhận thức & cảm xúc',
              rightTitle: 'Động từ bất quy tắc hay ra',
              rows: [
                {
                  aspect: 'Quy tắc',
                  left: 'like, love, know, understand dùng Hiện tại đơn ngay cả khi nói về cảm nhận lúc này (I don’t know her name).',
                  right: 'go → went · send → sent · buy → bought · come → came · understand → understood · take → took.',
                },
                {
                  aspect: 'Ví dụ chuẩn',
                  left: 'I like this pizza, it’s really nice (không dùng am liking).',
                  right: 'She sent a message yesterday morning.',
                },
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-eng-2-1',
          question: 'When she came, he ___ TV.',
          options: ['watched', 'was watching', 'watches', 'is watching'],
          correctIndex: 1,
          explanation: 'Hành động đang diễn ra trong quá khứ (xem TV) bị hành động khác cắt ngang (cô ấy đến) dùng Quá khứ tiếp diễn: was watching.',
        },
        {
          id: 'q-eng-2-2',
          question: 'She enjoys ___ to the cinema at weekends.',
          options: ['to go', 'go', 'going', 'goes'],
          correctIndex: 2,
          explanation: 'Sau động từ enjoy luôn dùng danh động từ V-ing (going).',
        },
        {
          id: 'q-eng-2-3',
          question: 'He ___ swim when he was a child.',
          options: ['could', 'coulds', 'could swam', 'can'],
          correctIndex: 0,
          explanation: 'Diễn tả khả năng trong quá khứ dùng could + V nguyên mẫu (swim).',
        },
      ],
    },
    {
      id: 'eng-p3',
      number: 'Chuyên đề 3 (Units 9–12)',
      title: 'Tương lai, So sánh, Công nghệ & Mua sắm',
      description:
        'Will vs Going to, So sánh hơn/nhất/bằng, Hiện tại hoàn thành (for/since) và Từ chỉ lượng.',
      lessons: [
        {
          id: 'eng-3-1',
          title: 'Units 9–10: Dự định tương lai & So sánh tính từ',
          duration: '15 phút',
          subtitle: 'Phân biệt Will / Going to, lượng từ much/many/a few/a little và 3 cấp so sánh',
          blocks: [
            {
              type: 'lead',
              text: 'Unit 9 giúp phân biệt quyết định tức thời (will) với kế hoạch/dấu hiệu rõ ràng (be going to) và cách dùng a few / a little. Unit 10 tổng hợp toàn bộ quy tắc so sánh hơn, so sánh nhất và so sánh bằng (as ... as).',
              keyTakeaways: [
                'Will: quyết định ngay lúc nói, lời hứa, dự đoán sau "I think". Going to: kế hoạch đã định, có bằng chứng (Look at the clouds! It is going to rain).',
                'a few + danh từ đếm được số nhiều (a few friends); a little + danh từ không đếm được (a little water).',
                'So sánh: Ngắn thêm -er / the -est (big → bigger, happy → happier). Dài dùng more / the most. Bất quy tắc: good → better → best; bad → worse → worst. Bằng: as + adj + as.',
              ],
            },
            {
              type: 'concepts',
              title: 'Từ vựng Tính cách Unit 10 hay thi',
              cards: [
                {
                  badge: 'Tích cực',
                  title: 'punctual · reliable · sociable',
                  summary: 'punctual (đúng giờ), reliable (đáng tin cậy), sociable / outgoing (hòa đồng), optimistic (lạc quan), easygoing (dễ tính).',
                  accent: 'emerald',
                },
                {
                  badge: 'Tiêu cực',
                  title: 'stingy · forgetful · moody',
                  summary: 'stingy (keo kiệt), forgetful (hay quên), moody (thất thường), selfish (ích kỷ), disorganized (luộm thuộm).',
                  accent: 'rose',
                },
              ],
            },
          ],
        },
        {
          id: 'eng-3-2',
          title: 'Units 11–12: Công nghệ, Mua sắm & Hiện tại hoàn thành',
          duration: '15 phút',
          subtitle: 'Phân biệt Hiện tại hoàn thành (for/since) vs Quá khứ đơn và từ chỉ lượng (bag, jar, carton)',
          blocks: [
            {
              type: 'lead',
              text: 'Hai unit cuối kết hợp chủ đề hiện đại (smartphone, wireless router, web browser, firewall) với đi chợ mua sắm (a bunch of grapes, a jar of sugar, a carton of milk) và trọng tâm ngữ pháp Hiện tại hoàn thành.',
              keyTakeaways: [
                'Hiện tại hoàn thành (have/has + V3): dùng với for + khoảng thời gian (for 6 years), since + mốc thời gian (since 1998), ever, never, just, yet.',
                'Quá khứ đơn: bắt buộc dùng khi có mốc thời gian cụ thể đã chấm dứt (2 days ago, last night, last year).',
                'Từ chỉ lượng: a bag of chips, a bunch of grapes, a slice of pizza, a carton of milk, a jar of jam, a bottle of water.',
              ],
            },
            {
              type: 'callout',
              variant: 'tip',
              title: 'Mẹo phân biệt nhanh For vs Since & HTHT vs QKĐ',
              body: 'Thấy mốc năm/ngày cụ thể ở quá khứ (yesterday, 2 days ago, last year) → chọn ngay V2/V-ed. Thấy "for + số năm/tháng", "since + năm", "ever", "already", "yet" → chọn have/has + V3.',
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-eng-3-1',
          question: 'Look at the dark clouds! It ___ rain soon.',
          options: ['will', 'is going to', 'rains', 'rained'],
          correctIndex: 1,
          explanation: 'Dự đoán có dấu hiệu/bằng chứng rõ ràng ở hiện tại (mây đen) dùng be going to.',
        },
        {
          id: 'q-eng-3-2',
          question: 'I have learned English ___ 6 years, and I have known Peter ___ 2018.',
          options: ['since / for', 'for / since', 'from / since', 'for / from'],
          correctIndex: 1,
          explanation: 'for + khoảng thời gian (6 years); since + mốc thời gian (2018).',
        },
        {
          id: 'q-eng-3-3',
          question: 'I ___ him at the airport two days ago.',
          options: ['have met', 'met', 'meet', 'am meeting'],
          correctIndex: 1,
          explanation: 'Có mốc thời gian cụ thể kết thúc trong quá khứ (two days ago) nên dùng Quá khứ đơn (met).',
        },
      ],
    },
    {
      id: 'eng-p4',
      number: 'Chuyên đề 4 (Luyện thi 4 Phần)',
      title: 'Chiến thuật Phát âm, Trọng âm, Đọc hiểu & Sắp xếp câu',
      description:
        'Thực hành theo đúng cấu trúc đề thi Cao đẳng 4 phần: Phonetics, Vocabulary & Grammar, Reading và Writing.',
      lessons: [
        {
          id: 'eng-4-1',
          title: 'Phần I & III: Mẹo Phát âm, Trọng âm & Đọc hiểu',
          duration: '14 phút',
          subtitle: 'Quy tắc đuôi -ed / -s / chữ cái câm và kỹ thuật tìm dẫn chứng trong bài đọc',
          blocks: [
            {
              type: 'lead',
              text: 'Trong đề thi 4 phần, Phần I (Phonetics) kiểm tra cách đọc nguyên âm/phụ âm và vị trí trọng âm; Phần III (Reading) kiểm tra đọc hiểu ABCD, True/False/Not Given và điền từ tóm tắt.',
              keyTakeaways: [
                'Đuôi -ed: /ɪd/ sau t, d (wanted, needed, visited); /t/ sau k, p, s, ch, sh, f (worked, walked); /d/ với âm còn lại (played, cleaned).',
                'Đuôi -s/-es: /ɪz/ sau s, x, z, ch, sh, ge (watches); /s/ sau p, k, t, f (cooks, books, stops).',
                'Chữ cái câm hay thi: h câm (hour, honest, heir), k câm (know, knee, knock), b câm (climb), w câm (who, sword).',
              ],
            },
            {
              type: 'widget',
              widgetId: 'reading-highlighter',
              title: 'Luyện Đọc hiểu & Soi dẫn chứng (True / False / ABCD)',
              subtitle: 'Chọn bài đọc và bật/tắt tính năng tô sáng từ khóa dẫn chứng trực tiếp trong đoạn văn.',
            },
          ],
        },
        {
          id: 'eng-4-2',
          title: 'Phần IV (Writing): Xếp từ thành câu hoàn chỉnh',
          duration: '12 phút',
          subtitle: 'Thực hành ghép từ trực tiếp để làm chủ trật tự câu khẳng định, phủ định và nghi vấn',
          blocks: [
            {
              type: 'lead',
              text: 'Phần IV yêu cầu sắp xếp các từ cho sẵn thành câu đúng ngữ pháp. Hãy xác định Chủ ngữ (S) + Trợ động từ/Trạng từ + Động từ chính (V) + Tân ngữ + Trạng ngữ thời gian/nơi chốn ở cuối câu.',
              keyTakeaways: [
                'Câu hỏi Wh- hoặc Trợ động từ (Do/Does/Did/Have/Is/Are/Can/Will) luôn đứng đầu câu.',
                'Trạng từ thời gian (yesterday, every morning, last night, now) thường đặt ở cuối câu.',
                'Tính từ luôn đứng trước danh từ (a blue dress, a digital camera, fresh strawberries).',
              ],
            },
            {
              type: 'widget',
              widgetId: 'sentence-builder',
              title: 'Phòng luyện Sắp xếp câu (Part IV)',
              subtitle: 'Chạm vào từng thẻ từ để ghép thành câu tiếng Anh hoàn chỉnh và kiểm tra ngay.',
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-eng-4-1',
          question: 'Chọn từ có phần gạch chân phát âm KHÁC với ba từ còn lại:',
          options: ['want[ed]', 'need[ed]', 'walk[ed]', 'visit[ed]'],
          correctIndex: 2,
          explanation: 'walked kết thúc bằng âm /k/ nên -ed đọc là /t/; wanted, needed, visited kết thúc bằng t/d nên đọc là /ɪd/.',
        },
        {
          id: 'q-eng-4-2',
          question: 'Chọn từ có trọng âm chính rơi vào vị trí KHÁC với ba từ còn lại:',
          options: ['favourite', 'exciting', 'excellent', 'dangerous'],
          correctIndex: 1,
          explanation: 'ex’CITing nhấn âm 2; ’favourite, ’excellent, ’dangerous nhấn âm 1.',
        },
        {
          id: 'q-eng-4-3',
          question: 'Chọn từ có chữ cái đầu KHÔNG phát âm (âm câm):',
          options: ['house', 'home', 'honest', 'hope'],
          correctIndex: 2,
          explanation: 'Trong honest (cũng như hour, heir), chữ h là âm câm.',
        },
      ],
    },
  ],
}
