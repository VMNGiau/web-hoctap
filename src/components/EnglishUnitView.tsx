import { useEffect, useState } from 'react'
import type { EnglishDrillItem, EnglishReviewData, EnglishUnitData } from '../types/course'
import { soundFX } from '../lib/sound'
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  MessageSquare,
  RotateCcw,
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
    // ignore speech synthesis errors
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
        <div className="flex items-center justify-between gap-2 bg-violet-50 border border-violet-200 rounded-xl px-3.5 py-2 text-xs">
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

export function EnglishUnitView({ data }: { data: EnglishUnitData }) {
  const [hideMeaning, setHideMeaning] = useState(false)
  const [peeked, setPeeked] = useState<Record<string, boolean>>({})
  const [showSample, setShowSample] = useState(false)

  useEffect(() => {
    setHideMeaning(false)
    setPeeked({})
    setShowSample(false)
    stopSpeak()
  }, [data.unitNumber])

  const jumpTo = (id: string) => {
    soundFX.click()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="space-y-8">
      {/* Unit Intro + Quick Jump */}
      <div className="rounded-2xl bg-violet-50/70 border border-violet-200/80 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-lg bg-violet-600 text-white text-xs font-bold">
            Unit {data.unitNumber} · {data.pages}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: `u${data.unitNumber}-vocab`, label: '1. Từ vựng' },
              { id: `u${data.unitNumber}-grammar`, label: '2. Ngữ pháp' },
              { id: `u${data.unitNumber}-reading`, label: '3. Đọc & Nói' },
              { id: `u${data.unitNumber}-practice`, label: '4. Bài tập' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="px-2.5 py-1 rounded-lg bg-white border border-violet-200/80 text-[11px] font-semibold text-violet-800 hover:bg-violet-100/70 transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{data.warmUp}</p>
      </div>

      {/* 1. VOCABULARY */}
      <section id={`u${data.unitNumber}-vocab`} className="scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-violet-100 text-violet-700">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">1. Từ vựng trọng tâm</h3>
          </div>
          <button
            type="button"
            onClick={() => {
              soundFX.click()
              setHideMeaning(!hideMeaning)
              setPeeked({})
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
              hideMeaning
                ? 'bg-violet-600 text-white border-violet-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {hideMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hideMeaning ? 'Hiện tất cả nghĩa' : 'Che nghĩa để tự nhớ'}
          </button>
        </div>

        {data.vocabSections.map((sec, sIdx) => (
          <div key={sIdx} className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-violet-700">
              {sec.title}
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {sec.items.map((item, wIdx) => {
                const key = `${sIdx}-${wIdx}`
                const showMean = !hideMeaning || !!peeked[key]
                return (
                  <div
                    key={key}
                    onClick={() => {
                      if (hideMeaning) {
                        soundFX.click()
                        setPeeked((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                    }}
                    className={`bg-white border border-slate-200 rounded-2xl p-3.5 flex items-start justify-between gap-3 transition ${
                      hideMeaning ? 'cursor-pointer hover:border-violet-300' : ''
                    }`}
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
                      {showMean ? (
                        <div className="text-xs font-medium text-violet-800">{item.meaning}</div>
                      ) : (
                        <div className="text-[11px] text-slate-400 italic">
                          Chạm thẻ để xem nghĩa...
                        </div>
                      )}
                      {item.example && (
                        <div className="text-[11px] text-slate-500 italic leading-snug">
                          {item.example}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        speakEn(item.word)
                      }}
                      title={`Nghe phát âm ${item.word}`}
                      className="p-2 rounded-xl bg-violet-50 text-violet-700 hover:bg-violet-100 shrink-0 cursor-pointer transition"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      {/* 2. GRAMMAR */}
      <section id={`u${data.unitNumber}-grammar`} className="scroll-mt-20 space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900">2. Ngữ pháp cốt lõi</h3>
        </div>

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
                    <thead className="bg-slate-50 text-slate-900">
                      <tr>
                        {g.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-3 py-2 font-bold border-b border-slate-200">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {g.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/60">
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
      </section>

      {/* 3. READING & SPEAKING */}
      <section id={`u${data.unitNumber}-reading`} className="scroll-mt-20 space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
            <FileText className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900">3. Đọc hiểu & Giao tiếp</h3>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs">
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

          <DrillList items={data.reading.questions} resetKey={`read-${data.unitNumber}`} />
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3.5">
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
                Viết mẫu: {data.speakingAndWriting.writingPrompt}
              </span>
              <button
                type="button"
                onClick={() => {
                  soundFX.click()
                  setShowSample(!showSample)
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:underline shrink-0 cursor-pointer"
              >
                {showSample ? (
                  <>
                    Ẩn bài mẫu <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    Xem bài mẫu <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
            {showSample && (
              <p className="text-xs text-slate-700 bg-violet-50/70 border border-violet-200/80 rounded-xl p-3 leading-relaxed">
                {data.speakingAndWriting.sample}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 4. QUICK PRACTICE */}
      <section id={`u${data.unitNumber}-practice`} className="scroll-mt-20 space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900">
            4. Luyện tập nhanh Unit {data.unitNumber}
          </h3>
        </div>
        <DrillList items={data.drills} resetKey={`drill-${data.unitNumber}`} />
      </section>
    </div>
  )
}

export function EnglishReviewView({ data }: { data: EnglishReviewData }) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-4 sm:p-5 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-lg bg-amber-600 text-white text-xs font-bold">
            Review & Expansion · {data.pages}
          </span>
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
