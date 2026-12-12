import type { WidgetId } from '../../types/course'
import {
  VennOpsWidget,
  LlnCoinWidget,
  DistExplorerWidget,
  HypothesisTestWidget,
} from './ProbStatsWidgets'
import {
  StateApparatusWidget,
  LegalNormAnatomyWidget,
  AgeCapacityCheckerWidget,
  LaborOvertimeCalcWidget,
  CriminalElementsWidget,
  ConsumerRightsSimWidget,
} from './LawWidgets'
import {
  VocabFlashcardsWidget,
  TenseTimelineWidget,
  SentenceBuilderWidget,
  ReadingHighlighterWidget,
} from './EnglishWidgets'

export function WidgetRenderer({ widgetId }: { widgetId: WidgetId }) {
  switch (widgetId) {
    case 'venn-ops':
      return <VennOpsWidget />
    case 'lln-coin':
      return <LlnCoinWidget />
    case 'dist-explorer':
      return <DistExplorerWidget />
    case 'hypothesis-test':
      return <HypothesisTestWidget />
    case 'state-apparatus':
      return <StateApparatusWidget />
    case 'legal-norm-anatomy':
      return <LegalNormAnatomyWidget />
    case 'age-capacity-checker':
      return <AgeCapacityCheckerWidget />
    case 'labor-overtime-calc':
      return <LaborOvertimeCalcWidget />
    case 'criminal-elements':
      return <CriminalElementsWidget />
    case 'consumer-rights-sim':
      return <ConsumerRightsSimWidget />
    case 'vocab-flashcards':
      return <VocabFlashcardsWidget />
    case 'tense-timeline':
      return <TenseTimelineWidget />
    case 'sentence-builder':
      return <SentenceBuilderWidget />
    case 'reading-highlighter':
      return <ReadingHighlighterWidget />
  }
}
