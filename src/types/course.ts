export type SubjectId = 'prob-stats' | 'law' | 'english'

export type WidgetId =
  | 'venn-ops'
  | 'lln-coin'
  | 'dist-explorer'
  | 'hypothesis-test'
  | 'state-apparatus'
  | 'legal-norm-anatomy'
  | 'age-capacity-checker'
  | 'labor-overtime-calc'
  | 'criminal-elements'
  | 'consumer-rights-sim'
  | 'vocab-flashcards'
  | 'tense-timeline'
  | 'sentence-builder'
  | 'reading-highlighter'

export interface FormulaItem {
  label: string
  latex: string
  intuition: string
}

export interface ComparisonRow {
  aspect: string
  left: string
  right: string
}

export interface ExampleItem {
  title: string
  problem: string
  steps: string[]
  answer: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface ExerciseItem {
  code: string
  prompt: string
  answer: string
  hint?: string
}

export type LessonBlock =
  | {
      type: 'lead'
      text: string
      keyTakeaways: string[]
    }
  | {
      type: 'concepts'
      title: string
      cards: {
        badge: string
        title: string
        summary: string
        example?: string
        accent?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky'
      }[]
    }
  | {
      type: 'formulas'
      title: string
      items: FormulaItem[]
    }
  | {
      type: 'comparison'
      title: string
      leftTitle: string
      rightTitle: string
      rows: ComparisonRow[]
    }
  | {
      type: 'callout'
      variant: 'tip' | 'warning' | 'law' | 'insight'
      title: string
      body: string
    }
  | {
      type: 'widget'
      widgetId: WidgetId
      title: string
      subtitle: string
    }
  | {
      type: 'examples'
      title: string
      items: ExampleItem[]
    }
  | {
      type: 'timeline'
      title: string
      steps: {
        step: string
        title: string
        detail: string
      }[]
    }

export interface Lesson {
  id: string
  title: string
  duration: string
  subtitle: string
  blocks: LessonBlock[]
}

export interface Chapter {
  id: string
  number: string
  title: string
  description: string
  lessons: Lesson[]
  exercises?: ExerciseItem[]
  quiz: QuizQuestion[]
}

export interface Subject {
  id: SubjectId
  name: string
  shortName: string
  code: string
  author: string
  description: string
  chapters: Chapter[]
}
