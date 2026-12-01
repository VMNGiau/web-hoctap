import type { Subject } from '../types/course'

export const lawSubject: Subject = {
  id: 'law',
  name: 'Pháp luật (6M0022)',
  shortName: 'Pháp luật',
  code: '6M0022',
  author: 'Trường Cao đẳng Bến Tre',
  description:
    '8 chuyên đề pháp luật cốt lõi: Nhà nước & Pháp luật, Hiến pháp, Dân sự, Lao động, Hành chính, Hình sự, Phòng chống tham nhũng và Bảo vệ người tiêu dùng.',
  chapters: [
    {
      id: 'law-c1',
      number: 'Chương 1',
      title: 'Một số vấn đề chung về Nhà nước & Pháp luật',
      description:
        'Bản chất, chức năng, bộ máy Nhà nước CHXHCN Việt Nam và cấu trúc hệ thống pháp luật.',
      lessons: [
        {
          id: 'law-1-1',
          title: '1. Nhà nước CHXHCN Việt Nam & Bộ máy Nhà nước',
          duration: '14 phút',
          subtitle: 'Bản chất giai cấp – xã hội, 6 đặc trưng và sơ đồ tương tác 5 hệ thống cơ quan',
          blocks: [
            {
              type: 'lead',
              text: 'Nhà nước luôn mang hai thuộc tính song hành là tính giai cấp và tính xã hội. Tại Việt Nam, Điều 2 Hiến pháp 2013 khẳng định: Nhà nước CHXHCN Việt Nam là nhà nước pháp quyền xã hội chủ nghĩa của Nhân dân, do Nhân dân, vì Nhân dân.',
              keyTakeaways: [
                'Chức năng Nhà nước chia làm 2 nhóm: Đối nội (kinh tế, an ninh, văn hóa-giáo dục, pháp chế, quyền tự do) và Đối ngoại (bảo vệ Tổ quốc, hợp tác quốc tế).',
                '5 nguyên tắc tổ chức: Quyền lực nhân dân; Đảng lãnh đạo; Tập trung dân chủ; Pháp chế XHCN (Điều 12 HP); Bình đẳng đoàn kết dân tộc.',
                'Quyền lực nhà nước là thống nhất nhưng có sự phân công, phối hợp giữa lập pháp, hành pháp và tư pháp.',
              ],
            },
            {
              type: 'widget',
              widgetId: 'state-apparatus',
              title: 'Sơ đồ tương tác Bộ máy Nhà nước CHXHCN Việt Nam',
              subtitle: 'Nhấp vào từng cơ quan để khám phá vị trí pháp lý, thành phần và quyền hạn.',
            },
            {
              type: 'concepts',
              title: '6 Đặc trưng cơ bản của Nhà nước ta',
              cards: [
                { badge: '01', title: 'Quyền lực thuộc về Nhân dân', summary: 'Nền tảng là liên minh công nhân – nông dân – trí thức; nhân dân thực hiện quyền lực qua bầu cử, giám sát, khiếu kiện.', accent: 'emerald' },
                { badge: '02', title: 'Dân chủ thực sự & rộng rãi', summary: 'Dân chủ về kinh tế (nhiều thành phần), chính trị (dân biết, dân bàn, dân làm, dân kiểm tra) và tư tưởng – văn hóa.', accent: 'emerald' },
                { badge: '03', title: 'Đại đoàn kết các dân tộc', summary: 'Nhà nước của tất cả các dân tộc, ưu tiên vùng sâu, vùng xa, dân tộc ít người.', accent: 'sky' },
                { badge: '04', title: 'Nhà nước pháp quyền XHCN', summary: 'Mọi hoạt động của cơ quan nhà nước, tổ chức đều đặt trong khuôn khổ pháp luật.', accent: 'amber' },
                { badge: '05', title: 'Tính xã hội rộng rãi', summary: 'Chăm lo phúc lợi, phòng chống thiên tai, y tế, việc làm, hỗ trợ người yếu thế.', accent: 'sky' },
                { badge: '06', title: 'Đối ngoại hòa bình, hữu nghị', summary: 'Việt Nam muốn làm bạn với tất cả các nước trên nguyên tắc tôn trọng độc lập, cùng có lợi.', accent: 'emerald' },
              ],
            },
          ],
        },
        {
          id: 'law-1-2',
          title: '2. Hệ thống Pháp luật & Quy phạm Pháp luật',
          duration: '12 phút',
          subtitle: 'Giải phẫu 3 bộ phận của Quy phạm pháp luật, 12 ngành luật và hệ thống văn bản',
          blocks: [
            {
              type: 'lead',
              text: 'Quy phạm pháp luật là "tế bào" nhỏ nhất tạo nên hệ thống pháp luật (gồm: Quy phạm pháp luật → Chế định pháp luật → 12 Ngành luật). Ngoài văn bản QPPL, Việt Nam còn thừa nhận án lệ và tập quán pháp trong một số trường hợp (Điều 7 Luật HN&GĐ 2014).',
              keyTakeaways: [
                'Một quy phạm pháp luật gồm 3 bộ phận: Giả định, Quy định, Chế tài (nhưng không phải lúc nào cũng đủ cả 3).',
                'Hệ thống pháp luật VN gồm 12 ngành luật (Hiến pháp, Hành chính, Hình sự, Tố tụng HS, Dân sự, Tố tụng DS, HN&GĐ, Kinh tế, Tài chính, Ngân hàng, Đất đai, Lao động).',
                'Văn bản luật (Hiến pháp, Luật, Nghị quyết Quốc hội) có giá trị cao hơn Văn bản dưới luật.',
              ],
            },
            {
              type: 'widget',
              widgetId: 'legal-norm-anatomy',
              title: 'Bộ giải phẫu Quy phạm Pháp luật',
              subtitle: 'Tách màu trực tiếp 3 thành phần Giả định – Quy định – Chế tài trên các điều luật thực tế.',
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-law-1-1',
          question: 'Theo Điều 2 Hiến pháp 2013, nền tảng của quyền lực nhà nước thuộc về Nhân dân là liên minh giữa:',
          options: [
            'Giai cấp công nhân, nông dân và đội ngũ trí thức',
            'Quốc hội, Chính phủ và Tòa án',
            'Các doanh nghiệp nhà nước và tư nhân',
            'Tầng lớp doanh nhân và công chức',
          ],
          correctIndex: 0,
          explanation: 'Điều 2 Hiến pháp 2013 quy định tất cả quyền lực nhà nước thuộc về Nhân dân mà nền tảng là liên minh giữa giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức.',
        },
        {
          id: 'q-law-1-2',
          question: 'Bộ phận nào của quy phạm pháp luật trả lời cho câu hỏi "Phải gánh chịu hậu quả gì nếu không thực hiện đúng?"',
          options: ['Giả định', 'Quy định', 'Chế tài', 'Chế định'],
          correctIndex: 2,
          explanation: 'Chế tài nêu lên hậu quả pháp lý bất lợi mà chủ thể phải gánh chịu khi vi phạm phần Quy định.',
        },
      ],
    },
    {
      id: 'law-c2',
      number: 'Chương 2',
      title: 'Hiến pháp',
      description:
        'Vị trí tối cao của Hiến pháp 2013 (sửa đổi, bổ sung 2025), chế độ chính trị, quyền con người và chính sách kinh tế – xã hội.',
      lessons: [
        {
          id: 'law-2-1',
          title: 'Hiến pháp 2013 & Các nội dung cơ bản',
          duration: '12 phút',
          subtitle: 'Đạo luật gốc có hiệu lực pháp lý cao nhất (Điều 119) và quyền con người – công dân',
          blocks: [
            {
              type: 'lead',
              text: 'Hiến pháp 2013 (11 chương, 120 điều, hiệu lực từ 01/01/2014, sửa đổi bổ sung năm 2025) là đạo luật cơ bản, quan trọng nhất. Mọi văn bản pháp luật khác đều có hiệu lực thấp hơn và không được trái với Hiến pháp.',
              keyTakeaways: [
                'Hệ thống chính trị gồm: Đảng Cộng sản VN (lãnh đạo), Nhà nước CHXHCN VN, Mặt trận Tổ quốc VN và 5 đoàn thể chính trị - xã hội.',
                'Hình thức chính thể: Dân chủ; Cấu trúc: Nhà nước đơn nhất.',
                'Từ Hiến pháp 2013, Quyền con người lần đầu tiên được ghi nhận thành tên một Chương riêng (Điều 14–49).',
              ],
            },
            {
              type: 'concepts',
              title: 'Các trụ cột chính sách từ Điều 50 đến Điều 63 Hiến pháp 2013',
              cards: [
                { badge: 'Điều 51–53', title: 'Kinh tế & Tài sản công', summary: 'Kinh tế thị trường định hướng XHCN, kinh tế nhà nước chủ đạo; tài sản hợp pháp không bị quốc hữu hóa; đất đai, tài nguyên thuộc sở hữu toàn dân.', accent: 'emerald' },
                { badge: 'Điều 54', title: 'Đất đai & Thu hồi đất', summary: 'Quyền sử dụng đất được bảo hộ. Thu hồi đất vì quốc phòng, an ninh, phát triển KT-XH phải công khai, minh bạch, bồi thường.', accent: 'amber' },
                { badge: 'Điều 58–61', title: 'Y tế, An sinh & Giáo dục', summary: 'Giáo dục và KH&CN là quốc sách hàng đầu; giáo dục tiểu học bắt buộc và không thu học phí; phát triển bảo hiểm y tế toàn dân.', accent: 'sky' },
                { badge: 'Điều 63', title: 'Bảo vệ môi trường', summary: 'Khuyến khích năng lượng tái tạo; tổ chức, cá nhân gây ô nhiễm phải xử lý nghiêm và bồi thường thiệt hại.', accent: 'emerald' },
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-law-2-1',
          question: 'Theo Điều 61 và Điều 62 Hiến pháp 2013, lĩnh vực nào được xác định là "quốc sách hàng đầu"?',
          options: [
            'Chỉ có Công nghiệp nặng',
            'Phát triển giáo dục và Phát triển khoa học & công nghệ',
            'Xuất khẩu nông sản',
            'Du lịch và dịch vụ',
          ],
          correctIndex: 1,
          explanation: 'Điều 61 khẳng định phát triển giáo dục là quốc sách hàng đầu; Điều 62 khẳng định phát triển KH&CN là quốc sách hàng đầu.',
        },
      ],
    },
    {
      id: 'law-c3',
      number: 'Chương 3',
      title: 'Pháp luật Dân sự',
      description:
        'Chủ thể dân sự, năng lực hành vi theo độ tuổi, quyền sở hữu tài sản và hợp đồng dân sự (BLDS 2015).',
      lessons: [
        {
          id: 'law-3-1',
          title: 'Chủ thể, Tài sản & Hợp đồng dân sự',
          duration: '15 phút',
          subtitle: 'Kiểm tra năng lực hành vi theo tuổi và 3 quyền năng của chủ sở hữu',
          blocks: [
            {
              type: 'lead',
              text: 'Luật Dân sự điều chỉnh quan hệ tài sản và quan hệ nhân thân trên cơ sở bình đẳng, tự do ý chí, độc lập tài sản và tự chịu trách nhiệm (5 nguyên tắc cơ bản tại Điều 3 BLDS 2015).',
              keyTakeaways: [
                'Năng lực pháp luật dân sự có từ khi sinh ra đến khi chết; Năng lực hành vi dân sự phát triển theo độ tuổi và khả năng nhận thức.',
                'Tài sản gồm: vật, tiền, giấy tờ có giá và quyền tài sản (chia thành Bất động sản và Động sản).',
                'Quyền sở hữu gồm 3 quyền: Chiếm hữu (ngay tình / không ngay tình), Sử dụng (hưởng hoa lợi, lợi tức), Định đoạt.',
              ],
            },
            {
              type: 'widget',
              widgetId: 'age-capacity-checker',
              title: 'Thước đo Năng lực & Trách nhiệm pháp lý theo Độ tuổi',
              subtitle: 'Kéo thanh trượt để đối chiếu quy định ở cả 4 ngành luật: Dân sự, Lao động, Hành chính, Hình sự.',
            },
            {
              type: 'concepts',
              title: 'Hợp đồng dân sự (Điều 385 – 398 BLDS 2015)',
              cards: [
                { badge: '3 Hình thức', title: 'Giao kết hợp đồng', summary: 'Lời nói (miệng), Văn bản (viết tay/đánh máy/điện tử), hoặc Hành vi cụ thể.', accent: 'emerald' },
                { badge: 'Phân loại', title: 'Song vụ vs Đơn vụ', summary: 'Song vụ: mỗi bên đều có nghĩa vụ (VD: mua bán). Đơn vụ: chỉ 1 bên có nghĩa vụ (VD: tặng cho không điều kiện).', accent: 'sky' },
                { badge: 'Quyền khác', title: '3 quyền đối với tài sản', summary: 'Quyền đối với BĐS liền kề (lối đi, cấp thoát nước), Quyền hưởng dụng (tối đa 30 năm với pháp nhân), Quyền bề mặt.', accent: 'amber' },
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-law-3-1',
          question: 'Quyền sở hữu tài sản theo Điều 158 BLDS 2015 bao gồm 3 quyền nào?',
          options: [
            'Mua, bán và tặng cho',
            'Chiếm hữu, sử dụng và định đoạt',
            'Thế chấp, cầm cố và bảo lãnh',
            'Hưởng dụng, bề mặt và thừa kế',
          ],
          correctIndex: 1,
          explanation: 'Điều 158 BLDS 2015 quy định quyền sở hữu bao gồm quyền chiếm hữu, quyền sử dụng và quyền định đoạt tài sản.',
        },
      ],
    },
    {
      id: 'law-c4',
      number: 'Chương 4',
      title: 'Pháp luật Lao động',
      description:
        'Hợp đồng lao động, đơn phương chấm dứt, lương tối thiểu vùng (NĐ 74/2024), làm thêm giờ và kỷ luật lao động.',
      lessons: [
        {
          id: 'law-4-1',
          title: 'Hợp đồng, Tiền lương & Chấm dứt Hợp đồng lao động',
          duration: '16 phút',
          subtitle: 'Công cụ tra cứu ngày báo trước 45/30/3 và máy tính lương tăng ca 150% – 300%',
          blocks: [
            {
              type: 'lead',
              text: 'Bộ luật Lao động 2019 bảo vệ quyền lợi hợp pháp của cả người lao động (NLĐ) và người sử dụng lao động (NSDLĐ), khuyến khích các thỏa thuận có lợi hơn cho NLĐ và quy định mức lương tối thiểu vùng (NĐ 74/2024/NĐ-CP từ 01/07/2024).',
              keyTakeaways: [
                'Có 2 loại HĐLĐ (Điều 22): Không xác định thời hạn và Xác định thời hạn (không quá 36 tháng). HĐLĐ điện tử có giá trị như văn bản.',
                'Lương tối thiểu vùng tăng 6% từ 01/07/2024: Vùng I (4.960.000đ), Vùng II (4.410.000đ), Vùng III (3.860.000đ), Vùng IV (3.450.000đ).',
                '4 hình thức kỷ luật lao động: Khiển trách; Kéo dài nâng lương ≤ 6 tháng; Cách chức; Sa thải (áp dụng khi trộm cắp, tiết lộ bí mật, tự ý bỏ việc 5 ngày/30 ngày hoặc 20 ngày/365 ngày...).',
              ],
            },
            {
              type: 'widget',
              widgetId: 'labor-overtime-calc',
              title: 'Công cụ Tra cứu Báo trước & Tính lương Làm thêm giờ',
              subtitle: 'Kiểm tra số ngày báo trước khi nghỉ việc và tính nhanh tiền lương tăng ca ngày thường / lễ / ban đêm.',
            },
            {
              type: 'callout',
              variant: 'law',
              title: 'Các trường hợp chấm dứt HĐLĐ & Nghỉ hưởng nguyên lương',
              body: 'NLĐ tự ý bỏ việc không lý do chính đáng từ 05 ngày làm việc liên tục trở lên ⇒ NSDLĐ có quyền đơn phương chấm dứt không cần báo trước (Điều 36). Ngoài ra, NLĐ được nghỉ lễ Tết nguyên lương (Tết Âm lịch 5 ngày, 30/4, 1/5, Giỗ Tổ 10/3 ÂL...).',
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-law-4-1',
          question: 'Theo Nghị định 74/2024/NĐ-CP (từ 01/07/2024), mức lương tối thiểu vùng I là bao nhiêu?',
          options: ['4.680.000 đồng/tháng', '4.960.000 đồng/tháng', '4.410.000 đồng/tháng', '3.860.000 đồng/tháng'],
          correctIndex: 1,
          explanation: 'Nghị định 74/2024/NĐ-CP tăng 6% từ 01/07/2024: Vùng I tăng từ 4.680.000 lên 4.960.000 đồng/tháng.',
        },
        {
          id: 'q-law-4-2',
          question: 'Người lao động làm thêm giờ vào ngày nghỉ lễ, tết có hưởng lương được trả ít nhất bằng bao nhiêu % (chưa kể tiền lương ngày lễ)?',
          options: ['150%', '200%', '250%', '300%'],
          correctIndex: 3,
          explanation: 'Ngày thường ít nhất 150%, ngày nghỉ hằng tuần ít nhất 200%, ngày nghỉ lễ/tết ít nhất 300%.',
        },
      ],
    },
    {
      id: 'law-c5',
      number: 'Chương 5',
      title: 'Pháp luật Hành chính',
      description:
        'Phương pháp mệnh lệnh – đơn phương, dấu hiệu vi phạm hành chính và nguyên tắc, hình thức xử phạt.',
      lessons: [
        {
          id: 'law-5-1',
          title: 'Vi phạm & Xử phạt Vi phạm Hành chính',
          duration: '10 phút',
          subtitle: 'Phân biệt xử phạt chính vs bổ sung và độ tuổi chịu trách nhiệm hành chính',
          blocks: [
            {
              type: 'lead',
              text: 'Luật Hành chính điều chỉnh các quan hệ xã hội trong quản lý hành chính nhà nước bằng phương pháp mệnh lệnh ("quyền lực – phục tùng"). Vi phạm hành chính có mức độ nguy hiểm thấp hơn tội phạm hình sự.',
              keyTakeaways: [
                'Một hành vi vi phạm hành chính chỉ bị xử phạt một lần; thực hiện nhiều hành vi thì bị phạt về từng hành vi.',
                'Từ đủ 14 đến dưới 16 tuổi: chỉ bị phạt VPHC do CỐ Ý. Từ đủ 16 tuổi trở lên: phạt mọi VPHC.',
                'Hình thức xử phạt chính: Cảnh cáo hoặc Phạt tiền. Bổ sung: Tước giấy phép/chứng chỉ hành nghề, Tịch thu tang vật/phương tiện, Trục xuất.',
              ],
            },
            {
              type: 'comparison',
              title: 'Hình thức Xử phạt Chính vs Bổ sung',
              leftTitle: 'Xử phạt Chính (Độc lập)',
              rightTitle: 'Xử phạt Bổ sung (Kèm theo)',
              rows: [
                {
                  aspect: 'Gồm các biện pháp',
                  left: '1) Cảnh cáo; 2) Phạt tiền.',
                  right: '1) Tước quyền sử dụng giấy phép/chứng chỉ có thời hạn hoặc đình chỉ hoạt động; 2) Tịch thu tang vật, phương tiện; 3) Trục xuất.',
                },
                {
                  aspect: 'Nguyên tắc áp dụng',
                  left: 'Mỗi vi phạm chỉ áp dụng 1 hình thức xử phạt chính.',
                  right: 'Có thể áp dụng một hoặc nhiều hình thức bổ sung kèm theo hình thức chính.',
                },
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-law-5-1',
          question: 'Người từ đủ 14 tuổi đến dưới 16 tuổi bị xử phạt vi phạm hành chính trong trường hợp nào?',
          options: [
            'Mọi hành vi vi phạm hành chính',
            'Chỉ đối với vi phạm hành chính do cố ý',
            'Không bị xử phạt trong mọi trường hợp',
            'Chỉ bị phạt cảnh cáo',
          ],
          correctIndex: 1,
          explanation: 'Theo mục 2.2.3 Chương 5, người từ đủ 14 đến dưới 16 tuổi chỉ bị xử phạt VPHC về vi phạm do cố ý.',
        },
      ],
    },
    {
      id: 'law-c6',
      number: 'Chương 6',
      title: 'Pháp luật Hình sự',
      description:
        'Tội phạm, 4 yếu tố cấu thành tội phạm, các giai đoạn phạm tội, đồng phạm, tình tiết loại trừ và hệ thống hình phạt.',
      lessons: [
        {
          id: 'law-6-1',
          title: 'Tội phạm, Cấu thành tội phạm & Hệ thống Hình phạt',
          duration: '16 phút',
          subtitle: 'Phân loại 4 mức độ tội phạm, 4 yếu tố cấu thành và phòng vệ chính đáng',
          blocks: [
            {
              type: 'lead',
              text: 'Luật Hình sự sử dụng phương pháp quyền uy để xác định hành vi nguy hiểm cho xã hội nào là tội phạm và áp dụng hình phạt nghiêm khắc nhất của Nhà nước.',
              keyTakeaways: [
                '4 loại tội phạm (Điều 9 BLHS): Ít nghiêm trọng (≤ 3 năm), Nghiêm trọng (≤ 7 năm), Rất nghiêm trọng (≤ 15 năm), Đặc biệt nghiêm trọng (> 15–20 năm, chung thân, tử hình).',
                '4 giai đoạn thực hiện tội phạm: Chuẩn bị phạm tội → Phạm tội chưa đạt → Tội phạm hoàn thành (hoặc Tự ý nửa chừng chấm dứt → được miễn TNHS về tội định phạm).',
                '3 tình tiết loại trừ tính nguy hiểm: Sự kiện bất ngờ (Điều 20), Phòng vệ chính đáng (Điều 22), Tình thế cấp thiết (Điều 23).',
              ],
            },
            {
              type: 'widget',
              widgetId: 'criminal-elements',
              title: 'Khám phá 4 Yếu tố Cấu thành Tội phạm',
              subtitle: 'Nhấp vào từng yếu tố để xem dấu hiệu bắt buộc định tội danh.',
            },
            {
              type: 'concepts',
              title: 'Đồng phạm (Điều 17) & Hình phạt (Điều 34–45 BLHS)',
              cards: [
                { badge: '4 vai trò', title: 'Đồng phạm (≥ 2 người cố ý)', summary: 'Người thực hành (trực tiếp làm), Người tổ chức (chủ mưu, chỉ huy), Người xúi giục (kích động, dụ dỗ), Người giúp sức (tạo điều kiện).', accent: 'rose' },
                { badge: '7 hình phạt chính', title: 'Hình phạt với Cá nhân', summary: 'Cảnh cáo; Phạt tiền; Cải tạo không giam giữ; Trục xuất; Tù có thời hạn (3 tháng–20 năm); Tù chung thân; Tử hình.', accent: 'amber' },
                { badge: 'Nhân đạo', title: 'Miễn giảm Tử hình & Chung thân', summary: 'Không áp dụng chung thân/tử hình với người dưới 18 tuổi; không tử hình/thi hành án với phụ nữ có thai, nuôi con dưới 36 tháng, người đủ 75 tuổi.', accent: 'emerald' },
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-law-6-1',
          question: 'Trường hợp nào sau đây KHÔNG bị xử lý trách nhiệm hình sự về tội định phạm?',
          options: [
            'Phạm tội chưa đạt đã hoàn thành',
            'Tự ý nửa chừng chấm dứt việc phạm tội (tuy không có gì ngăn cản)',
            'Phạm tội trong tình trạng say rượu',
            'Vượt quá giới hạn phòng vệ chính đáng',
          ],
          correctIndex: 1,
          explanation: 'Điều 16 BLHS 2015: Người tự ý nửa chừng chấm dứt việc phạm tội được miễn TNHS về tội định phạm (nếu hành vi thực tế đủ cấu thành tội khác thì chịu tội đó).',
        },
      ],
    },
    {
      id: 'law-c7',
      number: 'Chương 7',
      title: 'Luật Phòng, chống Tham nhũng',
      description:
        '3 đặc điểm nhận diện tham nhũng, 12 hành vi trong khu vực nhà nước, nguyên nhân, tác hại và trách nhiệm công dân.',
      lessons: [
        {
          id: 'law-7-1',
          title: 'Nhận diện Tham nhũng & Trách nhiệm Phòng, chống',
          duration: '12 phút',
          subtitle: 'Luật PCTN 2018 (hiệu lực 01/07/2019) và 6 trách nhiệm của công dân',
          blocks: [
            {
              type: 'lead',
              text: 'Tham nhũng là hành vi của người có chức vụ, quyền hạn đã lợi dụng chức vụ, quyền hạn đó vì vụ lợi (vật chất hoặc tinh thần). Luật PCTN 2018 mở rộng phạm vi sang cả khu vực ngoài nhà nước.',
              keyTakeaways: [
                '3 dấu hiệu bắt buộc: (1) Chủ thể có chức vụ, quyền hạn; (2) Lợi dụng chức vụ, quyền hạn làm trái pháp luật; (3) Động cơ vì vụ lợi.',
                'Khu vực nhà nước có 12 hành vi tham nhũng (Tham ô, Nhận hối lộ, Lạm quyền, Nhũng nhiễu, Giả mạo công tác, Bao che...).',
                'Khu vực ngoài nhà nước có 3 hành vi: Tham ô tài sản; Nhận hối lộ; Đưa/môi giới hối lộ để giải quyết công việc doanh nghiệp vì vụ lợi.',
              ],
            },
            {
              type: 'concepts',
              title: 'Trách nhiệm của Công dân & Cán bộ quản lý',
              cards: [
                { badge: 'Công dân', title: '6 Trách nhiệm cốt lõi', summary: 'Chấp hành pháp luật; Lên án đấu tranh; Phát hiện & tố cáo; Hợp tác với cơ quan thẩm quyền; Kiến nghị hoàn thiện cơ chế; Góp ý xây dựng luật.', accent: 'emerald' },
                { badge: 'Cán bộ', title: 'Quy tắc ứng xử & Báo cáo', summary: 'Thực hiện quy tắc ứng xử; báo cáo ngay khi phát hiện dấu hiệu tham nhũng; chấp hành chuyển đổi vị trí công tác.', accent: 'sky' },
                { badge: 'Lãnh đạo', title: 'Trách nhiệm người đứng đầu', summary: 'Tiếp nhận giải quyết phản ánh; luân chuyển & kê khai tài sản; chịu trách nhiệm kỷ luật hoặc hình sự nếu để xảy ra tham nhũng tại đơn vị.', accent: 'amber' },
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-law-7-1',
          question: 'Yếu tố nào KHÔNG phải là một trong 3 đặc điểm cơ bản của hành vi tham nhũng?',
          options: [
            'Chủ thể là người có chức vụ, quyền hạn',
            'Lợi dụng chức vụ, quyền hạn được giao',
            'Động cơ là vì vụ lợi',
            'Bắt buộc phải gây thiệt hại từ 100 triệu đồng trở lên',
          ],
          correctIndex: 3,
          explanation: '3 đặc điểm cơ bản của tham nhũng là: người có chức vụ quyền hạn + lợi dụng chức vụ quyền hạn + động cơ vì vụ lợi (vật chất hoặc tinh thần).',
        },
      ],
    },
    {
      id: 'law-c8',
      number: 'Chương 8',
      title: 'Bảo vệ Quyền lợi Người tiêu dùng',
      description:
        '8 quyền & 2 nghĩa vụ của người tiêu dùng, hành vi bị cấm và trách nhiệm bảo hành, thu hồi hàng khuyết tật.',
      lessons: [
        {
          id: 'law-8-1',
          title: 'Quyền Người tiêu dùng & Trách nhiệm của Doanh nghiệp',
          duration: '12 phút',
          subtitle: 'Xử lý tình huống thực tế: Bảo hành 3 lần, tiếp thị quấy rối và thu hồi sản phẩm lỗi',
          blocks: [
            {
              type: 'lead',
              text: 'Pháp luật bảo vệ người tiêu dùng trao 8 quyền cơ bản (an toàn, thông tin chính xác, lựa chọn, góp ý, bồi thường, khiếu nại/khởi kiện...) đi kèm 2 nghĩa vụ (kiểm tra hàng & thông tin hàng không an toàn).',
              keyTakeaways: [
                'Cấm quảng cáo lừa dối, ép buộc giao dịch, giao dịch với người mất năng lực HVDS, hay đòi tiền hàng không có thỏa thuận trước.',
                'Giao dịch điện tử: bên bán phải tạo điều kiện cho NTD truy nhập, tải, lưu giữ và in hóa đơn, chứng từ.',
                'Thu hồi hàng khuyết tật: phải thông báo công khai ít nhất 05 số liên tiếp trên báo ngày hoặc 05 ngày liên tiếp trên đài phát thanh/truyền hình.',
              ],
            },
            {
              type: 'widget',
              widgetId: 'consumer-rights-sim',
              title: 'Tình huống Thực tế Quyền lợi Người tiêu dùng',
              subtitle: 'Chọn tình huống để xem ngay căn cứ pháp lý bảo vệ bạn.',
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'q-law-8-1',
          question: 'Khi phát hiện hàng hóa có khuyết tật, doanh nghiệp phải thông báo công khai thu hồi ít nhất bao nhiêu số/ngày liên tiếp?',
          options: ['03 số / 03 ngày', '05 số / 05 ngày', '07 số / 07 ngày', '10 số / 10 ngày'],
          correctIndex: 1,
          explanation: 'Mục 2.5 Chương 8: Thông báo công khai ít nhất 05 số liên tiếp trên báo ngày hoặc 05 ngày liên tiếp trên đài phát thanh, truyền hình địa phương.',
        },
      ],
    },
  ],
}
