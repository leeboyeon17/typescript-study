export {};

// object로 정의하기
let userObj: object = {
  id: 1,
  name: "이정환",
};

// 객체 리터럴 타입
let user: {
  id: number;
  name: string;
} = {
  id: 1,
  name: "이정환",
};

user.id;

// 복습: 강아지 객체
let dog: {
  name: string;
  color: string;
} = {
  name: "돌돌이",
  color: "brown",
};

// 선택적 프로퍼티(Optional Property)
let userOptional: {
  id?: number;
  name: string;
} = {
  id: 1,
  name: "이정환",
};

userOptional = {
  name: "홍길동",
};

// 읽기전용 프로퍼티(Readonly Property)
let userReadonly: {
  id?: number;
  readonly name: string;
} = {
  id: 1,
  name: "이정환",
};
