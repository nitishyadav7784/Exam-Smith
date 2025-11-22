export enum Difficulty {
  Easy = "Easy",
  Medium = "Medium",
  Hard = "Hard",
  Expert = "Expert"
}

export enum QuestionType {
  MCQ = "Multiple Choice",
  TrueFalse = "True/False",
  ShortAnswer = "Short Answer",
  Essay = "Essay/Long Answer",
  FillInBlank = "Fill in the Blank"
}

export enum Language {
  English = "English",
  Hindi = "Hindi",
  Bilingual = "Bilingual (English + Hindi)"
}

export interface Question {
  id: number;
  text: string;
  type: string;
  marks: number;
  options?: string[]; // For MCQs
  answerKey?: string; // Optional answer for teacher's reference
}

export interface ExamSection {
  title: string;
  instructions?: string;
  questions: Question[];
}

export interface QuestionPaper {
  title: string;
  subject: string;
  grade: string;
  totalMarks: number;
  timeAllowedMinutes: number;
  instructions: string[];
  sections: ExamSection[];
}

export interface GenerationConfig {
  topic: string;
  subject: string;
  grade: string;
  difficulty: Difficulty;
  questionCount: number;
  selectedTypes: QuestionType[];
  includeAnswerKey: boolean;
  language: Language;
}