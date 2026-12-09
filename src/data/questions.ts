import {
  AccessoryConfig,
  ChapterFilterId,
  DifficultyConfig,
  LessonCardMeta,
  MathQuestion,
  NumericChapter,
} from '../types';

export const LESSON_CARDS: LessonCardMeta[] = [
  {
    id: 'all',
    badge: '60 ข้อ ✦',
    title: 'ครบคอร์ส 60 ข้อ',
    subtitle: 'การดำเนินการ → คำตอบของสมการ',
    rangeLabel: 'ข้อ 1–60',
  },
  {
    id: 'ch1',
    chapterNumber: 1,
    badge: '+ − × ÷',
    title: 'บวก ลบ คูณ หาร',
    subtitle: 'ข้อ 1–30 • คำนวณ',
    rangeLabel: 'ข้อ 1–30',
  },
  {
    id: 'ch2',
    chapterNumber: 2,
    badge: 'ax + b = 0',
    title: 'สมการเชิงเส้นตัวแปรเดียว',
    subtitle: 'ข้อ 31–38 • สมบัติเท่ากัน',
    rangeLabel: 'ข้อ 31–38',
  },
  {
    id: 'ch3',
    chapterNumber: 3,
    badge: '√n • ∛n',
    title: 'กรณฑ์ที่สอง/กรณฑ์ที่สาม',
    subtitle: 'ข้อ 39–46 • กรณฑ์',
    rangeLabel: 'ข้อ 39–46',
  },
  {
    id: 'ch4',
    chapterNumber: 4,
    badge: 'ℝ',
    title: 'จำนวนจริง',
    subtitle: 'ข้อ 47–53 • พื้นฐาน',
    rangeLabel: 'ข้อ 47–53',
  },
  {
    id: 'ch5',
    chapterNumber: 5,
    badge: '(x, y)',
    title: 'สมการเชิงเส้นสองตัวแปร',
    subtitle: 'ข้อ 54–60 • คำตอบของระบบสมการ',
    rangeLabel: 'ข้อ 54–60',
  },
];

export const DIFFICULTIES: DifficultyConfig[] = [
  {
    id: 'easy',
    title: 'โหมดง่าย',
    subtitle: '♥ 10 ดวง • ชิลล์',
    maxHearts: 10,
    baseSpeed: 18,
    questionDurationSec: 15,
  },
  {
    id: 'medium',
    title: 'พื้นฐานปานกลาง',
    subtitle: '♥ 7 ดวง • กำลังดี',
    maxHearts: 7,
    baseSpeed: 22,
    questionDurationSec: 12,
  },
  {
    id: 'hard',
    title: 'ท้าทาย',
    subtitle: '♥ 4 ดวง • สปีดไว',
    maxHearts: 4,
    baseSpeed: 27,
    questionDurationSec: 9.5,
  },
];

export const ACCESSORIES: AccessoryConfig[] = [
  { id: 'cat', title: 'หูแมว', subtitle: 'เหมียวแสด' },
  { id: 'bunny', title: 'หูกระต่าย', subtitle: 'ดุ๊กดิ๊ก' },
  { id: 'cap', title: 'หมวกแก๊ปสีแสด', subtitle: 'เท่น่ารัก' },
];

export interface CheatSheetChapter {
  chapter: NumericChapter;
  badge: string;
  title: string;
  range: string;
  formulas: string[];
  tip: string;
}

