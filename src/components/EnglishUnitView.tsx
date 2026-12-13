import { useEffect, useState } from 'react'
import type { EnglishDrillItem, EnglishReviewData, EnglishUnitData } from '../types/course'
import { soundFX } from '../lib/sound'
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers,
  MessageSquare,
  RotateCcw,
  RotateCw,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react'

function speakEn(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'en-US'
    utter.rate = 0.94
    window.speechSynthesis.speak(utter)
  } catch {
    // ignore speech synthesis errors on unsupported environments
  }
}

function stopSpeak() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
  } catch {
    // ignore
  }
}

function DrillList({
  items,
  resetKey,
}: {
  items: EnglishDrillItem[]
  resetKey?: string | number
}) {
  const [selected, setSelected] = useState<Record<number, number>>({})

  useEffect(() => {
    setSelected({})
  }, [resetKey])

  const answeredCount = Object.keys(selected).length
  const correctCount = items.reduce(
    (acc, item, idx) => (selected[idx] === item.answer ? acc + 1 : acc),
    0
  )

  const choose = (qIdx: number, optIdx: number) => {
    if (selected[qIdx] !== undefined) return
    setSelected((prev) => ({ ...prev, [qIdx]: optIdx }))
    if (optIdx === items[qIdx].answer) soundFX.correct()
    else soundFX.wrong()
  }

  return (
    <div className="space-y-3">
      {answeredCount > 0 && (
        <div className="flex items-center justify-between gap-2 bg-violet-50 border border-violet-200 rounded-xl px-3.5 py-2.5 text-xs">
          <span className="font-semibold text-violet-900">
            Kết quả: <span className="font-mono font-bold">{correctCount}/{items.length}</span> câu đúng
          </span>
          <button
            type="button"
            onClick={() => {
              soundFX.click()
              setSelected({})
            }}
            className="inline-flex items-center gap-1 text-violet-700 hover:text-violet-900 font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Làm lại
          </button>
        </div>
      )}

      {items.map((item, qIdx) => {
        const picked = selected[qIdx]
        const isAnswered = picked !== undefined
        return (
          <div
            key={qIdx}
            className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 space-y-2.5"
          >
            <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
              <span className="inline-block mr-1.5 text-violet-700 font-mono">
                {qIdx + 1}.
              </span>
              {item.prompt}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.options.map((opt, optIdx) => {
                const isCorrect = optIdx === item.answer
                const isPicked = picked === optIdx
                let cls =
                  'border-slate-200 bg-slate-50/70 hover:bg-violet-50/60 hover:border-violet-300 text-slate-800'
                if (isAnswered) {
                  if (isCorrect) {
                    cls = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold'
                  } else if (isPicked) {
                    cls = 'border-rose-400 bg-rose-50 text-rose-900'
                  } else {
                    cls = 'border-slate-200 bg-white text-slate-400'
                  }
                }
                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => choose(qIdx, optIdx)}
                    className={`flex items-center justify-between gap-2 text-left text-xs sm:text-[13px] px-3 py-2 rounded-xl border transition cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {isAnswered && isPicked && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                  </button>
                )
              })}
            </div>
            {isAnswered && (
              <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/70 rounded-xl px-3 py-2 leading-relaxed">
                <strong className="text-slate-800">Giải thích: </strong>
                {item.explain}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

type UnitTab = 'vocab' | 'grammar' | 'reading' | 'drills'

export function EnglishUnitView({ data }: { data: EnglishUnitData }) {
  const [tab, setTab] = useState<UnitTab>('vocab')
  const [flashMode, setFlashMode] = useState(false)
  const [cardIdx, setCardIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [showSample, setShowSample] = useState(false)

  useEffect(() => {
    setTab('vocab')
    setFlashMode(false)
    setCardIdx(0)
    setFlipped(false)
    setShowSample(false)
    stopSpeak()
  }, [data.unitNumber])

  const allWords = data.vocabSections.flatMap((sec) => sec.items)
  const safeIdx = allWords.length > 0 ? cardIdx % allWords.length : 0
  const currentCard = allWords[safeIdx]

  const tabs: { id: UnitTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'vocab', label: 'Từ vựng', icon: BookOpen },
    { id: 'grammar', label: 'Ngữ pháp', icon: Sparkles },
    { id: 'reading', label: 'Đọc & Giao tiếp', icon: FileText },
    { id: 'drills', label: 'Luyện tập', icon: CheckCircle2 },
  ]

  return (
    <div className="space-y-5">
      {/* Unit Overview Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-violet-50 via-white to-indigo-50/70 border border-violet-200/80 p-4 sm:p-5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-violet-600 text-white text-xs font-bold">
              Unit {data.unitNumber}
            </span>
            <span className="text-xs font-medium text-slate-500">{data.pages}</span>
          </div>
          <span className="text-[11px] font-semibold text-violet-700 bg-violet-100/80 px-2.5 py-0.5 rounded-full">
            {allWords.length} từ vựng • {data.grammarSections.length} điểm ngữ pháp
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{data.warmUp}</p>
      </div>

      {/* Tab Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200/70">
        {tabs.map((t) => {
          const Icon = t.icon
          const active = tab === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                soundFX.click()
                setTab(t.id)
              }}
              className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-white text-violet-700 shadow-xs border border-violet-200/70'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{t.label}</span>
            </button>
          )
        })}
      </div>

      {/* TAB 1: VOCABULARY */}
      {tab === 'vocab' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500 font-medium">
              Chạm vào biểu tượng loa để nghe phát âm tiếng Anh
            </span>
            <button
              type="button"
              onClick={() => {
                soundFX.click()
                setFlashMode(!flashMode)
                setFlipped(false)
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 border border-violet-200 text-violet-700 text-xs font-bold hover:bg-violet-100 transition cursor-pointer shrink-0"
            >
              <Layers className="w-3.5 h-3.5" />
              {flashMode ? 'Xem danh sách' : 'Thẻ Flashcard'}
            </button>
          </div>

          {flashMode && currentCard ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-violet-700">
                  Thẻ {safeIdx + 1} / {allWords.length}
                </span>
                <button
                  type="button"
                  onClick={() => speakEn(currentCard.word)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 font-semibold hover:bg-violet-100 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Nghe
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundFX.click()
                  setFlipped(!flipped)
                }}
                className="w-full min-h-[150px] rounded-2xl border-2 border-dashed border-violet-200 bg-gradient-to-br from-violet-50/60 to-white p-6 flex flex-col items-center justify-center text-center gap-2 hover:border-violet-400 transition cursor-pointer"
              >
                {currentCard.emoji && <span className="text-3xl">{currentCard.emoji}</span>}
                {!flipped ? (
                  <>
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {currentCard.word}
                    </div>
                    {currentCard.pos && (
                      <span className="text-xs font-mono text-violet-600">{currentCard.pos}</span>
                    )}
                    <span className="text-[11px] text-slate-400 inline-flex items-center gap-1 mt-1">
                      <RotateCw className="w-3 h-3" /> Chạm để xem nghĩa
                    </span>
                  </>
                ) : (
                  <>
                    <div className="text-lg sm:text-xl font-bold text-violet-800">
                      {currentCard.meaning}
                    </div>
                    {currentCard.example && (
                      <p className="text-xs text-slate-600 italic mt-1">
                        “{currentCard.example}”
                      </p>
                    )}
                  </>
                )}
              </button>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.click()
                    setFlipped(false)
                    setCardIdx((safeIdx - 1 + allWords.length) % allWords.length)
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Trước
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.click()
                    setFlipped(false)
                    setCardIdx((safeIdx + 1) % allWords.length)
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700 cursor-pointer"
                >
                  Tiếp <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            data.vocabSections.map((sec, sIdx) => (
              <div key={sIdx} className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-violet-700">
                  {sec.title}
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {sec.items.map((item, wIdx) => (
                    <div
                      key={wIdx}
                      className="bg-white border border-slate-200 rounded-2xl p-3.5 flex items-start justify-between gap-3 hover:border-violet-300 transition"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {item.emoji && <span className="text-base">{item.emoji}</span>}
                          <span className="text-sm font-bold text-slate-900">{item.word}</span>
                          {item.pos && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                              {item.pos}
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-medium text-violet-800">{item.meaning}</div>
                        {item.example && (
                          <div className="text-[11px] text-slate-500 italic leading-snug">
                            {item.example}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(item.word)}
                        title={`Nghe phát âm ${item.word}`}
                        className="p-2 rounded-xl bg-violet-50 text-violet-700 hover:bg-violet-100 shrink-0 cursor-pointer transition"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: GRAMMAR */}
      {tab === 'grammar' && (
        <div className="space-y-4">
          {data.grammarSections.map((g, gIdx) => (
            <div
              key={gIdx}
              className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs"
            >
              <h4 className="text-sm sm:text-base font-bold text-slate-900">{g.title}</h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{g.summary}</p>

              {g.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                    <thead className="bg-violet-50 text-violet-950">
                      <tr>
                        {g.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-3 py-2 font-bold border-b border-violet-200/80">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {g.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/80">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3 py-2 text-slate-700 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {g.notes && g.notes.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {g.notes.map((n, nIdx) => (
                    <li
                      key={nIdx}
                      className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-1.5 shrink-0" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: READING & SPEAKING */}
      {tab === 'reading' && (
        <div className="space-y-5">
          {/* Reading Passage */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm sm:text-base font-bold text-slate-900">
                {data.reading.title}
              </h4>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakEn(data.reading.paragraphs.join(' '))}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-violet-50 text-violet-700 text-xs font-bold hover:bg-violet-100 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Nghe bài đọc
                </button>
                <button
                  type="button"
                  onClick={stopSpeak}
                  title="Dừng đọc"
                  className="p-1.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50/80 border border-slate-200/70 rounded-xl p-3.5 sm:p-4">
              {data.reading.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>

            <div className="pt-1">
              <div className="text-xs font-bold uppercase tracking-wider text-violet-700 mb-2">
                Câu hỏi đọc hiểu
              </div>
              <DrillList items={data.reading.questions} resetKey={`read-${data.unitNumber}`} />
            </div>
          </div>

          {/* Speaking & Writing */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <MessageSquare className="w-4 h-4 text-violet-600" />
              <span>{data.speakingAndWriting.speakingTitle}</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-2">
              {data.speakingAndWriting.phrases.map((ph, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200/70"
                >
                  <div className="space-y-0.5">
                    <div className="text-xs sm:text-[13px] font-semibold text-slate-900">
                      {ph.en}
                    </div>
                    <div className="text-[11px] text-slate-500">{ph.vi}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEn(ph.en)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-violet-700 hover:bg-violet-50 shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800">
                  Writing: {data.speakingAndWriting.writingPrompt}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.click()
                    setShowSample(!showSample)
                  }}
                  className="text-xs font-semibold text-violet-700 hover:underline shrink-0 cursor-pointer"
                >
                  {showSample ? 'Ẩn bài mẫu' : 'Xem bài mẫu'}
                </button>
              </div>
              {showSample && (
                <p className="text-xs text-slate-700 bg-violet-50/70 border border-violet-200/80 rounded-xl p-3 leading-relaxed">
                  {data.speakingAndWriting.sample}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: UNIT DRILLS */}
      {tab === 'drills' && (
        <div className="space-y-3">
          <div className="text-xs text-slate-500 font-medium">
            Bài tập thực hành bám sát giáo trình Unit {data.unitNumber}
          </div>
          <DrillList items={data.drills} resetKey={`drill-${data.unitNumber}`} />
        </div>
      )}
    </div>
  )
}

export function EnglishReviewView({ data }: { data: EnglishReviewData }) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-gradient-to-br from-amber-50 via-white to-violet-50 border border-amber-200/80 p-4 sm:p-5 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-lg bg-amber-600 text-white text-xs font-bold">
            Review & Expansion
          </span>
          <span className="text-xs font-medium text-slate-500">{data.pages}</span>
        </div>
        <h3 className="text-sm sm:text-base font-bold text-slate-900">{data.title}</h3>
        <p className="text-xs sm:text-sm text-slate-600">{data.covers}</p>
      </div>

      {data.drills.map((sec, idx) => (
        <section key={idx} className="space-y-2.5">
          <div>
            <h4 className="text-sm font-bold text-slate-900">{sec.section}</h4>
            <p className="text-xs text-slate-500">{sec.instruction}</p>
          </div>
          <DrillList items={sec.items} resetKey={`${data.title}-${idx}`} />
        </section>
      ))}
    </div>
  )
}
