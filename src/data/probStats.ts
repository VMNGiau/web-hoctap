import type { Subject } from '../types/course'

export const probStatsSubject: Subject = {
  id: 'prob-stats',
  name: 'Xác suất Thống kê',
  shortName: 'Xác suất Thống kê',
  code: 'XSTK',
  author: 'Giảng viên: Nguyễn Văn Hùng',
  description:
    'Từ đại cương xác suất, các quy luật phân phối rời rạc & liên tục đến ước lượng khoảng tin cậy và kiểm định giả thuyết thống kê.',
  chapters: [
    {
      id: 'xstk-c1',
      number: 'Chương 1',
      title: 'Đại cương về Xác suất',
      description:
        'Giải tích tổ hợp, phép thử & biến cố, xác suất cổ điển, thống kê và các công thức cộng, nhân, Bayes, Bernoulli.',
      lessons: [
        {
          id: 'xstk-1-1',
          title: '1.1. Tập hợp & Giải tích tổ hợp',
          duration: '12 phút',
          subtitle: 'Nền tảng đếm số trường hợp đồng khả năng trước khi tính xác suất',
          blocks: [
            {
              type: 'lead',
              text: 'Trước khi đo lường khả năng xảy ra của một sự kiện, ta cần biết chính xác có bao nhiêu kết cục có thể xảy ra. Giải tích tổ hợp cung cấp bộ công cụ đếm nhanh từ những tình huống thực tế như xếp lịch, chọn mẫu máu hay lập ban cán sự.',
              keyTakeaways: [
                'Quy tắc cộng dùng cho các phương án độc lập; quy tắc nhân dùng cho các giai đoạn nối tiếp.',
                'Phân biệt cốt lõi: Chỉnh hợp CÓ xét thứ tự, Tổ hợp KHÔNG xét thứ tự.',
                'Hoán vị là trường hợp đặc biệt của chỉnh hợp không lặp khi lấy toàn bộ n phần tử.',
              ],
            },
            {
              type: 'comparison',
              title: 'Phân biệt nhanh 4 công cụ đếm',
              leftTitle: 'Quy tắc Cộng vs Quy tắc Nhân',
              rightTitle: 'Chỉnh hợp vs Tổ hợp',
              rows: [
                {
                  aspect: 'Bản chất',
                  left: 'Cộng: chọn 1 trong k phương án độc lập ($n_1 + n_2 + ...$). Nhân: hoàn thành qua k giai đoạn liên tiếp ($n_1 \\cdot n_2 \\cdots$).',
                  right: 'Chỉnh hợp ($A_n^k$): bộ CÓ thứ tự. Tổ hợp ($C_n^k$): tập con KHÔNG thứ tự.',
                },
                {
                  aspect: 'Ví dụ y khoa / đời sống',
                  left: 'Đi từ A đến B bằng máy bay (10), tàu (20), ô tô (30) ⇒ $10+20+30=60$ cách. Đi A→B (2) rồi B→C (3) ⇒ $2\\times 3=6$ cách.',
                  right: 'Chọn 3 SV làm Lớp trưởng, Lớp phó, Thủ quỹ từ 50 SV ⇒ $A_{50}^3 = 117.600$. Chọn nhóm 3 SV vai trò như nhau ⇒ $C_{50}^3 = 19.600$.',
                },
              ],
            },
            {
              type: 'formulas',
              title: 'Hệ thống công thức Giải tích tổ hợp',
              items: [
                {
                  label: 'Chỉnh hợp lặp chập k của n',
                  latex: 'B_n^k = n^k',
                  intuition: 'Có thứ tự, phần tử được phép lặp lại (VD: xếp 3 bệnh nhân vào 5 phòng không hạn chế số người/phòng).',
                },
                {
                  label: 'Chỉnh hợp không lặp chập k của n',
                  latex: 'A_n^k = \\frac{n!}{(n-k)!} = n(n-1)\\cdots(n-k+1)',
                  intuition: 'Có thứ tự, các phần tử phân biệt (VD: xếp 3 bệnh nhân vào 5 giường, mỗi giường tối đa 1 người).',
                },
                {
                  label: 'Hoán vị n phần tử',
                  latex: 'P_n = n!',
                  intuition: 'Sắp xếp tất cả n phần tử theo một thứ tự (lưu ý: hoán vị vòng quanh trên bàn tròn là $(n-1)!$).',
                },
                {
                  label: 'Tổ hợp chập k của n',
                  latex: 'C_n^k = \\frac{A_n^k}{k!} = \\frac{n!}{k!(n-k)!}',
                  intuition: 'Chọn ra k phần tử không phân biệt vai trò/thứ tự (VD: chọn 3 mẫu máu từ 5 mẫu để xét nghiệm).',
                },
              ],
            },
            {
              type: 'examples',
              title: 'Ví dụ minh họa từ giáo trình',
              items: [
                {
                  title: 'Ví dụ 7 — Xét nghiệm mẫu máu',
                  problem: 'Có 5 mẫu máu cần xét nghiệm nhưng chỉ đủ hóa chất cho 3 mẫu. Hỏi có bao nhiêu cách thực hiện?',
                  steps: [
                    'Việc chọn 3 mẫu máu không phân biệt thứ tự trước sau.',
                    'Mỗi cách chọn là một tổ hợp chập 3 của 5 phần tử.',
                  ],
                  answer: '$C_5^3 = \\frac{5!}{3!2!} = 10$ cách.',
                },
              ],
            },
          ],
        },
        {
          id: 'xstk-1-2',
          title: '1.2 & 1.3. Phép thử, Biến cố & Định nghĩa Xác suất',
          duration: '15 phút',
          subtitle: 'Trực quan hóa quan hệ biến cố bằng sơ đồ Venn và thí nghiệm gieo đồng xu',
          blocks: [
            {
              type: 'lead',
              text: 'Phép thử là thí nghiệm quan sát hiện tượng ngẫu nhiên; tập tất cả kết quả đơn giản nhất gọi là không gian mẫu $\\Omega$, còn biến cố là một tập con của $\\Omega$.',
              keyTakeaways: [
                'Biến cố chắc chắn $\\Omega$ có $P(\\Omega)=1$; biến cố không thể $\\varnothing$ có $P(\\varnothing)=0$.',
                'Hai biến cố xung khắc không thể cùng xảy ra ($AB = \\varnothing$).',
                'Xác suất thống kê khắc phục hạn chế của xác suất cổ điển khi kết cục không đồng khả năng hoặc vô hạn.',
              ],
            },
            {
              type: 'widget',
              widgetId: 'venn-ops',
              title: 'Phòng thí nghiệm Sơ đồ Venn & Phép toán Biến cố',
              subtitle: 'Chọn từng phép toán để quan sát miền kết quả trên không gian mẫu Ω và ví dụ tung xúc xắc.',
            },
            {
              type: 'formulas',
              title: 'Hai định nghĩa xác suất cốt lõi',
              items: [
                {
                  label: 'Xác suất theo quan điểm cổ điển',
                  latex: 'P(A) = \\frac{m}{n}',
                  intuition: 'Điều kiện bắt buộc: n trường hợp phải HỮU HẠN và ĐỒNG KHẢ NĂNG (VD: lấy 2 bi từ 6 đỏ + 4 trắng ⇒ $P(2\\text{ đỏ}) = C_6^2 / C_{10}^2 = 1/3$).',
                },
                {
                  label: 'Xác suất theo quan điểm thống kê',
                  latex: 'P(A) = \\lim_{n \\to \\infty} f_n = \\lim_{n \\to \\infty} \\frac{m}{n}',
                  intuition: 'Khi lặp lại phép thử n đủ lớn, tần suất $f_n$ ổn định quanh hằng số $p$ (VD: kiểm tra 1000 sản phẩm thấy 50 phế phẩm ⇒ $p \\approx 5\\%$).',
                },
              ],
            },
            {
              type: 'widget',
              widgetId: 'lln-coin',
              title: 'Mô phỏng Thực nghiệm Buffon & Pearson',
              subtitle: 'Gieo đồng xu cân đối hàng nghìn lần để chứng kiến tần suất hội tụ về 0,5.',
            },
          ],
        },
        {
          id: 'xstk-1-3',
          title: '1.4. Công thức Cộng, Nhân, Bayes & Bernoulli',
          duration: '18 phút',
          subtitle: 'Bộ 5 công thức giải quyết 90% bài toán xác suất thực tế và y sinh',
          blocks: [
            {
              type: 'lead',
              text: 'Khi phép thử phức tạp gồm nhiều bước hoặc có điều kiện ràng buộc, ta phân rã biến cố bằng công thức cộng, công thức nhân, công thức xác suất đầy đủ, Bayes và dãy phép thử Bernoulli.',
              keyTakeaways: [
                'Luôn kiểm tra xem hai biến cố có xung khắc ($AB=\\varnothing$) hoặc độc lập ($P(AB)=P(A)P(B)$) hay không.',
                'Bài toán "có ít nhất 1" thường tính cực nhanh qua biến cố đối: $P(A) = 1 - P(\\overline{A})$.',
                'Công thức đầy đủ tính xác suất hệ quả $P(B)$; công thức Bayes đảo ngược để tìm xác suất nguyên nhân $P(A_k/B)$.',
              ],
            },
            {
              type: 'formulas',
              title: 'Bảng tổng hợp Công thức tính Xác suất',
              items: [
                {
                  label: 'Công thức cộng tổng quát',
                  latex: 'P(A+B) = P(A) + P(B) - P(AB)',
                  intuition: 'Nếu A và B xung khắc thì $P(AB)=0$, công thức rút gọn thành $P(A)+P(B)$. Hệ quả: $P(A)+P(\\overline{A})=1$.',
                },
                {
                  label: 'Xác suất có điều kiện & Công thức nhân',
                  latex: 'P(B/A) = \\frac{P(AB)}{P(A)} \\implies P(AB) = P(A)P(B/A)',
                  intuition: 'Nếu A, B độc lập thì $P(B/A)=P(B)$ nên $P(AB)=P(A)P(B)$.',
                },
                {
                  label: 'Công thức xác suất đầy đủ',
                  latex: 'P(B) = \\sum_{i=1}^n P(A_i)P(B/A_i)',
                  intuition: 'Với $\\{A_1,...,A_n\\}$ là họ đầy đủ và xung khắc từng đôi (chia không gian mẫu thành các mảnh rời nhau).',
                },
                {
                  label: 'Công thức Bayes (Xác suất hậu nghiệm)',
                  latex: 'P(A_k/B) = \\frac{P(A_k)P(B/A_k)}{\\sum_{i=1}^n P(A_i)P(B/A_i)}',
                  intuition: 'Biết kết quả B đã xảy ra (VD: xét nghiệm dương tính hoặc lấy phải lọ thuốc hỏng), tính ngược lại xác suất nguyên nhân $A_k$.',
                },
                {
                  label: 'Công thức Bernoulli',
                  latex: 'P_n(k) = C_n^k p^k q^{n-k}, \\quad (q = 1-p)',
                  intuition: 'Lặp lại n lần độc lập, mỗi lần chỉ có A (xác suất $p$) hoặc $\\overline{A}$ (xác suất $q$).',
                },
              ],
            },
            {
              type: 'examples',
              title: 'Ví dụ trọng tâm (Y khoa & Dược phẩm)',
              items: [
                {
                  title: 'Ví dụ 12 & 14 — Lọ thuốc hỏng (Đầy đủ & Bayes)',
                  problem:
                    'Có 2 hộp thuốc: tỷ lệ hỏng ở hộp 1 là 3%, hộp 2 là 5%. Chọn ngẫu nhiên 1 hộp rồi lấy 1 lọ. a) Tính XS gặp lọ hỏng. b) Nếu lấy phải lọ hỏng, tính XS lọ này thuộc hộp 1.',
                  steps: [
                    'Gọi $A_1, A_2$ là biến cố chọn hộp 1, hộp 2 ($P(A_1)=P(A_2)=1/2$). B là biến cố lấy được lọ hỏng.',
                    'Theo công thức XS đầy đủ: $P(B) = \\frac{1}{2}\\cdot 0{,}03 + \\frac{1}{2}\\cdot 0{,}05 = 0{,}04$.',
                    'Theo công thức Bayes: $P(A_1/B) = \\frac{\\frac{1}{2}\\cdot 0{,}03}{0{,}04} = \\frac{3}{8} = 0{,}375$.',
                  ],
                  answer: 'a) $P(B) = 0{,}04$ (4%); b) $P(A_1/B) = 3/8$ (hộp 2 có khả năng cao hơn là $5/8$).',
                },
              ],
            },
          ],
        },
      ],
      exercises: [
        { code: '1.1', prompt: 'Quên 2 số cuối SĐT, chỉ nhớ chúng khác nhau. Tìm XS quay ngẫu nhiên 1 lần đúng số.', answer: '1/90' },
        { code: '1.2', prompt: 'Người 1 trồng 9 cam, 7 quýt, 6 xoài; người 2 trồng 8 cam, 10 quýt, 5 xoài. Mỗi người chết 1 cây. Tính XS: 1) Cả 2 là xoài; 2) Cùng loại; 3) Khác loại.', answer: '1) 15/253; 2) 86/253; 3) 167/253' },
        { code: '1.5', prompt: 'Trong hộp có 10 chi tiết (2 hỏng). Lấy ngẫu nhiên 6 chi tiết. Tính XS có không quá 1 chi tiết hỏng.', answer: '2/3' },
        { code: '1.8', prompt: '3 ô tô độc lập có XS hỏng trong ngày là 0,1; 0,2; 0,15. Tính XS trong ngày có đúng 1 ô tô hỏng.', answer: '0,329' },
        { code: '1.9', prompt: 'Máy 1 cung cấp 60% chi tiết (90% đạt chuẩn); Máy 2 cung cấp 40% (85% đạt chuẩn). Lấy 1 sản phẩm thấy đạt chuẩn, tìm XS do máy 1 sản xuất.', answer: '0,614' },
        { code: '1.15', prompt: 'Máy có XS ra phế phẩm 0,01. a) Sản xuất 10 sp, tính XS có 2 phế phẩm; b) Cần sx ít nhất bao nhiêu sp để XS có ít nhất 1 chính phẩm > 0,99?', answer: 'a) 0,0042; b) ít nhất 2 sản phẩm' },
      ],
      quiz: [
        {
          id: 'q-xstk-1-1',
          question: 'Một lớp có 50 sinh viên. Chọn 3 sinh viên làm Lớp trưởng, Lớp phó, Thủ quỹ. Số cách chọn là:',
          options: ['$C_{50}^3 = 19.600$', '$A_{50}^3 = 117.600$', '$50^3 = 125.000$', '$3! = 6$'],
          correctIndex: 1,
          explanation: 'Vì 3 chức vụ có vai trò khác nhau (có thứ tự) và không lặp lại người nên dùng chỉnh hợp $A_{50}^3 = 117.600$.',
        },
        {
          id: 'q-xstk-1-2',
          question: 'Hai biến cố A và B được gọi là xung khắc khi nào?',
          options: ['$P(AB) = P(A)P(B)$', '$A + B = \\Omega$', '$AB = \\varnothing$', '$A \\subset B$'],
          correctIndex: 2,
          explanation: 'Xung khắc nghĩa là không thể cùng xảy ra trong một phép thử ($AB = \\varnothing$).',
        },
        {
          id: 'q-xstk-1-3',
          question: 'Khi nào áp dụng công thức Bayes?',
          options: [
            'Khi biết hệ quả B đã xảy ra và muốn tính xác suất nguyên nhân $A_k$',
            'Khi các phép thử hoàn toàn độc lập với nhau',
            'Khi tính xác suất hợp của hai biến cố bất kỳ',
            'Khi số lần thử tiến ra vô cực',
          ],
          correctIndex: 0,
          explanation: 'Công thức Bayes tính xác suất hậu nghiệm $P(A_k/B)$ khi đã quan sát thấy biến cố B.',
        },
      ],
    },
    {
      id: 'xstk-c2',
      number: 'Chương 2',
      title: 'Biến ngẫu nhiên & Quy luật Phân phối',
      description:
        'Biến ngẫu nhiên rời rạc/liên tục, kỳ vọng, phương sai, và 6 quy luật phân phối xác suất thông dụng.',
      lessons: [
        {
          id: 'xstk-2-1',
          title: '2.1 – 2.3. Biến ngẫu nhiên & Các số đặc trưng',
          duration: '15 phút',
          subtitle: 'Từ định tính sang định lượng: Kỳ vọng, Phương sai, Độ lệch chuẩn, Mode & Median',
          blocks: [
            {
              type: 'lead',
              text: 'Biến ngẫu nhiên (BNN) gán mỗi kết quả của phép thử thành một con số thực. Để mô tả trọn vẹn BNN, ta dùng Bảng phân phối (nếu rời rạc) hoặc Hàm mật độ $f(x)$ (nếu liên tục), cùng các số đặc trưng đo tâm và độ phân tán.',
              keyTakeaways: [
                'Với BNN liên tục, xác suất tại một điểm bất kỳ luôn bằng 0: $P(X=a)=0$.',
                'Hàm phân phối tích lũy trái $F(x) = P(X < x)$ luôn không giảm, nằm trong $[0, 1]$, và $F\'(x) = f(x)$.',
                'Kỳ vọng $E(X)$ là giá trị trung bình theo xác suất; Phương sai $\\text{Var}(X)$ đo độ phân tán/rủi ro quanh $E(X)$.',
              ],
            },
            {
              type: 'comparison',
              title: 'Biến ngẫu nhiên Rời rạc vs Liên tục',
              leftTitle: 'BNN Rời rạc',
              rightTitle: 'BNN Liên tục',
              rows: [
                {
                  aspect: 'Miền giá trị',
                  left: 'Hữu hạn hoặc đếm được các điểm cách quãng (VD: số chấm xúc xắc 1..6, số SV vắng mặt).',
                  right: 'Lấp đầy một hoặc nhiều khoảng trên $\\mathbb{R}$ (VD: nhiệt độ, tuổi thọ bóng đèn, trọng lượng).',
                },
                {
                  aspect: 'Công cụ mô tả',
                  left: 'Bảng PPXS 2 dòng $(x_i, p_i)$ với $\\sum p_i = 1$.',
                  right: 'Hàm mật độ $f(x) \\ge 0$ với $\\int_{-\\infty}^{+\\infty} f(x)dx = 1$.',
                },
                {
                  aspect: 'Tính xác suất',
                  left: '$P(a < X < b) = \\sum_{a < x_i < b} p_i$.',
                  right: '$P(a \\le X \\le b) = \\int_a^b f(x)dx = F(b) - F(a)$.',
                },
              ],
            },
            {
              type: 'formulas',
              title: 'Các số đặc trưng quan trọng',
              items: [
                {
                  label: 'Kỳ vọng E(X)',
                  latex: 'E(X) = \\sum x_i p_i \\quad \\text{hoặc} \\quad \\int_{-\\infty}^{+\\infty} x f(x)dx',
                  intuition: 'Giá trị trung bình kỳ vọng đạt được (VD: lợi nhuận trung bình của hợp đồng bảo hiểm).',
                },
                {
                  label: 'Phương sai Var(X) & Độ lệch chuẩn σ(X)',
                  latex: '\\text{Var}(X) = E(X^2) - [E(X)]^2, \\quad \\sigma(X) = \\sqrt{\\text{Var}(X)}',
                  intuition: 'Phương sai nhỏ ⇒ dữ liệu tập trung cao; $\\sigma(X)$ có cùng đơn vị đo với $X$ và $E(X)$.',
                },
                {
                  label: 'Mode & Trung vị (Median)',
                  latex: '\\text{Mod}(X) = \\arg\\max P \\text{ (hoặc } f\\text{)}, \\quad F(\\text{Med}(X)) = 0{,}5',
                  intuition: 'Mode là giá trị có khả năng xuất hiện cao nhất; Median chia đôi phân phối thành hai nửa xác suất 0,5.',
                },
              ],
            },
          ],
        },
        {
          id: 'xstk-2-2',
          title: '2.4. Các quy luật Phân phối Xác suất thông dụng',
          duration: '20 phút',
          subtitle: 'Nhị thức, Siêu bội, Poisson, Chuẩn, Khi bình phương & Student kèm đồ thị tương tác',
          blocks: [
            {
              type: 'lead',
              text: 'Thay vì tự lập bảng phân phối từ đầu, hầu hết bài toán thực tế đều tuân theo một trong các quy luật chuẩn hóa dưới đây. Hãy kéo thanh trượt ở đồ thị để cảm nhận hình dáng từng phân phối!',
              keyTakeaways: [
                'Nhị thức $B(n,p)$: lấy CÓ hoàn lại hoặc phép thử độc lập; Siêu bội $H(N, N_A, n)$: lấy KHÔNG hoàn lại.',
                'Poisson $P(\\lambda)$: số sự kiện hiếm xảy ra trong một khoảng thời gian/không gian ($n>50, p<0{,}1 \\Rightarrow \\lambda=np$).',
                'Phân phối Chuẩn $N(\\mu, \\sigma^2)$: hình chuông đối xứng, chuẩn hóa về $Z = \\frac{X-\\mu}{\\sigma} \\sim N(0,1)$ để tra bảng Laplace.',
              ],
            },
            {
              type: 'widget',
              widgetId: 'dist-explorer',
              title: 'Trình khám phá Phân phối Xác suất trực quan',
              subtitle: 'Thay đổi tham số n, p, λ, μ, σ và quan sát xác suất thay đổi trực tiếp.',
            },
            {
              type: 'formulas',
              title: 'Tóm tắt 6 Phân phối trong Chương 2',
              items: [
                {
                  label: 'Nhị thức X ~ B(n, p)',
                  latex: 'P(X=k) = C_n^k p^k q^{n-k}, \\quad E(X)=np, \\; \\text{Var}(X)=npq',
                  intuition: 'Số lần thành công trong n phép thử Bernoulli độc lập.',
                },
                {
                  label: 'Siêu bội X ~ H(N, N_A, n)',
                  latex: 'P(X=k) = \\frac{C_{N_A}^k C_{N-N_A}^{n-k}}{C_N^n}, \\quad E(X)=np',
                  intuition: 'Lấy không hoàn lại n phần tử từ tổng thể N. Khi $N > 20n$, xấp xỉ được bằng Nhị thức $B(n, N_A/N)$.',
                },
                {
                  label: 'Poisson X ~ P(λ)',
                  latex: 'P(X=k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}, \\quad E(X)=\\text{Var}(X)=\\lambda',
                  intuition: 'Số cuộc gọi đến tổng đài trong 1 phút, số lỗi trên 1m vải, hoặc xấp xỉ Nhị thức khi $n>50, p<0{,}1$.',
                },
                {
                  label: 'Chuẩn X ~ N(μ, σ²)',
                  latex: 'P(a \\le X \\le b) = \\varphi\\!\\left(\\frac{b-\\mu}{\\sigma}\\right) - \\varphi\\!\\left(\\frac{a-\\mu}{\\sigma}\\right)',
                  intuition: 'Với $\\varphi(x)$ là hàm Laplace (lẻ: $\\varphi(-x)=-\\varphi(x)$, với $x > 4{,}42$ lấy $\\varphi(x) \\approx 0{,}5$).',
                },
                {
                  label: 'Khi bình phương χ²(n) & Student t(n)',
                  latex: 'E(\\chi^2)=n, \\; \\text{Var}(\\chi^2)=2n \\quad | \\quad E(t)=0 \\; (n>1)',
                  intuition: 'Là hai phân phối nền tảng để xây dựng khoảng tin cậy và kiểm định khi cỡ mẫu nhỏ ở Chương 3.',
                },
              ],
            },
          ],
        },
      ],
      exercises: [
        { code: '2.1', prompt: 'Hộp có 10 sp (6 chính phẩm). Lấy ngẫu nhiên 2 sp, lập bảng PPXS của số chính phẩm.', answer: 'X={0,1,2} với P={2/15, 8/15, 5/15}' },
        { code: '2.4', prompt: 'Hàm PPXS $F(x) = ax^2$ trên $(0,1]$, 0 khi $x\\le 0$, 1 khi $x>1$. Tìm $a$, $f(x)$ và $P(0,25 < X < 0,75)$.', answer: 'a) a=1; b) f(x)=2x trên (0,1]; c) 0,5' },
        { code: '2.8', prompt: 'Tỷ lệ tai nạn xe máy 0,55%/năm, phí BH 30 ngàn, đền bù TB 3 triệu, chi phí khác 30% phí BH. Tìm lợi nhuận TB/hợp đồng.', answer: '4.500 đ' },
        { code: '2.11', prompt: 'Xe chở 1000 chai bia, XS vỡ mỗi chai 0,001. Tính XS có 2 chai vỡ; không ít hơn 2 chai; số chai vỡ TB.', answer: 'a) 0,2642; b) ~0,2642 (chú ý đáp số sách ghi 1 cho câu b); TB = 1 chai' },
        { code: '2.14', prompt: 'Chiều cao nam giới $X \\sim N(160, 6^2)$ cm. Lùn nếu < 155 cm. a) Tỉ lệ bị lùn; b) Chọn 4 người, XS ít nhất 1 người không lùn.', answer: 'a) 0,203; b) 0,998' },
      ],
      quiz: [
        {
          id: 'q-xstk-2-1',
          question: 'Với biến ngẫu nhiên liên tục X, giá trị của $P(X = 5)$ luôn bằng:',
          options: ['0,5', '0', 'f(5)', '1'],
          correctIndex: 1,
          explanation: 'Biến ngẫu nhiên liên tục có vô số giá trị không đếm được nên xác suất tại một điểm đơn lẻ luôn bằng 0.',
        },
        {
          id: 'q-xstk-2-2',
          question: 'Khi nào ta nên xấp xỉ phân phối Nhị thức $B(n, p)$ bằng phân phối Poisson $P(\\lambda = np)$?',
          options: ['Khi $n > 50$ và $p < 0{,}1$', 'Khi $np \\ge 5$ và $nq \\ge 5$', 'Khi $n < 30$', 'Khi $p = 0{,}5$'],
          correctIndex: 0,
          explanation: 'Phân phối Poisson là luật của biến cố hiếm, dùng khi n lớn ($n>50$) và p rất nhỏ ($p<0{,}1$).',
        },
      ],
    },
    {
      id: 'xstk-c3',
      number: 'Chương 3',
      title: 'Đại cương về Thống kê toán',
      description:
        'Lý thuyết mẫu, các đặc trưng mẫu, ước lượng khoảng tin cậy và kiểm định giả thuyết thống kê.',
      lessons: [
        {
          id: 'xstk-3-1',
          title: '3.1 – 3.4. Mẫu ngẫu nhiên & Ước lượng khoảng tin cậy',
          duration: '18 phút',
          subtitle: 'Từ mẫu điều tra suy ra khoảng giá trị thực của trung bình μ và tỷ lệ p',
          blocks: [
            {
              type: 'lead',
              text: 'Không thể khảo sát toàn bộ tổng thể, ta lấy mẫu kích thước $n$ để tính trung bình mẫu $\\bar{x}$, phương sai mẫu $s^2$, tỷ lệ mẫu $f$, rồi xây dựng khoảng tin cậy $(\\hat{\\theta} - \\varepsilon; \\hat{\\theta} + \\varepsilon)$ với độ tin cậy $1 - \\alpha$.',
              keyTakeaways: [
                'Ước lượng điểm ($\\bar{x}, s^2, f$) đơn giản nhưng không đánh giá được sai số; ước lượng khoảng khắc phục điều này.',
                'Khi chưa biết $\\sigma$ và $n < 30$: bắt buộc dùng phân phối Student $t_{\\alpha/2}(n-1)$ thay cho $z_{\\alpha/2}$.',
                'Muốn giảm sai số $\\varepsilon$ xuống còn $\\varepsilon_0$, ta tính cỡ mẫu tối thiểu $n_{\\min}$ (luôn làm tròn lên nếu lẻ).',
              ],
            },
            {
              type: 'formulas',
              title: 'Bảng tra nhanh Công thức Ước lượng khoảng đối xứng',
              items: [
                {
                  label: 'Ước lượng trung bình μ (biết σ, hoặc chưa biết σ với n ≥ 30)',
                  latex: '\\varepsilon = z_{\\alpha/2} \\frac{\\sigma \\text{ (hay } s\\text{)}}{\\sqrt{n}}, \\quad \\varphi(z_{\\alpha/2}) = \\frac{1-\\alpha}{2}',
                  intuition: 'Khoảng tin cậy là $(\\bar{x} - \\varepsilon; \\bar{x} + \\varepsilon)$.',
                },
                {
                  label: 'Ước lượng trung bình μ (chưa biết σ, mẫu nhỏ n < 30)',
                  latex: '\\varepsilon = t_{\\alpha/2}(n-1) \\frac{s}{\\sqrt{n}}',
                  intuition: 'Tra bảng Student ở dòng bậc tự do $n-1$ và cột $\\alpha/2$.',
                },
                {
                  label: 'Ước lượng tỷ lệ tổng thể p',
                  latex: '\\varepsilon = z_{\\alpha/2} \\sqrt{\\frac{f(1-f)}{n}}, \\quad p \\in (f - \\varepsilon; f + \\varepsilon)',
                  intuition: 'Áp dụng khi $np \\ge 5$ và $n(1-p) \\ge 5$.',
                },
                {
                  label: 'Cỡ mẫu tối thiểu n_min',
                  latex: 'n \\ge \\left(z_{\\alpha/2} \\frac{s}{\\varepsilon_0}\\right)^2 \\quad \\text{hoặc} \\quad n \\ge f(1-f)\\left(\\frac{z_{\\alpha/2}}{\\varepsilon_0}\\right)^2',
                  intuition: 'Nếu kết quả là số thập phân thì lấy phần nguyên cộng 1 (làm tròn lên).',
                },
              ],
            },
          ],
        },
        {
          id: 'xstk-3-2',
          title: '3.5. Kiểm định Giả thuyết Thống kê',
          duration: '16 phút',
          subtitle: 'Nguyên lý xác suất nhỏ, sai lầm loại 1 & 2, và miền bác bỏ hai phía',
          blocks: [
            {
              type: 'lead',
              text: 'Kiểm định giả thuyết dựa trên "Nguyên lý xác suất nhỏ": nếu giả thuyết $H_0$ đúng thì biến cố rơi vào miền bác bỏ $W_\\alpha$ chỉ có xác suất $\\alpha$ rất nhỏ (biến cố hiếm). Nếu mẫu thực nghiệm lại rơi vào $W_\\alpha$, ta bác bỏ $H_0$.',
              keyTakeaways: [
                'Sai lầm loại 1 ($\\alpha$): Bác bỏ $H_0$ trong khi $H_0$ đúng. Sai lầm loại 2 ($\\beta$): Chấp nhận $H_0$ trong khi $H_0$ sai.',
                'Không thể giảm đồng thời cả $\\alpha$ và $\\beta$, nên người ta ấn định trước mức ý nghĩa $\\alpha$ (thường 1% hoặc 5%).',
                'Quy tắc vàng: Nếu $|g| \\ge z_{\\alpha/2}$ (hoặc $t_{\\alpha/2}(n-1)$) ⇒ Bác bỏ $H_0$; ngược lại ⇒ Chấp nhận $H_0$.',
              ],
            },
            {
              type: 'widget',
              widgetId: 'hypothesis-test',
              title: 'Mô phỏng Miền bác bỏ Kiểm định Hai phía',
              subtitle: 'Điều chỉnh mức ý nghĩa α và giá trị kiểm định g để thấy khi nào H₀ bị bác bỏ.',
            },
            {
              type: 'formulas',
              title: '3 Tiêu chuẩn kiểm định hai phía (H₀: θ = θ₀, H₁: θ ≠ θ₀)',
              items: [
                {
                  label: 'Kiểm định trung bình (biết σ hoặc n ≥ 30)',
                  latex: 'g = \\frac{(\\bar{x} - \\mu_0)\\sqrt{n}}{\\sigma \\text{ (hay } s\\text{)}} \\quad \\text{so với } z_{\\alpha/2}',
                  intuition: 'Nếu bác bỏ $H_0$: thấy $\\bar{x} < \\mu_0 \\Rightarrow \\mu < \\mu_0$; thấy $\\bar{x} > \\mu_0 \\Rightarrow \\mu > \\mu_0$.',
                },
                {
                  label: 'Kiểm định trung bình (chưa biết σ, n < 30)',
                  latex: 'g = \\frac{(\\bar{x} - \\mu_0)\\sqrt{n}}{s} \\quad \\text{so với } t_{\\alpha/2}(n-1)',
                  intuition: 'Dùng bảng Student với $n-1$ bậc tự do.',
                },
                {
                  label: 'Kiểm định tỷ lệ tổng thể p',
                  latex: 'g = \\frac{(f - p_0)\\sqrt{n}}{\\sqrt{p_0(1-p_0)}} \\quad \\text{so với } z_{\\alpha/2}',
                  intuition: 'Chú ý mẫu số dùng $p_0(1-p_0)$ (giá trị giả thuyết $H_0$), khác với ước lượng dùng $f(1-f)$.',
                },
              ],
            },
          ],
        },
      ],
      exercises: [
        { code: '3.1', prompt: 'Mẫu phân bố ghép lớp 11-15 (8), 15-19 (9), 19-23 (20), 23-27 (16), 27-31 (16), 31-35 (13), 35-39 (18). Tính $\\bar{x}, s^2$ và tỷ lệ mẫu loại B ($X \\le 19$).', answer: 'x̄ = 26,36; s² = 55,9903; f = 0,17' },
        { code: '3.3', prompt: 'Lấy 300 bút thấy 30 hỏng. a) Tỉ lệ hỏng; b) Ước lượng KTC 95%; c) Muốn ĐTC 96%, sai số 3% cần kiểm tra thêm bao nhiêu bút?', answer: 'a) 10%; b) (0,0661; 0,1339); c) 125 bút' },
        { code: '3.7', prompt: 'Bóng đèn có $\\sigma = 95$ giờ, điều tra 50 bóng thấy $\\bar{x} = 350$ giờ. a) Ước lượng KTC 95%; b) Muốn $\\varepsilon = 25$ giờ, ĐTC 98% cần điều tra thêm bao nhiêu bóng?', answer: 'a) (323,6673; 376,3327); b) 29 bóng' },
        { code: '3.15', prompt: 'Tòa báo nói 25% HS THPT là độc giả thường xuyên. Khảo sát 200 em thấy 45 em. Nhận xét với mức ý nghĩa 5%.', answer: 'Không có cơ sở bác bỏ thông báo (chấp nhận H₀).' },
      ],
      quiz: [
        {
          id: 'q-xstk-3-1',
          question: 'Khi ước lượng khoảng tin cậy cho trung bình $\\mu$ với $\\sigma$ chưa biết và cỡ mẫu $n = 15 < 30$, ta sử dụng giá trị tới hạn nào?',
          options: ['$z_{\\alpha/2}$ từ bảng Laplace', '$t_{\\alpha/2}(14)$ từ bảng Student', '$\\chi^2_{\\alpha}(15)$', '$t_{\\alpha/2}(15)$'],
          correctIndex: 1,
          explanation: 'Với $n < 30$ và $\\sigma$ chưa biết, thống kê G tuân theo phân phối Student với $n-1 = 14$ bậc tự do.',
        },
        {
          id: 'q-xstk-3-2',
          question: 'Sai lầm loại 1 trong kiểm định giả thuyết là:',
          options: [
            'Chấp nhận $H_0$ khi $H_0$ sai',
            'Bác bỏ $H_0$ khi thực tế $H_0$ đúng',
            'Chọn cỡ mẫu quá nhỏ',
            'Tính nhầm giá trị trung bình mẫu',
          ],
          correctIndex: 1,
          explanation: 'Xác suất mắc sai lầm loại 1 chính là mức ý nghĩa $\\alpha = P(G \\in W_\\alpha | H_0)$.',
        },
      ],
    },
  ],
}
