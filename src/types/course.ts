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
  | {
      type: 'english-unit'
      data: EnglishUnitData
    }
  | {
      type: 'english-review'
      data: EnglishReviewData
    }

export interface EnglishVocabItem {
  word: string
  pos?: string
  meaning: string
  example?: string
  emoji?: string
}

export interface EnglishGrammarSection {
  title: string
  summary: string
  table?: {
    headers: string[]
    rows: string[][]
  }
  notes?: string[]
}

export interface EnglishDrillItem {
  prompt: string
  options: string[]
  answer: number
  explain: string
}

export interface EnglishListeningSection {
  title: string
  instruction: string
  transcript: string[]
  exercises: {
    title: string
    items: EnglishDrillItem[]
  }[]
}

export interface EnglishReadingPassage {
  title: string
  paragraphs: string[]
  questions: EnglishDrillItem[]
}

export interface EnglishUnitData {
  unitNumber: number
  title: string
  pages: string
  warmUp: string
  vocabSections: {
    title: string
    items: EnglishVocabItem[]
  }[]
  grammarSections: EnglishGrammarSection[]
  listening?: EnglishListeningSection
  reading: EnglishReadingPassage
  secondReading?: EnglishReadingPassage
  speakingAndWriting: {
    speakingTitle: string
    phrases: { en: string; vi: string }[]
    writingPrompt: string
    sample: string
  }
  drills: EnglishDrillItem[]
}

export interface EnglishReviewData {
  title: string
  pages: string
  covers: string
  drills: {
    section: string
    instruction: string
    items: EnglishDrillItem[]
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
