export interface Word {
  question: string;
  answer: string;
  interval: number;
  repetition: number;
  efactor: number;
}

export interface Language {
  name: string;
  code: string;
  words: Word[];
}

export interface User {
  username: string;
}