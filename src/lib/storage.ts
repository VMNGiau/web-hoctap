import { supabase } from './supabase'

const COMPLETED_KEY = 'edulab_completed_lessons_v1'
const NOTES_KEY = 'edulab_lesson_notes_v1'
const QUIZ_KEY = 'edulab_quiz_answers_v1'

export interface StudyState {
  completed: string[]
  notes: Record<string, string>
  quizAnswers: Record<string, number>
}

export function loadLocalState(): StudyState {
  try {
    const completed = JSON.parse(localStorage.getItem(COMPLETED_KEY) || '[]')
    const notes = JSON.parse(localStorage.getItem(NOTES_KEY) || '{}')
    const quizAnswers = JSON.parse(localStorage.getItem(QUIZ_KEY) || '{}')
    return {
      completed: Array.isArray(completed) ? completed : [],
      notes: notes && typeof notes === 'object' ? notes : {},
      quizAnswers: quizAnswers && typeof quizAnswers === 'object' ? quizAnswers : {},
    }
  } catch {
    return { completed: [], notes: {}, quizAnswers: {} }
  }
}

export function saveLocalState(state: Partial<StudyState>) {
  try {
    if (state.completed !== undefined) {
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(state.completed))
    }
    if (state.notes !== undefined) {
      localStorage.setItem(NOTES_KEY, JSON.stringify(state.notes))
    }
    if (state.quizAnswers !== undefined) {
      localStorage.setItem(QUIZ_KEY, JSON.stringify(state.quizAnswers))
    }
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchCloudState(userId: string): Promise<Partial<StudyState> | null> {
  if (!supabase) return null

  const [{ data: progressRows }, { data: quizRows }] = await Promise.all([
    supabase.from('lesson_progress').select('lesson_id, completed, note').eq('user_id', userId),
    supabase.from('quiz_attempts').select('question_id, selected_index').eq('user_id', userId),
  ])

  const completed: string[] = []
  const notes: Record<string, string> = {}
  const quizAnswers: Record<string, number> = {}

  progressRows?.forEach((row) => {
    if (row.completed) completed.push(row.lesson_id)
    if (row.note) notes[row.lesson_id] = row.note
  })

  quizRows?.forEach((row) => {
    quizAnswers[row.question_id] = row.selected_index
  })

  return { completed, notes, quizAnswers }
}

export async function syncLessonProgress(
  userId: string,
  lessonId: string,
  completed: boolean,
  note: string
) {
  if (!supabase) return
  await supabase.from('lesson_progress').upsert(
    {
      user_id: userId,
      lesson_id: lessonId,
      completed,
      note,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,lesson_id' }
  )
}

export async function syncQuizAttempt(
  userId: string,
  questionId: string,
  selectedIndex: number,
  isCorrect: boolean
) {
  if (!supabase) return
  await supabase.from('quiz_attempts').upsert(
    {
      user_id: userId,
      question_id: questionId,
      selected_index: selectedIndex,
      is_correct: isCorrect,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,question_id' }
  )
}
