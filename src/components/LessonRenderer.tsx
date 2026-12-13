import { useState } from 'react'
import type { LessonBlock, SubjectId } from '../types/course'
import { MathText } from './MathText'
import { WidgetRenderer } from './widgets/WidgetRenderer'
import { EnglishReviewView, EnglishUnitView } from './EnglishUnitView'
import {
  Lightbulb,
  AlertTriangle,
  Scale,
  Sparkles,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  FlaskConical,
} from 'lucide-react'

const ACCENT_MAP = {
  indigo: 'bg-indigo-50/70 border-indigo-200/90 text-indigo-950',
  emerald: 'bg-emerald-50/70 border-emerald-200/90 text-emerald-950',
  amber: 'bg-amber-50/70 border-amber-200/90 text-amber-950',
  rose: 'bg-rose-50/70 border-rose-200/90 text-rose-950',
  sky: 'bg-sky-50/70 border-sky-200/90 text-sky-950',
}

const BADGE_MAP = {
  indigo: 'bg-indigo-100 text-indigo-800',
  emerald: 'bg-emerald-100 text-emerald-800',
  amber: 'bg-amber-100 text-amber-800',
  rose: 'bg-rose-100 text-rose-800',
  sky: 'bg-sky-100 text-sky-800',
}

function ExampleCard({
  item,
  subjectId,
}: {
  item: { title: string; problem: string; steps: string[]; answer: string }
  subjectId: SubjectId
}) {
  const [open, setOpen] = useState(true)
  const accentBtn = {
    'prob-stats': 'text-indigo-700 hover:bg-indigo-50',
    law: 'text-teal-700 hover:bg-teal-50',
    english: 'text-violet-700 hover:bg-violet-50',
  }[subjectId]

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs transition hover:shadow-sm">
      <div className="p-4 sm:p-5 space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
          <button
            onClick={() => setOpen(!open)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer shrink-0 ${accentBtn}`}
          >
            {open ? (
              <>
                Ẩn lời giải <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Xem lời giải <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          <MathText text={item.problem} />
        </p>

        {open && (
          <div className="pt-3 mt-3 border-t border-slate-100 space-y-2">
            {item.steps.map((s, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="leading-relaxed">
                  <MathText text={s} />
                </div>
              </div>
            ))}
            <div className="mt-2 p-3 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs sm:text-sm text-emerald-950 font-medium">
              <strong>Đáp số: </strong>
              <MathText text={item.answer} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function LessonRenderer({
  blocks,
  subjectId,
}: {
  blocks: LessonBlock[]
  subjectId: SubjectId
}) {
  const theme = {
    'prob-stats': {
      lead: 'bg-indigo-50/50 border-indigo-200/80',
      check: 'text-indigo-600',
      defaultAccent: 'indigo' as const,
      widgetIcon: 'bg-indigo-100 text-indigo-700',
    },
    law: {
      lead: 'bg-teal-50/50 border-teal-200/80',
      check: 'text-teal-600',
      defaultAccent: 'emerald' as const,
      widgetIcon: 'bg-teal-100 text-teal-700',
    },
    english: {
      lead: 'bg-violet-50/50 border-violet-200/80',
      check: 'text-violet-600',
      defaultAccent: 'indigo' as const,
      widgetIcon: 'bg-violet-100 text-violet-700',
    },
  }[subjectId]

  return (
    <div className="space-y-7">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'lead':
            return (
              <div
                key={i}
                className={`rounded-2xl p-5 border ${theme.lead} space-y-4`}
              >
                <p className="text-[15px] text-slate-800 leading-relaxed font-medium">
                  <MathText text={block.text} />
                </p>
                <div className="space-y-2 pt-2 border-t border-slate-200/60">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Ý chính cần nắm
                  </div>
                  <ul className="space-y-1.5">
                    {block.keyTakeaways.map((kt, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${theme.check}`}
                        />
                        <span>
                          <MathText text={kt} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )

          case 'concepts':
            return (
              <section key={i} className="space-y-3">
                <h3 className="text-base font-bold text-slate-900">{block.title}</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {block.cards.map((card, idx) => {
                    const accent = card.accent || theme.defaultAccent
                    return (
                      <div
                        key={idx}
                        className={`rounded-2xl p-4 border transition-transform hover:-translate-y-0.5 ${ACCENT_MAP[accent]}`}
                      >
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-mono font-bold mb-2 ${BADGE_MAP[accent]}`}
                        >
                          {card.badge}
                        </span>
                        <h4 className="text-sm font-bold mb-1.5">{card.title}</h4>
                        <p className="text-xs leading-relaxed opacity-90">
                          <MathText text={card.summary} />
                        </p>
                      </div>
                    )
                  })}
                </div>
              </section>
            )

          case 'formulas':
            return (
              <section key={i} className="space-y-3">
                <h3 className="text-base font-bold text-slate-900">{block.title}</h3>
                <div className="grid gap-3">
                  {block.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                          {item.label}
                        </span>
                      </div>
                      <div className="bg-slate-50 rounded-xl px-4 py-2.5 border border-slate-200/70 overflow-x-auto">
                        <MathText text={item.latex} block />
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        <strong className="text-slate-800">Hiểu nhanh: </strong>
                        <MathText text={item.intuition} />
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )

          case 'comparison':
            return (
              <section key={i} className="space-y-3">
                <h3 className="text-base font-bold text-slate-900">{block.title}</h3>
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                    <div className="p-4 bg-slate-50/70">
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-3">
                        {block.leftTitle}
                      </div>
                      <div className="space-y-3">
                        {block.rows.map((r, idx) => (
                          <div key={idx} className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            <span className="font-semibold text-slate-900 block mb-0.5">{r.aspect}</span>
                            <MathText text={r.left} />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-3">
                        {block.rightTitle}
                      </div>
                      <div className="space-y-3">
                        {block.rows.map((r, idx) => (
                          <div key={idx} className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            <span className="font-semibold text-slate-900 block mb-0.5">{r.aspect}</span>
                            <MathText text={r.right} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )

          case 'callout': {
            const cfg = {
              tip: { icon: Lightbulb, cls: 'bg-amber-50 border-amber-200 text-amber-950' },
              warning: { icon: AlertTriangle, cls: 'bg-rose-50 border-rose-200 text-rose-950' },
              law: { icon: Scale, cls: 'bg-teal-50 border-teal-200 text-teal-950' },
              insight: { icon: Sparkles, cls: 'bg-indigo-50 border-indigo-200 text-indigo-950' },
            }[block.variant]
            const Icon = cfg.icon
            return (
              <div key={i} className={`rounded-2xl p-4 sm:p-5 border flex items-start gap-3 ${cfg.cls}`}>
                <Icon className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs sm:text-sm leading-relaxed">
                  <div className="font-bold">{block.title}</div>
                  <div>
                    <MathText text={block.body} />
                  </div>
                </div>
              </div>
            )
          }

          case 'widget':
            return (
              <section
                key={i}
                className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4"
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className={`p-2 rounded-xl shrink-0 ${theme.widgetIcon}`}
                  >
                    <FlaskConical className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">{block.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{block.subtitle}</p>
                  </div>
                </div>
                <WidgetRenderer widgetId={block.widgetId} />
              </section>
            )

          case 'examples':
            return (
              <section key={i} className="space-y-3">
                <h3 className="text-base font-bold text-slate-900">{block.title}</h3>
                <div className="space-y-3">
                  {block.items.map((item, idx) => (
                    <ExampleCard key={idx} item={item} subjectId={subjectId} />
                  ))}
                </div>
              </section>
            )

          case 'english-unit':
            return <EnglishUnitView key={i} data={block.data} />

          case 'english-review':
            return <EnglishReviewView key={i} data={block.data} />

          default:
            return null
        }
      })}
    </div>
  )
}
