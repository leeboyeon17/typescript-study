export {};

// any 타입
let anyVar: any = 10;
anyVar = "hello";
anyVar = true;
anyVar = {};

anyVar.toUpperCase();
anyVar.toFixed();
anyVar.a;

let num: number = 10;
num = anyVar; // any는 어떤 타입에도 할당 가능

// unknown 타입
let unknownVar: unknown;

unknownVar = "";
unknownVar = 1;
unknownVar = () => {};

if (typeof unknownVar === "number") {
  unknownVar * 2; // 타입 좁히기 이후에는 number처럼 취급 가능
}