export const CHEAT_SHEET_CHAPTERS: CheatSheetChapter[] = [
  {
    chapter: 1,
    badge: 'บทที่ 1 • + − × ÷',
    title: 'บวก ลบ คูณ หาร & จำนวนเต็ม',
    range: 'ข้อ 1–30',
    formulas: [
      'ลำดับการคำนวณ: ทำในวงเล็บ ( ) ก่อน → คูณ / หาร → บวก / ลบ จากซ้ายไปขวา',
      'การคูณ/หารเครื่องหมายเหมือนกันได้บวก: (−) × (−) = (+) , ต่างกันได้ลบ: (−) × (+) = (−)',
      'การลบด้วยจำนวนลบ คือการบวก: a − (−b) = a + b',
    ],
    tip: 'ทริคเก็บแต้ม: ตอบถูกภายใน 3 วินาที หรือกด Space / Enter พุ่งตอบไว รับโบนัสสูงสุด +300 แต้ม!',
  },
  {
    chapter: 2,
    badge: 'บทที่ 2 • ax + b = 0',
    title: 'สมการเชิงเส้นตัวแปรเดียว',
    range: 'ข้อ 31–38',
    formulas: [
      'รูปมาตรฐาน: ax + b = 0 (เมื่อ a ≠ 0) แก้โดยจัดให้ x อยู่ข้างเดียว: x = −b / a',
      'สมบัติการเท่ากัน: ย้ายข้างจากบวกเป็นลบ จากคูณเป็นหาร โดยทำกับทั้งสองข้างเท่ากัน',
      'ถ้ามีวงเล็บ เช่น k(x − c) = d ให้นำ k ไปหารก่อน หรือกระจาย kx − kc = d',
    ],
    tip: 'ลองเอาคำตอบบนประตูไปแทนค่า x ในใจสั้นๆ จะเช็กความแม่นได้ในพริบตา!',
  },
  {
    chapter: 3,
    badge: 'บทที่ 3 • √n • ∛n',
    title: 'กรณฑ์ที่สอง และ กรณฑ์ที่สาม',
    range: 'ข้อ 39–46',
    formulas: [
      'รากที่สองที่เป็นบวก: √(a²) = |a| ≥ 0 เสมอ เช่น √((-4)²) = √16 = 4',
      'รากที่สามติดลบได้: ∛(a³) = a เช่น ∛27 = 3 และ ∛(−8) = −2, ∛(−64) = −4',
      'สมบัติการคูณกรณฑ์: √a × √b = √(a × b) (เมื่อ a, b ≥ 0) เช่น √3 × √12 = √36 = 6',
    ],
    tip: 'จำเลขกำลังสองยอดฮิต: 11²=121, 12²=144, 13²=169, 15²=225 และกำลังสาม: 3³=27, 4³=64, 5³=125',
  },
  {
    chapter: 4,
    badge: 'บทที่ 4 • ℝ',
    title: 'ระบบจำนวนจริงเบื้องต้น',
    range: 'ข้อ 47–53',
    formulas: [
      'จำนวนตรรกยะ (ℚ): เขียนเป็นเศษส่วน a/b ได้ (จำนวนเต็ม, ทศนิยมซ้ำ, รากที่ถอดลงตัว เช่น √25)',
      'จำนวนอตรรกยะ: ทศนิยมไม่ซ้ำไม่รู้จบ เช่น π, √2, √3, √7',
      'อินเวอร์สการบวกของ a คือ −a | อินเวอร์สการคูณของ a (a ≠ 0) คือ 1/a | ค่าสัมบูรณ์ |−a| = a',
    ],
    tip: 'ระวังหลอก! √25 = 5 ถอดรากลงตัว จึงเป็น "จำนวนตรรกยะ" ไม่ใช่อตรรกยะนะ',
  },
  {
    chapter: 5,
    badge: 'บทที่ 5 • (x, y)',
    title: 'ระบบสมการเชิงเส้นสองตัวแปร',
    range: 'ข้อ 54–60',
    formulas: [
      'คำตอบคือคู่อันดับ (x, y) ที่แทนค่าแล้วเป็นจริง "ทั้งสองสมการ"',
      'สูตรลัดผลบวก-ผลต่าง: ถ้า x + y = S และ x − y = D จะได้ x = (S + D)/2 และ y = (S − D)/2',
      'วิธีกำจัดตัวแปร: จับสองสมการบวกหรือลบกันให้ตัวแปรหนึ่งหายไป แล้วแก้หาอีกตัว',
    ],
    tip: 'วิธีคิดไวที่สุดเวลาวิ่ง: นำ (x, y) บนประตูไปแทนในสมการที่ง่ายกว่าเพื่อตัดตัวเลือกทันที!',
  },
];

const CH1_TITLE = 'บวก ลบ คูณ หาร';
const CH2_TITLE = 'สมการเชิงเส้นตัวแปรเดียว';
const CH3_TITLE = 'กรณฑ์ที่สอง/กรณฑ์ที่สาม';
const CH4_TITLE = 'จำนวนจริง';
const CH5_TITLE = 'สมการเชิงเส้นสองตัวแปร';

