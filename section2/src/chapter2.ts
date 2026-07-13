export {};

// 배열 타입 정의 방법
let numArr: number[] = [1, 2, 3];
let strArr: string[] = ["hello", "im", "winterlood"];
let boolArr: Array<boolean> = [true, false, true];

// 다양한 타입 요소를 갖는 배열 타입 정의하기
let multiArr: (number | string)[] = [1, "hello"];

// 다차원 배열 타입 정의하기
let doubleArr: number[][] = [
  [1, 2, 3],
  [4, 5],
];

// 튜플
let tup1: [number, number] = [1, 2];
let tup2: [number, string, boolean] = [1, "hello", true];

// 튜플은 결국 배열이다 (push로 길이 제약 우회 가능)
tup1.push(1);
tup1.push(1);
tup1.push(1);
tup1.push(1);

// 튜플을 왜 쓰는걸까?
const users: [string, number][] = [
  ["이정환", 1],
  ["이아무개", 2],
  ["김아무개", 3],
  ["박아무개", 4],
];
