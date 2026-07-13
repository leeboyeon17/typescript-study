export {};

// unknown 타입 (전체 집합)
let a1: unknown = 1; // number -> unknown
let b1: unknown = "hello"; // string -> unknown
let c1: unknown = true; // boolean -> unknown
let d1: unknown = null; // null -> unknown
let e1: unknown = undefined; // undefined -> unknown
let f1: unknown = []; // Array -> unknown
let g1: unknown = {}; // Object -> unknown
let h1: unknown = () => {}; // Function -> unknown

let unknownValue: unknown;

// never 타입 (공집합 타입)
function errorFunc(): never {
  throw new Error();
}

declare let neverVar: never;

let a2: number = neverVar; // never -> number
let b2: string = neverVar; // never -> string
let c2: boolean = neverVar; // never -> boolean
let d2: null = neverVar; // never -> null
let e2: undefined = neverVar; // never -> undefined
let f2: [] = neverVar; // never -> Array
let g2: {} = neverVar; // never -> Object

// void 타입
function noReturnFunc(): void {
  console.log("hi");
}

function noReturnFuncA(): void {
  return undefined;
}

function noReturnFuncB(): void {
  return;
}

function noReturnFuncC(): void {}

let voidVar: void;
voidVar = undefined; // undefined -> void (ok)
voidVar = neverVar; // never -> void (ok)

// any 타입 (치트키)
let anyValue: any;

let num: number = anyValue; // any -> number (다운 캐스트)
let str: string = anyValue; // any -> string (다운 캐스트)
let bool: boolean = anyValue; // any -> boolean (다운 캐스트)

anyValue = num; // number -> any (업 캐스트)
anyValue = str; // string -> any (업 캐스트)
anyValue = bool; // boolean -> any (업 캐스트)
