import type { Subject } from '../types/course'
import { englishModules1to3 } from './englishModules1_3'
import { englishModules4to6 } from './englishModules4_6'

const allModules = [...englishModules1to3, ...englishModules4to6]

const unitLessons = allModules.flatMap((m) =>
  m.lessons.filter((l) => l.id.startsWith('eng-u'))
)

const reviewLessons = allModules.flatMap((m) =>
  m.lessons
    .filter((l) => l.id.startsWith('eng-r'))
    .map((l) => ({
      ...l,
      title: l.title.replace('Review & Expansion: ', 'Ôn tập '),
    }))
)

export const englishSubject: Subject = {
  id: 'english',
  name: 'Tiếng Anh Cao Đẳng',
  shortName: 'Tiếng Anh',
  code: 'ENG-12U',
  author: 'Giáo trình 12 Units • Bộ LĐTBXH',
  description:
    'Học liền mạch 12 Units và 6 bài Ôn tập: Từ vựng có phát âm, Ngữ pháp trọng tâm, Đọc hiểu & Giao tiếp, Luyện tập nhanh cuối bài.',
  chapters: [
    {
      id: 'eng-units',
      number: 'Phần 1',
      title: '12 Units (Giáo trình chính)',
      description: 'Từ Unit 1 đến Unit 12 theo đúng trình tự giáo trình Cao đẳng.',
      lessons: unitLessons,
      quiz: [],
    },
    {
      id: 'eng-reviews',
      number: 'Phần 2',
      title: 'Ôn tập & Mở rộng (Review)',
      description: '6 bài Review & Expansion tổng hợp ngữ pháp và bài đọc theo từng cặp Unit.',
      lessons: reviewLessons,
      quiz: [],
    },
  ],
}
