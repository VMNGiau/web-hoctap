import { useMemo, useState } from 'react'
import { soundFX } from '../../lib/sound'
import { Volume2, RotateCw, ChevronLeft, ChevronRight, Sparkles, CheckCircle2, RotateCcw } from 'lucide-react'

/* -------------------------------------------------------------------------- */
/* 1. Vocab Flashcards (12 Units + Speech Synthesis)                          */
/* -------------------------------------------------------------------------- */
const UNIT_VOCAB: { unit: number; title: string; words: [string, string, string][] }[] = [
  {
    unit: 1,
    title: 'U1: Family & Jobs',
    words: [
      ['teacher', 'giáo viên', '👩‍🏫'],
      ['doctor', 'bác sĩ', '👨‍⚕️'],
      ['taxi driver', 'tài xế taxi', '🚕'],
      ['shop assistant', 'nhân viên bán hàng', '🧑‍💼'],
      ['parents', 'bố mẹ', '👪'],
      ['cousin', 'anh chị em họ', '🧒'],
      ['husband', 'chồng', '🤵'],
      ['wife', 'vợ', '👰'],
    ],
  },
  {
    unit: 2,
    title: 'U2: Leisure Time',
    words: [
      ['go jogging', 'chạy bộ', '🏃'],
      ['do karate', 'tập karate', '🥋'],
      ['do yoga', 'tập yoga', '🧘'],
      ['play volleyball', 'chơi bóng chuyền', '🏐'],
      ['surfing the internet', 'lướt mạng', '🌐'],
      ['taking photos', 'chụp ảnh', '📸'],
      ['always / never', 'luôn luôn / không bao giờ', '⏰'],
    ],
  },
  {
    unit: 3,
    title: 'U3: Places',
    words: [
      ['library', 'thư viện', '📚'],
      ['post office', 'bưu điện', '📮'],
      ['train station', 'ga tàu', '🚉'],
      ['supermarket', 'siêu thị', '🛒'],
      ['pillow', 'gối', '🛋️'],
      ['opposite', 'đối diện', '↔️'],
      ['expensive / cheap', 'đắt / rẻ', '💸'],
    ],
  },
  {
    unit: 4,
    title: 'U4: Food & Drink',
    words: [
      ['beefsteak', 'bít tết bò', '🥩'],
      ['prawn', 'tôm', '🦐'],
      ['salmon', 'cá hồi', '🍣'],
      ['mushroom', 'nấm', '🍄'],
      ['cheese', 'phô mai', '🧀'],
      ['smoothie', 'sinh tố', '🥤'],
      ['mineral water', 'nước khoáng', '💧'],
    ],
  },
  {
    unit: 5,
    title: 'U5: Special Occasions',
    words: [
      ['straight black hair', 'tóc đen thẳng', '💇'],
      ['mustache', 'ria mép', '🥸'],
      ['beard', 'râu', '🧔'],
      ['bald', 'hói', '🧑‍🦲'],
      ['jacket', 'áo khoác', '🧥'],
      ['scarf', 'khăn quàng', '🧣'],
      ['gloves', 'găng tay', '🧤'],
    ],
  },
  {
    unit: 6,
    title: 'U6: Vacation',
    words: [
      ['go sightseeing', 'đi ngắm cảnh', '🗺️'],
      ['sunbathe on the beach', 'tắm nắng ở biển', '🏖️'],
      ['go on a guided tour', 'đi tour có hướng dẫn', '🧭'],
      ['passport', 'hộ chiếu', '🛂'],
      ['luggage', 'hành lý', '🧳'],
      ['first aid kit', 'hộp sơ cứu', '⛑️'],
      ['tent', 'lều', '⛺'],
    ],
  },
  {
    unit: 7,
    title: 'U7: Activities',
    words: [
      ['wash the dishes', 'rửa bát', '🍽️'],
      ['make the bed', 'dọn giường', '🛏️'],
      ['iron the clothes', 'ủi quần áo', '👔'],
      ['polite', 'lịch sự', '🙏'],
      ['patient', 'kiên nhẫn', '🧘'],
      ['generous', 'hào phóng', '🎁'],
      ['hard-working', 'chăm chỉ', '💼'],
    ],
  },
  {
    unit: 8,
    title: 'U8: Hobbies',
    words: [
      ['collect stamps', 'sưu tầm tem', '📮'],
      ['photography', 'nhiếp ảnh', '📷'],
      ['gardening', 'làm vườn', '🌱'],
      ['go to a concert', 'đi hòa nhạc', '🎵'],
      ['plant flowers', 'trồng hoa', '🌷'],
      ['badminton', 'cầu lông', '🏸'],
      ['surfing', 'lướt sóng', '🏄'],
    ],
  },
  {
    unit: 9,
    title: 'U9: Future Plans',
    words: [
      ['put up decorations', 'treo đồ trang trí', '🎊'],
      ['set off fireworks', 'đốt pháo hoa', '🎆'],
      ['exchange presents', 'trao quà', '🎁'],
      ['watch a parade', 'xem diễu hành', '🎺'],
      ['polluted', 'ô nhiễm', '🏭'],
      ['crowded', 'đông đúc', '🏙️'],
      ['exciting', 'thú vị', '🤩'],
    ],
  },
  {
    unit: 10,
    title: 'U10: Personality',
    words: [
      ['punctual', 'đúng giờ', '⏰'],
      ['outgoing', 'hướng ngoại', '😄'],
      ['reliable', 'đáng tin', '🤝'],
      ['optimistic', 'lạc quan', '🌈'],
      ['easygoing', 'dễ tính', '😌'],
      ['stingy', 'keo kiệt', '🤑'],
      ['bad-tempered', 'nóng tính', '😡'],
    ],
  },
  {
    unit: 11,
    title: 'U11: Technology',
    words: [
      ['digital camera', 'máy ảnh số', '📷'],
      ['wireless router', 'bộ phát wifi', '📡'],
      ['web browser', 'trình duyệt web', '🌐'],
      ['hard disk', 'ổ cứng', '💽'],
      ['firewall', 'tường lửa', '🧱'],
      ['application', 'ứng dụng', '📲'],
      ['spam', 'thư rác', '📧'],
    ],
  },
  {
    unit: 12,
    title: 'U12: Shopping',
    words: [
      ['a bunch of grapes', 'một chùm nho', '🍇'],
      ['a carton of milk', 'một hộp sữa giấy', '🥛'],
      ['a jar of sugar', 'một lọ đường', '🫙'],
      ['a slice of pizza', 'một lát pizza', '🍕'],
      ['broccoli', 'súp lơ', '🥦'],
      ['lobster', 'tôm hùm', '🦞'],
      ['oyster', 'hàu', '🦪'],
    ],
  },
]

