import type { Subject } from '../types/course'
import { englishModules1to3 } from './englishModules1_3'
import { englishModules4to6 } from './englishModules4_6'

export const englishSubject: Subject = {
  id: 'english',
  name: 'Tiếng Anh Cao Đẳng',
  shortName: 'Tiếng Anh',
  code: 'ENG-12U',
  author: 'Giáo trình Tiếng Anh Cao đẳng (12 Units • 6 Review)',
  description:
    'Trọn bộ 12 Units & 6 Review & Expansion từ giáo trình Cao đẳng (120 trang): Từ vựng có phát âm, Ngữ pháp bảng biểu, Đọc hiểu & Giao tiếp, Luyện tập tương tác.',
  chapters: [...englishModules1to3, ...englishModules4to6],
}
