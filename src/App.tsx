import { useCallback, useEffect, useMemo, useState } from 'react'
import { probStatsSubject } from './data/probStats'
import { lawSubject } from './data/law'
import { englishSubject } from './data/english'
import type { SubjectId } from './types/course'
import { LessonRenderer } from './components/LessonRenderer'
import { ChapterPractice } from './components/ChapterPractice'
import { AuthModal } from './components/AuthModal'
import { isSoundMuted, setSoundMuted, soundFX } from './lib/sound'
import { isSupabaseConfigured, supabase } from './lib/supabase'
import {
  fetchCloudState,
  loadLocalState,
  saveLocalState,
  syncLessonProgress,
  syncQuizAttempt,
} from './lib/storage'
import {
  BarChart3,
  Scale,
  Languages,
  Search,
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Clock,
  BookOpen,
  Volume2,
  VolumeX,
  Cloud,
  CloudOff,
  StickyNote,
} from 'lucide-react'

const SUBJECTS = [probStatsSubject, lawSubject, englishSubject]

const THEME: Record<
  SubjectId,
  {
    bg: string
    bgHover: string
    tabActive: string
    labelText: string
    lessonActive: string
    badge: string
  }
> = {
  'prob-stats': {
    bg: 'bg-indigo-600',
    bgHover: 'bg-indigo-600 hover:bg-indigo-700',
    tabActive: 'bg-white text-indigo-700 shadow-xs',
    labelText: 'text-indigo-600',
    lessonActive: 'bg-indigo-50 text-indigo-900 font-bold border border-indigo-200/80',
    badge: 'bg-indigo-100 text-indigo-800',
  },
  law: {
    bg: 'bg-teal-700',
    bgHover: 'bg-teal-700 hover:bg-teal-800',
    tabActive: 'bg-white text-teal-800 shadow-xs',
    labelText: 'text-teal-700',
    lessonActive: 'bg-teal-50 text-teal-950 font-bold border border-teal-200/80',
    badge: 'bg-teal-100 text-teal-800',
  },
  english: {
    bg: 'bg-blue-600',
    bgHover: 'bg-blue-600 hover:bg-blue-700',
    tabActive: 'bg-white text-blue-700 shadow-xs',
    labelText: 'text-blue-600',
    lessonActive: 'bg-blue-50 text-blue-950 font-bold border border-blue-200/80',
    badge: 'bg-blue-100 text-blue-800',
  },
}

