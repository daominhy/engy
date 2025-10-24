// FIX: Define and export all necessary types for the application.

export interface DialogueLine {
  speaker: string;
  line: string;
}

export interface Conversation {
  id: number;
  title: string;
  dialogue: DialogueLine[];
}

export interface ListeningPracticeVocabulary {
  word: string;
  definition: string;
}

export interface ListeningPractice {
  id: number;
  title: string;
  content: string;
  vocabulary: ListeningPracticeVocabulary[];
}

export interface Phrase {
  vietnamese: string;
  english: string;
}

export interface PhraseGroup {
  id: number;
  category: string;
  phrases: Phrase[];
}

export interface VocabularyWord {
  id: number;
  word: string;
  definition: string;
  pronunciation?: string;
}
