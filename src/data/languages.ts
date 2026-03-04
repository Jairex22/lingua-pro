import type { Language } from "../types";

export const languages: Record<string, Language> = {
  english: {
    name: "English",
    code: "en-US",
    words: [
      {
        question: "Hola",
        answer: "Hello",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      },
      {
        question: "Gracias",
        answer: "Thank you",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  },

  spanish: {
    name: "Spanish",
    code: "es-ES",
    words: [
      {
        question: "Hello",
        answer: "Hola",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      },
      {
        question: "Thank you",
        answer: "Gracias",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  },

  french: {
    name: "French",
    code: "fr-FR",
    words: [
      {
        question: "Hello",
        answer: "Bonjour",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  },

  german: {
    name: "German",
    code: "de-DE",
    words: [
      {
        question: "Hello",
        answer: "Hallo",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  },

  italian: {
    name: "Italian",
    code: "it-IT",
    words: [
      {
        question: "Hello",
        answer: "Ciao",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  },

  portuguese: {
    name: "Portuguese",
    code: "pt-PT",
    words: [
      {
        question: "Hello",
        answer: "Olá",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  },

  japanese: {
    name: "Japanese",
    code: "ja-JP",
    words: [
      {
        question: "Hello",
        answer: "こんにちは",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  },

  korean: {
    name: "Korean",
    code: "ko-KR",
    words: [
      {
        question: "Hello",
        answer: "안녕하세요",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  },

  chinese: {
    name: "Chinese",
    code: "zh-CN",
    words: [
      {
        question: "Hello",
        answer: "你好",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  },

  russian: {
    name: "Russian",
    code: "ru-RU",
    words: [
      {
        question: "Hello",
        answer: "Привет",
        interval: 1,
        repetition: 0,
        efactor: 2.5
      }
    ]
  }
};