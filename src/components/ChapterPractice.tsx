import { useState } from 'react'
import type { ExerciseItem, QuizQuestion, SubjectId } from '../types/course'
import { MathText } from './MathText'
import { soundFX } from '../lib/sound'
import { CheckCircle2, XCircle, Eye, EyeOff, Trophy } from 'lucide-react'

export function ChapterPractice({
  quiz,
  exercises,
  subjectId,
  quizAnswers,
  onAnswerQuiz,
}: {
  quiz: QuizQuestion[]
  exercises?: ExerciseItem[]
  subjectId: SubjectId
  quizAnswers: Record<string, number>
  onAnswerQuiz: (questionId: string, selectedIndex: number, isCorrect: boolean) => void
}) {
  const [revealedEx, setRevealedEx] = useState<Record<string, boolean>>({})
  const badgeCls = {
    'prob-stats': 'bg-indigo-100 text-indigo-800',
    law: 'bg-teal-100 text-teal-800',
    english: 'bg-violet-100 text-violet-800',
  }[subjectId]

  const correctCount = quiz.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  )

  return (
    <div className="mt-10 pt-8 border-t border-slate-200 space-y-8">
      {/* Mini Quiz */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Kiểm tra nhanh cuối chương</h3>
            <p className="text-xs text-slate-500">Chọn một đáp án để xem giải thích ngay</p>
          </div>
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold tabular-nums ${badgeCls}`}
          >
            <Trophy className="w-3.5 h-3.5" />
            {correctCount}/{quiz.length} câu đúng
          </div>
        </div>

        <div className="space-y-4">
          {quiz.map((q, qIdx) => {
            const chosen = quizAnswers[q.id]
            const hasAnswered = chosen !== undefined

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs"
              >
                <div className="text-sm font-semibold text-slate-900">
                  <span className="font-mono text-xs text-slate-400 mr-2">Câu {qIdx + 1}.</span>
                  <MathText text={q.question} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, idx) => {
                    const isSelected = chosen === idx
                    const isCorrect = idx === q.correctIndex

                    let cls = 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                    if (hasAnswered) {
                      if (isCorrect) {
                        cls = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                      } else if (isSelected) {
                        cls = 'bg-rose-50 border-rose-400 text-rose-950'
                      } else {
                        cls = 'bg-slate-50/50 border-slate-200/70 text-slate-400'
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          const ok = idx === q.correctIndex
                          if (ok) soundFX.correct()
                          else soundFX.wrong()
                          onAnswerQuiz(q.id, idx, ok)
                        }}
                        className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between gap-2 cursor-pointer active:scale-[0.99] ${cls}`}
                      >
                        <span>
                          <MathText text={opt} />
                        </span>
                        {hasAnswered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {hasAnswered && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    )
                  })}
                </div>

                {hasAnswered && (
                  <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3 leading-relaxed">
                    <strong className="text-slate-900">Giải thích: </strong>
                    <MathText text={q.explanation} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Worked exercises from PDF (XSTK) */}
      {exercises && exercises.length > 0 && (
        <section className="space-y-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Bài tập tự luyện (theo giáo trình)</h3>
            <p className="text-xs text-slate-500">Thử giải trên giấy trước, rồi bấm "Đáp số" để đối chiếu</p>
          </div>

          <div className="space-y-2.5">
            {exercises.map((ex) => {
              const shown = !!revealedEx[ex.code]
              return (
                <div
                  key={ex.code}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col gap-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      <span className={`inline-block px-2 py-0.5 rounded font-mono font-bold text-xs mr-2 ${badgeCls}`}>
                        Bài {ex.code}
                      </span>
                      <MathText text={ex.prompt} />
                    </div>
                    <button
                      onClick={() => {
                        soundFX.click()
                        setRevealedEx((prev) => ({ ...prev, [ex.code]: !prev[ex.code] }))
                      }}
                      className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold shrink-0 cursor-pointer transition"
                    >
                      {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {shown ? 'Ẩn' : 'Đáp số'}
                    </button>
                  </div>
                  {shown && (
                    <div className="text-xs font-mono bg-emerald-50 border border-emerald-200 text-emerald-900 px-3 py-2 rounded-lg">
                      Đáp số: {ex.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
