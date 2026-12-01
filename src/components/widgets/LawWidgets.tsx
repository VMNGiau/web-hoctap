import { useState } from 'react'
import { Building2, Scale, ShieldAlert, UserCheck, Briefcase, ShoppingBag } from 'lucide-react'
import { soundFX } from '../../lib/sound'

/* -------------------------------------------------------------------------- */
/* 1. Bộ máy Nhà nước CHXHCN Việt Nam (Chương 1)                              */
/* -------------------------------------------------------------------------- */
const ORGANS = [
  {
    id: 'quoc-hoi',
    name: 'Quốc hội & HĐND các cấp',
    badge: 'Cơ quan quyền lực nhà nước',
    summary:
      'Quốc hội là cơ quan đại biểu cao nhất của nhân dân, cơ quan quyền lực nhà nước cao nhất (nhiệm kỳ 5 năm, mỗi năm họp 2 kỳ).',
    powers: [
      'Quyền lập hiến và lập pháp (Điều 69 Hiến pháp 2013).',
      'Quyết định chính sách cơ bản đối nội, đối ngoại, kinh tế - xã hội, quốc phòng.',
      'Bầu, miễn nhiệm, bãi nhiệm Chủ tịch nước, Thủ tướng, Chánh án TANDTC, Viện trưởng VKSNDTC.',
      'Giám sát tối cao toàn bộ hoạt động của Nhà nước.',
    ],
  },
  {
    id: 'chu-tich-nuoc',
    name: 'Chủ tịch nước',
    badge: 'Người đứng đầu Nhà nước',
    summary:
      'Do Quốc hội bầu ra trong số đại biểu Quốc hội, thay mặt Nhà nước về đối nội và đối ngoại, báo cáo công tác trước Quốc hội.',
    powers: [
      'Công bố Hiến pháp, luật, pháp lệnh.',
      'Thống lĩnh lực lượng vũ trang nhân dân, giữ chức Chủ tịch Hội đồng Quốc phòng & An ninh.',
      'Đề nghị Quốc hội bầu, miễn nhiệm, bãi nhiệm Phó Chủ tịch nước, Thủ tướng, Chánh án TANDTC...',
    ],
  },
  {
    id: 'chinh-phu',
    name: 'Chính phủ & UBND các cấp',
    badge: 'Cơ quan quản lý (Chấp hành - Điều hành)',
    summary:
      'Chính phủ là cơ quan chấp hành của Quốc hội, cơ quan hành chính nhà nước cao nhất. Ở địa phương là UBND các cấp.',
    powers: [
      'Thống nhất quản lý việc thực hiện các nhiệm vụ chính trị, kinh tế, văn hóa, xã hội, quốc phòng.',
      'Gồm Thủ tướng, Phó Thủ tướng, Bộ trưởng, Thủ trưởng cơ quan ngang bộ.',
      'UBND các cấp thành lập các Sở, phòng, ban chuyên môn quản lý tại địa phương.',
    ],
  },
  {
    id: 'toa-an',
    name: 'Hệ thống Tòa án nhân dân',
    badge: 'Cơ quan xét xử',
    summary:
      'Trực thuộc cơ quan quyền lực nhà nước nhưng hoạt động xét xử độc lập và chỉ tuân theo pháp luật (Điều 4 Luật Tổ chức TAND).',
    powers: [
      'Tòa án nhân dân tối cao.',
      'Tòa án nhân dân cấp tỉnh (tỉnh, thành phố trực thuộc trung ương).',
      'Tòa án nhân dân khu vực; Tòa án chuyên biệt tại Trung tâm tài chính quốc tế; Tòa án quân sự.',
    ],
  },
  {
    id: 'vien-kiem-sat',
    name: 'Viện kiểm sát nhân dân',
    badge: 'Cơ quan kiểm sát',
    summary:
      'Thực hành quyền công tố và kiểm sát hoạt động tư pháp của nước CHXHCN Việt Nam.',
    powers: [
      'Hệ thống cơ quan kiểm sát nhân dân.',
      'Viện kiểm sát quân sự (tương ứng với hệ thống Tòa án).',
    ],
  },
]

