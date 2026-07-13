export {};

// 숫자형 enum
enum Role {
  ADMIN = 10, // 10 할당
  USER, // 11 할당(자동)
  GUEST, // 12 할당(자동)
}

// 문자열 enum
enum Language {
  korean = "ko",
  english = "en",
  japanese = "jp",
}

const user1 = {
  name: "이정환",
  role: Role.ADMIN, // 10
  language: Language.korean, // "ko"
};

const user2 = {
  name: "홍길동",
  role: Role.USER, // 11
  language: Language.english,
};

const user3 = {
  name: "아무개",
  role: Role.GUEST, // 12
  language: Language.japanese,
};