export default function App() {
  const [subjectId, setSubjectId] = useState<SubjectId>('prob-stats')
  const [lessonId, setLessonId] = useState<string>('xstk-1-1')
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [muted, setMuted] = useState(() => isSoundMuted())
  const [userId, setUserId] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)

  const initialLocal = useMemo(() => loadLocalState(), [])
  const [completed, setCompleted] = useState<string[]>(initialLocal.completed)
  const [notes, setNotes] = useState<Record<string, string>>(initialLocal.notes)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(initialLocal.quizAnswers)

  const loadSessionAndCloud = useCallback(async () => {
    if (!supabase) return
    const { data } = await supabase.auth.getUser()
    const user = data.user
    setUserId(user?.id ?? null)
    setUserEmail(user?.email ?? null)

    if (user) {
      const cloud = await fetchCloudState(user.id)
      if (cloud) {
        if (cloud.completed && cloud.completed.length > 0) {
          setCompleted((prev) => Array.from(new Set([...prev, ...cloud.completed!])))
        }
        if (cloud.notes) {
          setNotes((prev) => ({ ...cloud.notes, ...prev }))
        }
        if (cloud.quizAnswers) {
          setQuizAnswers((prev) => ({ ...cloud.quizAnswers, ...prev }))
        }
      }
    }
  }, [])

  useEffect(() => {
    loadSessionAndCloud()
  }, [loadSessionAndCloud])

  useEffect(() => {
    saveLocalState({ completed, notes, quizAnswers })
  }, [completed, notes, quizAnswers])

  const currentSubject = SUBJECTS.find((s) => s.id === subjectId)!

  const flatLessons = useMemo(
    () =>
      currentSubject.chapters.flatMap((ch) =>
        ch.lessons.map((ls, idx) => ({
          chapter: ch,
          lesson: ls,
          isLastInChapter: idx === ch.lessons.length - 1,
        }))
      ),
    [currentSubject]
  )

  const currentIndex = Math.max(
    0,
    flatLessons.findIndex((item) => item.lesson.id === lessonId)
  )
  const currentEntry = flatLessons[currentIndex] || flatLessons[0]

  const handleSelectSubject = (id: SubjectId) => {
    soundFX.click()
    setSubjectId(id)
    const subj = SUBJECTS.find((s) => s.id === id)!
    setLessonId(subj.chapters[0].lessons[0].id)
    setSearch('')
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectLesson = (id: string) => {
    soundFX.click()
    setLessonId(id)
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleComplete = (id: string) => {
    const nextDone = !completed.includes(id)
    if (nextDone) soundFX.complete()
    else soundFX.click()

    setCompleted((prev) =>
      nextDone ? [...prev, id] : prev.filter((item) => item !== id)
    )
    if (userId) {
      syncLessonProgress(userId, id, nextDone, notes[id] || '')
    }
  }

  const handleNoteChange = (id: string, text: string) => {
    setNotes((prev) => ({ ...prev, [id]: text }))
  }

  const handleNoteBlur = (id: string) => {
    if (userId) {
      syncLessonProgress(userId, id, completed.includes(id), notes[id] || '')
    }
  }

  const handleAnswerQuiz = (questionId: string, selectedIndex: number, isCorrect: boolean) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: selectedIndex }))
    if (userId) {
      syncQuizAttempt(userId, questionId, selectedIndex, isCorrect)
    }
  }

  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    setSoundMuted(next)
    if (!next) soundFX.click()
  }

  const subjectCompletedCount = flatLessons.filter((item) =>
    completed.includes(item.lesson.id)
  ).length
  const progressPct = Math.round(
    (subjectCompletedCount / Math.max(1, flatLessons.length)) * 100
  )

  const filteredChapters = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return currentSubject.chapters
    return currentSubject.chapters
      .map((ch) => ({
        ...ch,
        lessons: ch.lessons.filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.subtitle.toLowerCase().includes(q) ||
            ch.title.toLowerCase().includes(q)
        ),
      }))
      .filter((ch) => ch.lessons.length > 0)
  }, [currentSubject, search])

  const theme = THEME[subjectId]
  const isDone = completed.includes(currentEntry.lesson.id)

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-15 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => {
                soundFX.click()
                setSidebarOpen(!sidebarOpen)
              }}
              className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
              aria-label="Mở mục lục"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-white font-bold shadow-xs ${theme.bg}`}
              >
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="hidden md:block">
                <div className="text-sm font-extrabold tracking-tight text-slate-900">
                  EduLab
                </div>
                <div className="text-[11px] text-slate-500">Học qua mô phỏng</div>
              </div>
            </div>
          </div>

          {/* Subject Switcher */}
          <nav
            aria-label="Chọn môn học"
            className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80"
          >
            <button
              onClick={() => handleSelectSubject('prob-stats')}
              className={`inline-flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                subjectId === 'prob-stats'
                  ? THEME['prob-stats'].tabActive
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
              <span className="sm:hidden">XSTK</span>
              <span className="hidden sm:inline truncate">Xác suất TK</span>
            </button>
            <button
              onClick={() => handleSelectSubject('law')}
              className={`inline-flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                subjectId === 'law'
                  ? THEME.law.tabActive
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Scale className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
              <span className="truncate">Pháp luật</span>
            </button>
            <button
              onClick={() => handleSelectSubject('english')}
              className={`inline-flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                subjectId === 'english'
                  ? THEME.english.tabActive
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Languages className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
              <span className="truncate">Tiếng Anh</span>
            </button>
          </nav>

          {/* Actions: Sound, Sync, Progress */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              onClick={toggleMute}
              title={muted ? 'Bật âm thanh tương tác' : 'Tắt âm thanh'}
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer transition"
            >
              {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              onClick={() => {
                soundFX.click()
                setAuthOpen(true)
              }}
              title="Lưu trữ & Đồng bộ dữ liệu"
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 rounded-xl border text-xs font-semibold cursor-pointer transition ${
                userEmail
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isSupabaseConfigured ? (
                <Cloud className="w-4 h-4 text-emerald-600" />
              ) : (
                <CloudOff className="w-4 h-4 text-slate-400" />
              )}
              <span className="hidden sm:inline">
                {userEmail ? 'Đã đồng bộ' : 'Lưu trữ'}
              </span>
            </button>

            <div className="hidden xl:flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="text-right">
                <div className="text-[10px] text-slate-500 font-medium">Tiến độ</div>
                <div className="text-xs font-mono font-bold text-slate-800 tabular-nums">
                  {subjectCompletedCount}/{flatLessons.length} ({progressPct}%)
                </div>
              </div>
              <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${theme.bg}`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Shell */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex relative">
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/35 z-20 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-15 sm:top-16 left-0 z-20 h-[calc(100vh-3.75rem)] sm:h-[calc(100vh-4rem)] w-80 max-w-[85vw] bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="p-4 border-b border-slate-100 space-y-3">
            <div>
              <div
                className={`text-[11px] font-bold uppercase tracking-wider ${theme.labelText}`}
              >
                {currentSubject.code} · {currentSubject.author}
              </div>
              <h2 className="text-base font-extrabold text-slate-900 mt-0.5">
                {currentSubject.name}
              </h2>
              <div className="mt-2 flex items-center gap-2 lg:hidden">
                <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${theme.bg}`}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="text-[11px] font-mono font-bold text-slate-600 tabular-nums">
                  {progressPct}%
                </span>
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm bài học, khái niệm..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-4 pb-24 lg:pb-6">
            {filteredChapters.map((ch) => (
              <div key={ch.id} className="space-y-1.5">
                <div className="px-2 py-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {ch.number}
                  </div>
                  <div className="text-xs font-bold text-slate-800">{ch.title}</div>
                </div>
                <div className="space-y-1">
                  {ch.lessons.map((ls) => {
                    const active = ls.id === currentEntry.lesson.id
                    const checked = completed.includes(ls.id)
                    return (
                      <button
                        key={ls.id}
                        onClick={() => handleSelectLesson(ls.id)}
                        className={`w-full min-h-[40px] text-left px-3 py-2 rounded-xl text-xs transition flex items-start gap-2.5 cursor-pointer ${
                          active
                            ? theme.lessonActive
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                        )}
                        <span className="leading-snug">{ls.title}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Lesson Reading & Interaction Canvas */}
        <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-12 py-6 sm:py-8 pb-28 lg:pb-12">
          <div key={currentEntry.lesson.id} data-enter="" className="max-w-4xl mx-auto">
            {/* Breadcrumb & Header */}
            <div className="mb-6 sm:mb-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`px-2.5 py-1 rounded-md font-bold ${theme.badge}`}
                >
                  {currentEntry.chapter.number}: {currentEntry.chapter.title}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                  <Clock className="w-3.5 h-3.5" /> {currentEntry.lesson.duration}
                </span>
              </div>

              <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {currentEntry.lesson.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {currentEntry.lesson.subtitle}
              </p>
            </div>

            {/* Interactive Theory Blocks */}
            <LessonRenderer blocks={currentEntry.lesson.blocks} subjectId={subjectId} />

            {/* Personal Lesson Note */}
            <section className="mt-8 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-2.5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="lesson-note"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800"
                >
                  <StickyNote className="w-4 h-4 text-amber-500" />
                  Ghi chú cá nhân cho bài này
                </label>
                <span className="text-[11px] text-slate-400">
                  {userEmail ? 'Tự động lưu & đồng bộ' : 'Tự động lưu trên máy'}
                </span>
              </div>
              <textarea
                id="lesson-note"
                rows={3}
                value={notes[currentEntry.lesson.id] || ''}
                onChange={(e) => handleNoteChange(currentEntry.lesson.id, e.target.value)}
                onBlur={() => handleNoteBlur(currentEntry.lesson.id)}
                placeholder="Ghi lại công thức hay quên, ví dụ riêng hoặc câu hỏi cần xem lại..."
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 resize-y"
              />
            </section>

            {/* Chapter Practice & Quiz */}
            {currentEntry.isLastInChapter &&
              (currentEntry.chapter.quiz.length > 0 ||
                (currentEntry.chapter.exercises &&
                  currentEntry.chapter.exercises.length > 0)) && (
                <ChapterPractice
                  quiz={currentEntry.chapter.quiz}
                  exercises={currentEntry.chapter.exercises}
                  subjectId={subjectId}
                  quizAnswers={quizAnswers}
                  onAnswerQuiz={handleAnswerQuiz}
                />
              )}

            {/* Desktop Footer Navigation */}
            <div className="hidden lg:flex mt-10 pt-6 border-t border-slate-200 items-center justify-between gap-4">
              <button
                onClick={() => toggleComplete(currentEntry.lesson.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer border ${
                  isDone
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isDone ? 'Đã hoàn thành bài học' : 'Đánh dấu đã học xong'}
              </button>

              <div className="flex items-center gap-2">
                <button
                  disabled={currentIndex === 0}
                  onClick={() => handleSelectLesson(flatLessons[currentIndex - 1].lesson.id)}
                  className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Bài trước
                </button>
                <button
                  disabled={currentIndex === flatLessons.length - 1}
                  onClick={() => handleSelectLesson(flatLessons[currentIndex + 1].lesson.id)}
                  className={`inline-flex items-center gap-1 px-4 py-2.5 rounded-xl text-sm font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition ${theme.bgHover}`}
                >
                  Bài tiếp theo <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Sticky Bottom Action Bar (Thumb-friendly) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-between gap-2">
        <button
          disabled={currentIndex === 0}
          onClick={() => handleSelectLesson(flatLessons[currentIndex - 1].lesson.id)}
          className="min-h-[44px] px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Trước
        </button>

        <button
          onClick={() => toggleComplete(currentEntry.lesson.id)}
          className={`min-h-[44px] flex-1 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border cursor-pointer transition ${
            isDone
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-slate-50 text-slate-800 border-slate-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isDone ? 'Đã xong' : 'Hoàn thành'}
        </button>

        <button
          disabled={currentIndex === flatLessons.length - 1}
          onClick={() => handleSelectLesson(flatLessons[currentIndex + 1].lesson.id)}
          className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold text-white disabled:opacity-40 flex items-center gap-1 cursor-pointer ${theme.bg}`}
        >
          Sau <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        userEmail={userEmail}
        onAuthChange={loadSessionAndCloud}
      />
    </div>
  )
}
