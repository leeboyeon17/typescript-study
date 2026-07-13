export {};

// 기본 타입 좁히기 (typeof 타입 가드)
type Person = {
  name: string;
  age: number;
};

function func(value: number | string | Date | null | Person) {
  if (typeof value === "number") {
    console.log(value.toFixed());
  } else if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else if (value instanceof Date) {
    // instanceof 타입가드
    console.log(value.getTime());
  } else if (value && "age" in value) {
    // in 타입가드
    console.log(`${value.name}은 ${value.age}살 입니다`);
  }
}