function speakEnglish(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text.split('/')[0].trim())
    utter.lang = 'en-US'
    utter.rate = 0.92
    window.speechSynthesis.speak(utter)
  } catch {
    // ignore speech errors
  }
}

export function VocabFlashcardsWidget() {
  const [unitIdx, setUnitIdx] = useState(0)
  const [cardIdx, setCardIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const unit = UNIT_VOCAB[unitIdx]
  const [en, vi, emoji] = unit.words[cardIdx]

  const goCard = (delta: number) => {
    soundFX.click()
    setFlipped(false)
    setCardIdx((prev) => (prev + delta + unit.words.length) % unit.words.length)
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {UNIT_VOCAB.map((u, idx) => (
          <button
            key={u.unit}
            onClick={() => {
              soundFX.click()
              setUnitIdx(idx)
              setCardIdx(0)
              setFlipped(false)
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer border transition ${
              unitIdx === idx
                ? 'bg-violet-600 text-white border-violet-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-violet-300'
            }`}
          >
            {u.title}
          </button>
        ))}
      </div>

      <div
        onClick={() => {
          soundFX.click()
          setFlipped(!flipped)
        }}
        className={`rounded-2xl p-6 border-2 cursor-pointer transition-all select-none text-center min-h-[175px] flex flex-col items-center justify-center gap-2 ${
          flipped
            ? 'bg-violet-700 text-white border-violet-700 shadow-md'
            : 'bg-violet-50/60 text-slate-900 border-violet-200 hover:border-violet-400'
        }`}
      >
        <div className="text-4xl">{emoji}</div>
        <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
          {flipped ? vi : en}
        </div>
        <div className={`text-xs ${flipped ? 'text-violet-200' : 'text-slate-500'}`}>
          {flipped ? `Tiếng Anh: ${en}` : 'Chạm vào thẻ để lật xem nghĩa tiếng Việt'}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => {
            soundFX.click()
            speakEnglish(en)
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Volume2 className="w-4 h-4 text-violet-600" /> Nghe phát âm
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => goCard(-1)}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            aria-label="Thẻ trước"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-bold text-slate-600 tabular-nums">
            {cardIdx + 1}/{unit.words.length}
          </span>
          <button
            onClick={() => goCard(1)}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            aria-label="Thẻ sau"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              soundFX.click()
              setFlipped(!flipped)
            }}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-violet-100 text-violet-800 text-xs font-bold cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" /> Lật
          </button>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. English Tenses Timeline Explorer                                        */
/* -------------------------------------------------------------------------- */
const TENSES = [
  {
    id: 'present-simple',
    name: 'Hiện tại đơn',
    pos: 50,
    span: false,
    formula: 'S + V(s/es)  |  don’t / doesn’t + V',
    use: 'Thói quen lặp đi lặp lại, sự thật hiển nhiên.',
    signals: 'always, usually, often, sometimes, every day',
    example: 'She usually gets up early and goes to school by bike.',
  },
  {
    id: 'present-cont',
    name: 'Hiện tại tiếp diễn',
    pos: 50,
    span: true,
    formula: 'S + am / is / are + V-ing',
    use: 'Hành động đang xảy ra ngay tại lúc nói.',
    signals: 'now, at the moment, today, Look!, Listen!',
    example: 'Look! She is wearing a red dress and talking on the phone.',
  },
  {
    id: 'past-simple',
    name: 'Quá khứ đơn',
    pos: 22,
    span: false,
    formula: 'S + V2/V-ed  |  didn’t + V',
    use: 'Sự việc đã xảy ra và chấm dứt hẳn trong quá khứ.',
    signals: 'yesterday, last night/week, ... ago, in 2019',
    example: 'Last weekend Nam went to Hanoi and visited Hoan Kiem Lake.',
  },
  {
    id: 'past-cont',
    name: 'Quá khứ tiếp diễn',
    pos: 24,
    span: true,
    formula: 'S + was / were + V-ing',
    use: 'Hành động đang diễn ra tại 1 thời điểm quá khứ, hoặc bị hành động khác cắt ngang (When/While).',
    signals: 'when, while, at 8 p.m. yesterday',
    example: 'He was watching TV when she came.',
  },
  {
    id: 'present-perf',
    name: 'Hiện tại hoàn thành',
    pos: 38,
    span: true,
    formula: 'S + have / has + V3/V-ed',
    use: 'Bắt đầu trong quá khứ kéo dài đến hiện tại, hoặc trải nghiệm (không rõ thời điểm).',
    signals: 'for (+ khoảng), since (+ mốc), just, already, yet, ever, never',
    example: 'I have had my laptop for two years. / Have you ever been to Canada?',
  },
  {
    id: 'future',
    name: 'Tương lai (Will vs Going to)',
    pos: 80,
    span: false,
    formula: 'S + will + V  |  S + am/is/are + going to + V',
    use: 'Will: quyết định ngay lúc nói, lời hứa, "I think". Going to: kế hoạch định sẵn hoặc có dấu hiệu rõ.',
    signals: 'tomorrow, next week/year, look at the clouds',
    example: 'Look at the clouds! It is going to rain. / I will help you.',
  },
]

export function TenseTimelineWidget() {
  const [activeId, setActiveId] = useState(TENSES[0].id)
  const tense = TENSES.find((t) => t.id === activeId)!

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {TENSES.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              soundFX.click()
              setActiveId(t.id)
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition ${
              activeId === t.id
                ? 'bg-violet-600 text-white border-violet-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-violet-300'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      {/* SVG Timeline */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <svg viewBox="0 0 360 72" className="w-full h-18">
          <line x1="20" y1="36" x2="340" y2="36" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
          <circle cx="80" cy="36" r="4" fill="#94A3B8" />
          <circle cx="180" cy="36" r="5" fill="#475569" />
          <circle cx="288" cy="36" r="4" fill="#94A3B8" />

          <text x="64" y="60" className="fill-slate-500 text-[10px] font-semibold">Quá khứ</text>
          <text x="160" y="60" className="fill-slate-800 text-[10px] font-bold">Hiện tại</text>
          <text x="268" y="60" className="fill-slate-500 text-[10px] font-semibold">Tương lai</text>

          {tense.span ? (
            <rect
              x={tense.pos * 3.2 - 22}
              y="22"
              width={tense.id === 'present-perf' ? 68 : 44}
              height="28"
              rx="14"
              fill="#7C3AED"
              fillOpacity="0.22"
              stroke="#7C3AED"
              strokeWidth="2"
            />
          ) : (
            <circle cx={tense.pos * 3.6} cy="36" r="10" fill="#7C3AED" />
          )}
        </svg>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 text-xs sm:text-sm">
          <div className="font-mono font-bold text-violet-700 bg-violet-50 px-3 py-1.5 rounded-lg inline-block">
            {tense.formula}
          </div>
          <p className="text-slate-700">
            <strong>Cách dùng:</strong> {tense.use}
          </p>
          <p className="text-slate-600 text-xs">
            <strong>Dấu hiệu nhận biết:</strong> <span className="font-mono">{tense.signals}</span>
          </p>
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
            <span className="italic text-slate-800">“{tense.example}”</span>
            <button
              onClick={() => speakEnglish(tense.example)}
              className="p-1.5 rounded-lg hover:bg-violet-50 text-violet-600 shrink-0 cursor-pointer"
              title="Nghe câu ví dụ"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. Interactive Sentence Builder (Part IV Writing)                          */
/* -------------------------------------------------------------------------- */
const SENTENCE_PUZZLES = [
  { words: ['She', 'usually', 'gets', 'up', 'early', '.'], vi: 'Cô ấy thường thức dậy sớm.' },
  { words: ['He', 'was', 'watching', 'TV', 'when', 'I', 'came', '.'], vi: 'Anh ấy đang xem TV khi tôi đến.' },
  { words: ['Have', 'you', 'ever', 'been', 'to', 'Canada', '?'], vi: 'Bạn đã từng đến Canada bao giờ chưa?' },
  { words: ['There', 'are', 'two', 'coffee', 'shops', 'near', 'here', '.'], vi: 'Có hai quán cà phê ở gần đây.' },
  { words: ['You', 'should', 'eat', 'more', 'fresh', 'fruit', '.'], vi: 'Bạn nên ăn nhiều trái cây tươi hơn.' },
]

export function SentenceBuilderWidget() {
  const [pIdx, setPIdx] = useState(0)
  const puzzle = SENTENCE_PUZZLES[pIdx]
  const shuffled = useMemo(() => {
    const arr = puzzle.words.map((w, i) => ({ w, i }))
    return arr.sort((a, b) => a.w.localeCompare(b.w))
  }, [puzzle])

  const [picked, setPicked] = useState<number[]>([])
  const [checked, setChecked] = useState<boolean | null>(null)

  const handleReset = (nextIdx = pIdx) => {
    setPIdx(nextIdx)
    setPicked([])
    setChecked(null)
  }

  const pickWord = (origIdx: number) => {
    if (checked === true) return
    soundFX.click()
    setPicked((prev) => [...prev, origIdx])
    setChecked(null)
  }

  const removeWord = (pos: number) => {
    if (checked === true) return
    soundFX.click()
    setPicked((prev) => prev.filter((_, idx) => idx !== pos))
    setChecked(null)
  }

  const checkAnswer = () => {
    const built = picked.map((i) => puzzle.words[i]).join(' ')
    const target = puzzle.words.join(' ')
    const ok = built === target
    setChecked(ok)
    if (ok) soundFX.correct()
    else soundFX.wrong()
  }

  return (
    <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-violet-800">
          Câu {pIdx + 1}/{SENTENCE_PUZZLES.length} · Nghĩa: <span className="text-slate-800">{puzzle.vi}</span>
        </span>
        <button
          onClick={() => {
            soundFX.click()
            handleReset((pIdx + 1) % SENTENCE_PUZZLES.length)
          }}
          className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
        >
          Đổi câu khác →
        </button>
      </div>

      {/* Drop zone */}
      <div className="min-h-[54px] p-2.5 rounded-xl bg-white border-2 border-dashed border-slate-300 flex flex-wrap gap-1.5 items-center">
        {picked.length === 0 ? (
          <span className="text-xs text-slate-400 mx-auto">Chạm vào các từ bên dưới để xếp thành câu...</span>
        ) : (
          picked.map((origIdx, pos) => (
            <button
              key={`${origIdx}-${pos}`}
              onClick={() => removeWord(pos)}
              className="px-2.5 py-1.5 rounded-lg bg-violet-100 border border-violet-300 text-violet-950 text-xs sm:text-sm font-bold cursor-pointer hover:bg-violet-200"
            >
              {puzzle.words[origIdx]}
            </button>
          ))
        )}
      </div>

      {/* Bank */}
      <div className="flex flex-wrap gap-1.5">
        {shuffled.map(({ w, i }) => {
          const used = picked.includes(i)
          return (
            <button
              key={i}
              disabled={used}
              onClick={() => pickWord(i)}
              className={`px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold transition cursor-pointer ${
                used
                  ? 'opacity-30 bg-slate-100 border-slate-200 cursor-default'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-violet-400'
              }`}
            >
              {w}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex gap-2">
          <button
            disabled={picked.length !== puzzle.words.length}
            onClick={checkAnswer}
            className="px-3.5 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            Kiểm tra
          </button>
          <button
            onClick={() => handleReset(pIdx)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Xếp lại
          </button>
        </div>

        {checked !== null && (
          <span
            className={`inline-flex items-center gap-1 text-xs font-bold ${
              checked ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {checked ? 'Chính xác!' : `Thứ tự đúng: ${puzzle.words.join(' ')}`}
          </span>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 4. Interactive Reading Passage with Evidence Highlighter                   */
/* -------------------------------------------------------------------------- */
const READING_SAMPLES = [
  {
    title: 'Da Nang city (Unit 3)',
    passage:
      'There are a lot of interesting places like Dragon Bridge, My Khe Beach and Ngu Hanh Son. You can enjoy fresh seafood. People in Da Nang city are honest and friendly. They are willing to help other people.',
    question: 'Why do many tourists like people in Da Nang?',
    evidence: 'honest and friendly',
    answer: 'Because they are honest and friendly (and willing to help).',
  },
  {
    title: 'Tet in Vietnam (Unit 5)',
    passage:
      'Tet starts around the beginning of February. People clean houses and cook traditional foods like banh chung and mut. On Tet holiday, they go to pagodas and children receive lucky money from adults.',
    question: 'Who receives lucky money at Tet?',
    evidence: 'children receive lucky money from adults',
    answer: 'Children receive lucky money from adults.',
  },
  {
    title: 'The rise of digital media (Unit 11)',
    passage:
      'In the early 2000s, CDs and DVDs were convenient, but they have become obsolete in the world of digital media. Online shopping and holiday booking have shifted from desktops to mobile technology.',
    question: 'What does "obsolete" mean in the text?',
    evidence: 'become obsolete',
    answer: 'Outdated (lỗi thời, không còn phổ biến như trước).',
  },
]

export function ReadingHighlighterWidget() {
  const [idx, setIdx] = useState(0)
  const [showEvidence, setShowEvidence] = useState(true)
  const item = READING_SAMPLES[idx]

  const parts = item.passage.split(item.evidence)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {READING_SAMPLES.map((r, i) => (
          <button
            key={r.title}
            onClick={() => {
              soundFX.click()
              setIdx(i)
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
              idx === i
                ? 'bg-violet-600 text-white border-violet-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-violet-300'
            }`}
          >
            {r.title}
          </button>
        ))}
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-xs sm:text-sm">
        <p className="leading-relaxed text-slate-800 bg-white p-3.5 rounded-lg border border-slate-200">
          {showEvidence && parts.length === 2 ? (
            <>
              {parts[0]}
              <mark className="bg-amber-200 text-slate-900 font-bold px-1 rounded">{item.evidence}</mark>
              {parts[1]}
            </>
          ) : (
            item.passage
          )}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-semibold text-slate-900">
            <Sparkles className="w-3.5 h-3.5 inline mr-1 text-violet-600" />
            {item.question}
          </div>
          <button
            onClick={() => {
              soundFX.click()
              setShowEvidence(!showEvidence)
            }}
            className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold cursor-pointer"
          >
            {showEvidence ? 'Ẩn dẫn chứng' : 'Tô sáng dẫn chứng'}
          </button>
        </div>

        <div className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
          <strong>Đáp án:</strong> {item.answer}
        </div>
      </div>
    </div>
  )
}
