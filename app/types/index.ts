export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  subject: string;
  dueDate: string; // e.g., "2026-12-28"
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  known: boolean;
}

export interface Deck {
  id: string;
  title: string;
  subject: string;
  cards: Flashcard[];
  createdAt: string;
}