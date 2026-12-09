import type {QuizProps} from "./DeshExamQuiz";

// Class 2 GK Mock Test — user-supplied JSON (class2-gk-30q.json).
// Demo uses ONLY the first 5 of 30 questions, verbatim.
const COMMON = {
  examTitle: "Class 2 GK Mock Test",
  chapter: "সাধারণ জ্ঞান | Class 2",
  totalQuestions: 30,
  marks: "+১ নম্বর",
  negative: "নেগেটিভ নেই",
  level: "সহজ",
  startSeconds: 600,
  promoText:
    "আমাদের চ্যানেলে সাবস্ক্রাইব করুন — নতুন প্রশ্নোত্তর ও মক টেস্টের জন্য দেখতে থাকুন",
};

export const QUESTIONS: QuizProps[] = [
  {
    ...COMMON,
    questionNo: 1,
    question: "ভারতের রাজধানী কোনটি?",
    options: ["কলকাতা", "নয়াদিল্লি", "মুম্বই", "চেন্নাই"],
    correctIndex: 1,
    explanation: "ভারতের রাজধানী নয়াদিল্লি।",
  },
  {
    ...COMMON,
    questionNo: 2,
    question: "ভারতের জাতীয় পশু কোনটি?",
    options: ["সিংহ", "হাতি", "বাঘ", "হরিণ"],
    correctIndex: 2,
    explanation: "ভারতের জাতীয় পশু রয়েল বেঙ্গল টাইগার।",
  },
  {
    ...COMMON,
    questionNo: 3,
    question: "ভারতের জাতীয় পাখি কোনটি?",
    options: ["কোকিল", "ময়ূর", "টিয়া", "চড়ুই"],
    correctIndex: 1,
    explanation: "ভারতের জাতীয় পাখি হলো ময়ূর।",
  },
  {
    ...COMMON,
    questionNo: 4,
    question: "ভারতের জাতীয় ফুল কোনটি?",
    options: ["গোলাপ", "জবা", "পদ্ম", "সূর্যমুখী"],
    correctIndex: 2,
    explanation: "ভারতের জাতীয় ফুল পদ্ম।",
  },
  {
    ...COMMON,
    questionNo: 5,
    question: "পশ্চিমবঙ্গের রাজধানী কোনটি?",
    options: ["শিলিগুড়ি", "দুর্গাপুর", "কলকাতা", "হাওড়া"],
    correctIndex: 2,
    explanation: "পশ্চিমবঙ্গের রাজধানী কলকাতা।",
  },
];