export function StateApparatusWidget() {
  const [selected, setSelected] = useState(ORGANS[0].id)
  const organ = ORGANS.find((o) => o.id === selected)!

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {ORGANS.map((o) => (
          <button
            key={o.id}
            onClick={() => {
              soundFX.click()
              setSelected(o.id)
            }}
            className={`text-left p-3 rounded-xl border transition cursor-pointer ${
              selected === o.id
                ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                : 'bg-white text-slate-800 border-slate-200 hover:border-teal-400'
            }`}
          >
            <div className={`text-[10px] font-semibold uppercase tracking-wider ${selected === o.id ? 'text-teal-100' : 'text-teal-700'}`}>
              {o.badge}
            </div>
            <div className="text-xs font-bold mt-0.5 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 shrink-0" />
              {o.name}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-teal-50/60 border border-teal-200/80 rounded-xl p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-teal-950">{organ.name}</h4>
          <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[11px] font-semibold">
            {organ.badge}
          </span>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">{organ.summary}</p>
        <ul className="space-y-1.5 pt-1">
          {organ.powers.map((p, i) => (
            <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. Giải phẫu Quy phạm pháp luật (Chương 1)                                 */
/* -------------------------------------------------------------------------- */
const NORM_EXAMPLES = [
  {
    id: 'blhs-120',
    source: 'Điều 120 BLHS 2015 (sđ, bs 2017)',
    giaDinh: 'Người nào tổ chức, cưỡng ép, xúi giục người khác trốn đi nước ngoài hoặc trốn ở lại nước ngoài nhằm chống chính quyền nhân dân,',
    quyDinh: '(Ẩn trong giả định: hành vi bị cấm thực hiện)',
    cheTai: 'thì bị phạt tù từ 05 năm đến 15 năm.',
    note: 'Ví dụ kinh điển của quy phạm pháp luật hình sự: nêu rõ giả định (ai, hành vi gì) và chế tài (mức phạt tù).',
  },
  {
    id: 'hp-33',
    source: 'Điều 33 Hiến pháp 2013',
    giaDinh: 'Mọi người',
    quyDinh: 'có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm.',
    cheTai: '(Không có chế tài trực tiếp đi kèm)',
    note: 'Không phải lúc nào quy phạm pháp luật cũng có đủ cả 3 bộ phận; đây là quy phạm trao quyền.',
  },
  {
    id: 'qd-2798',
    source: 'QĐ 2798/QĐ-UBND (TP. Cần Thơ)',
    giaDinh: 'Đối với các chủ sử dụng đất bị thu hồi chấp hành tốt chủ trương, chính sách, kế hoạch bồi thường, di chuyển và giao mặt bằng đúng thời hạn',
    quyDinh: 'sẽ được hưởng chế độ ưu đãi trong chính sách tái định cư của dự án',
    cheTai: 'và được khen thưởng 5% trên tổng giá trị tài sản (tối đa 5.000.000 đồng/hộ). [Khuyến khích]',
    note: 'Một số quy phạm thay chế tài trừng phạt bằng hình thức khuyến khích, động viên.',
  },
]

export function LegalNormAnatomyWidget() {
  const [idx, setIdx] = useState(0)
  const item = NORM_EXAMPLES[idx]

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {NORM_EXAMPLES.map((ex, i) => (
          <button
            key={ex.id}
            onClick={() => setIdx(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition ${
              idx === i
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
            }`}
          >
            {ex.source}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="text-sm leading-relaxed">
          <span className="bg-sky-100 text-sky-900 px-1.5 py-0.5 rounded font-medium">{item.giaDinh}</span>{' '}
          <span className="bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded font-medium">{item.quyDinh}</span>{' '}
          <span className="bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-medium">{item.cheTai}</span>
        </div>

        <div className="grid sm:grid-cols-3 gap-2 text-[11px]">
          <div className="p-2 rounded-lg bg-sky-50 border border-sky-200 text-sky-900">
            <strong>1. Giả định:</strong> Ai? Khi nào? Hoàn cảnh nào?
          </div>
          <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
            <strong>2. Quy định:</strong> Được làm / Phải làm / Cấm làm gì?
          </div>
          <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
            <strong>3. Chế tài:</strong> Hậu quả pháp lý (hoặc khuyến khích).
          </div>
        </div>

        <p className="text-xs text-slate-600 italic">{item.note}</p>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. Kiểm tra Năng lực & Trách nhiệm theo độ tuổi (Dân sự, LĐ, HC, HS)       */
/* -------------------------------------------------------------------------- */
export function AgeCapacityCheckerWidget() {
  const [age, setAge] = useState(16)

  const civilStatus =
    age < 6
      ? 'Chưa có năng lực hành vi dân sự (giao dịch do người đại diện xác lập).'
      : age < 15
      ? 'Năng lực HVDS một phần: Giao dịch phải được người đại diện đồng ý (trừ nhu cầu sinh hoạt hàng ngày phù hợp lứa tuổi).'
      : age < 18
      ? 'Tự xác lập giao dịch dân sự, TRỪ bất động sản, động sản phải đăng ký và giao dịch luật định phải có đại diện đồng ý.'
      : 'Năng lực hành vi dân sự ĐẦY ĐỦ (trừ trường hợp Tòa án tuyên mất/hạn chế/khó khăn nhận thức).'

  const laborStatus =
    age < 13
      ? 'Chưa đủ tuổi lao động thông thường.'
      : age < 15
      ? 'Được làm công việc nhẹ theo danh mục của Bộ LĐTBXH, phải có sự đồng ý của cha mẹ/người đại diện.'
      : 'Đủ độ tuổi lao động tối thiểu (Điều 3 BLLĐ 2019), được giao kết hợp đồng lao động.'

  const adminStatus =
    age < 14
      ? 'Không bị xử phạt vi phạm hành chính.'
      : age < 16
      ? 'Bị xử phạt vi phạm hành chính đối với vi phạm DO CỐ Ý.'
      : 'Bị xử phạt vi phạm hành chính về MỌI vi phạm hành chính.'

  const criminalStatus =
    age < 14
      ? 'Chưa đến tuổi chịu trách nhiệm hình sự.'
      : age < 16
      ? 'Chịu TNHS về tội phạm RẤT NGHIÊM TRỌNG hoặc ĐẶC BIỆT NGHIÊM TRỌNG quy định tại các điều luật định (Điều 12 BLHS).'
      : 'Chịu trách nhiệm hình sự về MỌI tội phạm (lưu ý: không áp dụng tù chung thân, tử hình với người dưới 18 tuổi).'

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
        <div className="flex items-center gap-2.5">
          <UserCheck className="w-5 h-5 text-teal-700" />
          <div>
            <div className="text-xs text-slate-500 font-medium">Kéo thanh trượt chọn độ tuổi công dân</div>
            <div className="text-lg font-extrabold text-teal-800 font-mono">{age} tuổi</div>
          </div>
        </div>
        <input
          type="range"
          min={3}
          max={22}
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          className="w-full sm:w-64 accent-teal-700"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700">Pháp luật Dân sự</div>
          <p className="text-xs text-slate-700 leading-relaxed">{civilStatus}</p>
        </div>
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Pháp luật Lao động</div>
          <p className="text-xs text-slate-700 leading-relaxed">{laborStatus}</p>
        </div>
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700">Pháp luật Hành chính</div>
          <p className="text-xs text-slate-700 leading-relaxed">{adminStatus}</p>
        </div>
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700">Pháp luật Hình sự</div>
          <p className="text-xs text-slate-700 leading-relaxed">{criminalStatus}</p>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 4. Công cụ Hợp đồng lao động & Tính lương làm thêm giờ (Chương 4)          */
/* -------------------------------------------------------------------------- */
export function LaborOvertimeCalcWidget() {
  const [contractType, setContractType] = useState<'indefinite' | '12-36' | 'under-12' | 'breach'>('indefinite')
  const [dayType, setDayType] = useState<'weekday' | 'weekend' | 'holiday'>('weekday')
  const [isNight, setIsNight] = useState(false)
  const [hourlyWage, setHourlyWage] = useState(40000)
  const [hours, setHours] = useState(3)

  const noticeText: Record<typeof contractType, string> = {
    indefinite: 'Báo trước ít nhất 45 ngày (Điều 35 BLLĐ 2019).',
    '12-36': 'Báo trước ít nhất 30 ngày (Điều 35 BLLĐ 2019).',
    'under-12': 'Báo trước ít nhất 03 ngày làm việc (Điều 35 BLLĐ 2019).',
    breach:
      'KHÔNG cần báo trước nếu: không bố trí đúng việc/trả đủ lương, bị ngược đãi/quấy rối tình dục, lao động nữ mang thai phải nghỉ, đủ tuổi nghỉ hưu...',
  }

  const baseMult = dayType === 'weekday' ? 1.5 : dayType === 'weekend' ? 2.0 : 3.0
  const nightBonus = isNight ? 0.3 + 0.2 : 0 // 30% làm đêm + 20% làm thêm ban đêm
  const totalMult = baseMult + nightBonus
  const totalPay = Math.round(hourlyWage * hours * totalMult)

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {/* Notice period */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-800 uppercase tracking-wider">
          <Briefcase className="w-4 h-4" /> Thời hạn báo trước khi NLĐ đơn phương nghỉ
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'indefinite' as const, label: 'Không xác định TH' },
            { id: '12-36' as const, label: '12–36 tháng' },
            { id: 'under-12' as const, label: 'Dưới 12 tháng' },
            { id: 'breach' as const, label: 'NSDLĐ vi phạm' },
          ].map((c) => (
            <button
              key={c.id}
              onClick={() => setContractType(c.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer border ${
                contractType === c.id
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="p-3 rounded-lg bg-white border border-teal-200 text-xs text-slate-800 font-medium leading-relaxed">
          {noticeText[contractType]}
        </div>
      </div>

      {/* Overtime calculator */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-wider">
            Tính nhanh tiền lương làm thêm giờ
          </span>
          <span className="text-xs font-mono font-bold text-teal-700">
            Hệ số: {Math.round(totalMult * 100)}%
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'weekday' as const, label: 'Ngày thường (150%)' },
            { id: 'weekend' as const, label: 'Nghỉ tuần (200%)' },
            { id: 'holiday' as const, label: 'Lễ, Tết (300%)' },
          ].map((d) => (
            <button
              key={d.id}
              onClick={() => setDayType(d.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer border ${
                dayType === d.id
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <label className="block">
            <span className="text-slate-600">Đơn giá giờ (đ):</span>
            <input
              type="number"
              min={10000}
              step={5000}
              value={hourlyWage}
              onChange={(e) => setHourlyWage(Math.max(0, Number(e.target.value)))}
              className="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono"
            />
          </label>
          <label className="block">
            <span className="text-slate-600">Số giờ làm thêm:</span>
            <input
              type="number"
              min={1}
              max={12}
              value={hours}
              onChange={(e) => setHours(Math.max(0, Number(e.target.value)))}
              className="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono"
            />
          </label>
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={isNight}
            onChange={(e) => setIsNight(e.target.checked)}
            className="accent-teal-700 rounded"
          />
          Làm thêm vào ban đêm (+30% làm đêm + 20% làm thêm đêm)
        </label>

        <div className="p-2.5 rounded-lg bg-teal-700 text-white text-xs flex items-center justify-between font-mono">
          <span>Tiền lương nhận được:</span>
          <strong className="text-sm">{totalPay.toLocaleString('vi-VN')} đ</strong>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 5. Cấu thành tội phạm & 4 loại Lỗi (Chương 6)                              */
/* -------------------------------------------------------------------------- */
const CRIME_ELEMENTS = [
  {
    id: 'khach-the',
    title: '1. Mặt khách thể',
    desc: 'Quan hệ xã hội được Luật hình sự bảo vệ nhưng bị tội phạm xâm hại, gây thiệt hại hoặc đe dọa gây thiệt hại (tính mạng, tài sản, an ninh quốc gia...).',
  },
  {
    id: 'khach-quan',
    title: '2. Mặt khách quan',
    desc: 'Biểu hiện bên ngoài của tội phạm: hành vi nguy hiểm cho xã hội, hậu quả tác hại, mối quan hệ nhân quả, thời gian, địa điểm, công cụ phương tiện. (Chỉ suy nghĩ mà không hành động thì không phải tội phạm).',
  },
  {
    id: 'chu-the',
    title: '3. Mặt chủ thể',
    desc: 'Con người cụ thể có đủ năng lực trách nhiệm hình sự và đạt độ tuổi luật định (hoặc pháp nhân thương mại). Lưu ý: Say rượu/chất kích thích vẫn phải chịu TNHS (Điều 13).',
  },
  {
    id: 'chu-quan',
    title: '4. Mặt chủ quan',
    desc: 'Thái độ tâm lý bên trong: Lỗi (cố ý trực tiếp, cố ý gián tiếp, vô ý vì quá tự tin, vô ý do cẩu thả), động cơ và mục đích phạm tội.',
  },
]

export function CriminalElementsWidget() {
  const [active, setActive] = useState(CRIME_ELEMENTS[0].id)
  const current = CRIME_ELEMENTS.find((c) => c.id === active)!

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {CRIME_ELEMENTS.map((el) => (
          <button
            key={el.id}
            onClick={() => setActive(el.id)}
            className={`p-2.5 rounded-xl border text-left text-xs font-bold cursor-pointer transition ${
              active === el.id
                ? 'bg-rose-700 text-white border-rose-700'
                : 'bg-white text-slate-800 border-slate-200 hover:border-rose-300'
            }`}
          >
            <Scale className="w-3.5 h-3.5 mb-1 opacity-80" />
            {el.title}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200 text-xs text-slate-800 leading-relaxed space-y-2">
        <div className="font-bold text-rose-900 flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4" /> {current.title}
        </div>
        <p>{current.desc}</p>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 6. Tình huống Quyền lợi Người tiêu dùng (Chương 8)                         */
/* -------------------------------------------------------------------------- */
const CONSUMER_CASES = [
  {
    id: 'warranty',
    title: 'Bảo hành 3 lần vẫn lỗi',
    situation: 'Bạn mua điện thoại mới, trong thời hạn bảo hành đã đi bảo hành 3 lần nhưng vẫn lỗi cũ không khắc phục được.',
    rule: 'Khoản 5 Mục 2.4: Đã thực hiện bảo hành từ 3 lần trở lên trong thời hạn bảo hành mà vẫn không khắc phục được lỗi ⇒ Người tiêu dùng có quyền yêu cầu ĐỔI hàng mới tương tự hoặc THU HỒI hàng hóa và TRẢ LẠI TIỀN.',
  },
  {
    id: 'spam',
    title: 'Quấy rối tiếp thị từ 2 lần',
    situation: 'Một đơn vị kinh doanh liên tục gọi điện/nhắn tin quảng cáo dù bạn đã từ chối.',
    rule: 'Mục 1.2.3 (Hành vi bị cấm): Cấm tổ chức, cá nhân kinh doanh quấy rối người tiêu dùng thông qua tiếp thị trái ý muốn từ 02 lần trở lên hoặc cản trở sinh hoạt bình thường.',
  },
  {
    id: 'defect',
    title: 'Hàng khuyết tật gây thiệt hại',
    situation: 'Sản phẩm có khuyết tật gây hỏng tài sản/sức khỏe người dùng dù bên bán khẳng định họ không biết có lỗi.',
    rule: 'Mục 2.6: Tổ chức, cá nhân kinh doanh có trách nhiệm BỒI THƯỜNG THIỆT HẠI kể cả khi không biết hoặc không có lỗi trong việc phát sinh khuyết tật.',
  },
]

export function ConsumerRightsSimWidget() {
  const [caseId, setCaseId] = useState(CONSUMER_CASES[0].id)
  const item = CONSUMER_CASES.find((c) => c.id === caseId)!

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {CONSUMER_CASES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCaseId(c.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition ${
              caseId === c.id
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
        <div className="flex items-start gap-2 text-xs text-slate-700">
          <ShoppingBag className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
          <div>
            <strong>Tình huống:</strong> {item.situation}
          </div>
        </div>
        <div className="p-3 rounded-lg bg-teal-50 border border-teal-200 text-xs text-teal-950 leading-relaxed">
          <strong>Căn cứ pháp lý:</strong> {item.rule}
        </div>
      </div>
    </div>
  )
}