export const ALL_QUESTIONS: MathQuestion[] = [
  // Chapter 1: บวก ลบ คูณ หาร (Questions 1 - 30, easiest to harder)
  { id: 1, chapter: 1, chapterTitle: CH1_TITLE, prompt: '4 + 3 = ?', correctAnswer: '7', distractors: ['6', '8'] },
  { id: 2, chapter: 1, chapterTitle: CH1_TITLE, prompt: '7 + 5 = ?', correctAnswer: '12', distractors: ['11', '13'] },
  { id: 3, chapter: 1, chapterTitle: CH1_TITLE, prompt: '8 + 6 = ?', correctAnswer: '14', distractors: ['12', '15'] },
  { id: 4, chapter: 1, chapterTitle: CH1_TITLE, prompt: '15 − 6 = ?', correctAnswer: '9', distractors: ['8', '11'] },
  { id: 5, chapter: 1, chapterTitle: CH1_TITLE, prompt: '19 − 7 = ?', correctAnswer: '12', distractors: ['13', '11'] },
  { id: 6, chapter: 1, chapterTitle: CH1_TITLE, prompt: '13 + 14 = ?', correctAnswer: '27', distractors: ['25', '28'] },
  { id: 7, chapter: 1, chapterTitle: CH1_TITLE, prompt: '24 − 9 = ?', correctAnswer: '15', distractors: ['14', '16'] },
  { id: 8, chapter: 1, chapterTitle: CH1_TITLE, prompt: '5 × 6 = ?', correctAnswer: '30', distractors: ['25', '35'] },
  { id: 9, chapter: 1, chapterTitle: CH1_TITLE, prompt: '7 × 8 = ?', correctAnswer: '56', distractors: ['54', '48'] },
  { id: 10, chapter: 1, chapterTitle: CH1_TITLE, prompt: '9 × 6 = ?', correctAnswer: '54', distractors: ['56', '45'] },
  { id: 11, chapter: 1, chapterTitle: CH1_TITLE, prompt: '36 ÷ 4 = ?', correctAnswer: '9', distractors: ['8', '7'] },
  { id: 12, chapter: 1, chapterTitle: CH1_TITLE, prompt: '63 ÷ 7 = ?', correctAnswer: '9', distractors: ['8', '6'] },
  { id: 13, chapter: 1, chapterTitle: CH1_TITLE, prompt: '72 ÷ 8 = ?', correctAnswer: '9', distractors: ['7', '8'] },
  { id: 14, chapter: 1, chapterTitle: CH1_TITLE, prompt: '12 × 5 = ?', correctAnswer: '60', distractors: ['50', '65'] },
  { id: 15, chapter: 1, chapterTitle: CH1_TITLE, prompt: '45 + 28 = ?', correctAnswer: '73', distractors: ['63', '75'] },
  { id: 16, chapter: 1, chapterTitle: CH1_TITLE, prompt: '60 − 24 = ?', correctAnswer: '36', distractors: ['34', '46'] },
  { id: 17, chapter: 1, chapterTitle: CH1_TITLE, prompt: '6 + 4 × 3 = ?', correctAnswer: '18', distractors: ['30', '16'] },
  { id: 18, chapter: 1, chapterTitle: CH1_TITLE, prompt: '20 − 3 × 5 = ?', correctAnswer: '5', distractors: ['85', '10'] },
  { id: 19, chapter: 1, chapterTitle: CH1_TITLE, prompt: '(14 + 6) ÷ 4 = ?', correctAnswer: '5', distractors: ['4', '6'] },
  { id: 20, chapter: 1, chapterTitle: CH1_TITLE, prompt: '8 × 3 − 9 = ?', correctAnswer: '15', distractors: ['17', '13'] },
  { id: 21, chapter: 1, chapterTitle: CH1_TITLE, prompt: '−5 + 12 = ?', correctAnswer: '7', distractors: ['−7', '17'] },
  { id: 22, chapter: 1, chapterTitle: CH1_TITLE, prompt: '8 − 15 = ?', correctAnswer: '−7', distractors: ['7', '−8'] },
  { id: 23, chapter: 1, chapterTitle: CH1_TITLE, prompt: '−6 + (−9) = ?', correctAnswer: '−15', distractors: ['15', '−3'] },
  { id: 24, chapter: 1, chapterTitle: CH1_TITLE, prompt: '10 − (−6) = ?', correctAnswer: '16', distractors: ['4', '−16'] },
  { id: 25, chapter: 1, chapterTitle: CH1_TITLE, prompt: '(−4) × 7 = ?', correctAnswer: '−28', distractors: ['28', '−24'] },
  { id: 26, chapter: 1, chapterTitle: CH1_TITLE, prompt: '(−6) × (−5) = ?', correctAnswer: '30', distractors: ['−30', '−11'] },
  { id: 27, chapter: 1, chapterTitle: CH1_TITLE, prompt: '(−48) ÷ 6 = ?', correctAnswer: '−8', distractors: ['8', '−6'] },
  { id: 28, chapter: 1, chapterTitle: CH1_TITLE, prompt: '(−36) ÷ (−9) = ?', correctAnswer: '4', distractors: ['−4', '6'] },
  { id: 29, chapter: 1, chapterTitle: CH1_TITLE, prompt: '25 − 3 × (4 + 2) = ?', correctAnswer: '7', distractors: ['11', '132'] },
  { id: 30, chapter: 1, chapterTitle: CH1_TITLE, prompt: '(−5)² − 11 = ?', correctAnswer: '14', distractors: ['−36', '16'] },

  // Chapter 2: สมการเชิงเส้นตัวแปรเดียว (Questions 31 - 38)
  { id: 31, chapter: 2, chapterTitle: CH2_TITLE, prompt: 'x + 9 = 17  →  x = ?', correctAnswer: '8', distractors: ['6', '26'] },
  { id: 32, chapter: 2, chapterTitle: CH2_TITLE, prompt: '2x − 10 = 0  →  x = ?', correctAnswer: '5', distractors: ['−5', '10'] },
  { id: 33, chapter: 2, chapterTitle: CH2_TITLE, prompt: '3x + 12 = 0  →  x = ?', correctAnswer: '−4', distractors: ['4', '−3'] },
  { id: 34, chapter: 2, chapterTitle: CH2_TITLE, prompt: '5x − 7 = 18  →  x = ?', correctAnswer: '5', distractors: ['3', '4'] },
  { id: 35, chapter: 2, chapterTitle: CH2_TITLE, prompt: 'x / 4 + 3 = 8  →  x = ?', correctAnswer: '20', distractors: ['12', '44'] },
  { id: 36, chapter: 2, chapterTitle: CH2_TITLE, prompt: '4x + 5 = 2x + 17  →  x = ?', correctAnswer: '6', distractors: ['11', '4'] },
  { id: 37, chapter: 2, chapterTitle: CH2_TITLE, prompt: '3(x − 2) = 15  →  x = ?', correctAnswer: '7', distractors: ['3', '5'] },
  { id: 38, chapter: 2, chapterTitle: CH2_TITLE, prompt: '2(2x + 3) − x = 18  →  x = ?', correctAnswer: '4', distractors: ['5', '6'] },

  // Chapter 3: กรณฑ์ที่สอง/กรณฑ์ที่สาม (Questions 39 - 46)
  { id: 39, chapter: 3, chapterTitle: CH3_TITLE, prompt: '√49 = ?', correctAnswer: '7', distractors: ['6', '8'] },
  { id: 40, chapter: 3, chapterTitle: CH3_TITLE, prompt: '√144 = ?', correctAnswer: '12', distractors: ['14', '11'] },
  { id: 41, chapter: 3, chapterTitle: CH3_TITLE, prompt: '∛27 = ?', correctAnswer: '3', distractors: ['9', '6'] },
  { id: 42, chapter: 3, chapterTitle: CH3_TITLE, prompt: '∛(−8) = ?', correctAnswer: '−2', distractors: ['2', '−4'] },
  { id: 43, chapter: 3, chapterTitle: CH3_TITLE, prompt: '√81 + √16 = ?', correctAnswer: '13', distractors: ['11', '15'] },
  { id: 44, chapter: 3, chapterTitle: CH3_TITLE, prompt: '√100 − ∛64 = ?', correctAnswer: '6', distractors: ['2', '4'] },
  { id: 45, chapter: 3, chapterTitle: CH3_TITLE, prompt: '√3 × √12 = ?', correctAnswer: '6', distractors: ['9', '12'] },
  { id: 46, chapter: 3, chapterTitle: CH3_TITLE, prompt: '∛125 + √((−4)²) = ?', correctAnswer: '9', distractors: ['1', '21'] },

  // Chapter 4: จำนวนจริง (Questions 47 - 53)
  { id: 47, chapter: 4, chapterTitle: CH4_TITLE, prompt: 'อินเวอร์สการบวกของ 9 คือเท่าใด?', correctAnswer: '−9', distractors: ['1/9', '9'] },
  { id: 48, chapter: 4, chapterTitle: CH4_TITLE, prompt: 'อินเวอร์สการบวกของ −14 คือเท่าใด?', correctAnswer: '14', distractors: ['−1/14', '−14'] },
  { id: 49, chapter: 4, chapterTitle: CH4_TITLE, prompt: 'อินเวอร์สการคูณของ 5 คือข้อใด?', correctAnswer: '1/5', distractors: ['−5', '5'] },
  { id: 50, chapter: 4, chapterTitle: CH4_TITLE, prompt: '|−18| − |7| = ?', correctAnswer: '11', distractors: ['−25', '25'] },
  { id: 51, chapter: 4, chapterTitle: CH4_TITLE, prompt: 'ข้อใดเป็น "จำนวนอตรรกยะ"?', correctAnswer: '√2', distractors: ['0.75', '3/4'] },
  { id: 52, chapter: 4, chapterTitle: CH4_TITLE, prompt: 'ข้อใดเป็น "จำนวนตรรกยะ"?', correctAnswer: '√25', distractors: ['π', '√7'] },
  { id: 53, chapter: 4, chapterTitle: CH4_TITLE, prompt: 'ถ้า |x| = 6 และ x < 0 แล้ว x + 10 = ?', correctAnswer: '4', distractors: ['16', '−4'] },

  // Chapter 5: สมการเชิงเส้นสองตัวแปร (Questions 54 - 60)
  { id: 54, chapter: 5, chapterTitle: CH5_TITLE, prompt: 'x + y = 7 และ x = 4  →  (x, y) = ?', correctAnswer: '(4, 3)', distractors: ['(3, 4)', '(4, 2)'] },
  { id: 55, chapter: 5, chapterTitle: CH5_TITLE, prompt: 'x + y = 10 และ x − y = 2  →  (x, y) = ?', correctAnswer: '(6, 4)', distractors: ['(7, 3)', '(5, 5)'] },
  { id: 56, chapter: 5, chapterTitle: CH5_TITLE, prompt: 'x + y = 8 และ x − y = 4  →  (x, y) = ?', correctAnswer: '(6, 2)', distractors: ['(5, 3)', '(2, 6)'] },
  { id: 57, chapter: 5, chapterTitle: CH5_TITLE, prompt: '2x + y = 9 และ y = 3  →  (x, y) = ?', correctAnswer: '(3, 3)', distractors: ['(6, 3)', '(2, 3)'] },
  { id: 58, chapter: 5, chapterTitle: CH5_TITLE, prompt: 'x + 2y = 11 และ x − 2y = 3  →  (x, y) = ?', correctAnswer: '(7, 2)', distractors: ['(5, 3)', '(7, 4)'] },
  { id: 59, chapter: 5, chapterTitle: CH5_TITLE, prompt: '2x + y = 12 และ x + y = 7  →  (x, y) = ?', correctAnswer: '(5, 2)', distractors: ['(4, 3)', '(6, 1)'] },
  { id: 60, chapter: 5, chapterTitle: CH5_TITLE, prompt: '3x − y = 10 และ x + y = 6  →  (x, y) = ?', correctAnswer: '(4, 2)', distractors: ['(3, 3)', '(5, 1)'] },
];

export function getQuestionsForFilter(filter: ChapterFilterId): MathQuestion[] {
  if (filter === 'all') return ALL_QUESTIONS;
  const chapterMap: Record<Exclude<ChapterFilterId, 'all'>, NumericChapter> = {
    ch1: 1,
    ch2: 2,
    ch3: 3,
    ch4: 4,
    ch5: 5,
  };
  const target = chapterMap[filter];
  return ALL_QUESTIONS.filter((q) => q.chapter === target);
}

export function getSpeedBonusInfo(elapsedSec: number): { label: string; bonus: number } {
  if (elapsedSec <= 3.0) {
    return { label: 'ไวสายฟ้า ⚡ +300', bonus: 300 };
  }
  if (elapsedSec <= 6.5) {
    return { label: 'ดีมาก 🌟 +150', bonus: 150 };
  }
  return { label: 'ทันเวลา 🧡 +100', bonus: 100 };
}
