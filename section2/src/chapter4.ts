export {};

// 타입 별칭(Type Alias)
type User = {
  id: number;
  name: string;
  nickname: string;
  birth: string;
  bio: string;
  location: string;
};

let user: User = {
  id: 1,
  name: "이정환",
  nickname: "winterlood",
  birth: "1997.01.07",
  bio: "안녕하세요",
  location: "부천시",
};

let user2: User = {
  id: 2,
  name: "홍길동",
  nickname: "winterlood",
  birth: "1997.01.07",
  bio: "안녕하세요",
  location: "부천시",
};

// 다른 스코프에서는 동일한 이름의 타입 별칭 재사용 가능
function test() {
  type User = string;
  let name: User = "hello";
}

// 인덱스 시그니처(Index Signature)
type CountryCodes = {
  [key: string]: string;
};

let countryCodes: CountryCodes = {
  Korea: "ko",
  UnitedState: "us",
  UnitedKingdom: "uk",
  Brazil: "bz",
};

type CountryNumberCodes = {
  [key: string]: number;
  Korea: number;
};