//kiểu dữ liệu
//kiểu primitive value: string, number, boolean, null, undefined
// array (mảng): mảng số number[]
let number: number = 10;
const hoTen: string = "Nguyễn Văn A";
console.log(number, hoTen);

//enum: tập hợp các biến là hằng số => giúp code dễ đọc, quản lý
enum Role {
  ADMIN = "ADMIN",
  USER = "USER",
  GUEST = "GUEST",
}

const user: Role = Role.USER;
console.log(user);

enum Direction {
  UP = 1,
  DOWN = 2,
  LEFT = 3,
  RIGHT = 4,
}

const direction: Direction = Direction.DOWN;
console.log(direction);

//union: kiểu cho phép biến hoặc tham số có nhiều kiểu dữ liệu
let id: string | number = 13123;
console.log(id);

//type alias: tạo kiểu dữ liệu mới
//công thức chung: type tênType = kiểu dữ liệu
type MyType = string | number;
let maSV: MyType = "123";
console.log(maSV);
maSV = 456;
console.log(maSV);

//hàm cơ bản
function hello(name: string) {
  console.log("Hello:", name);
}
//hàm có giá trị trả về
//công thức chung: function tenHam(thamSo: kiểu dữ liệu): kiểu dữ liệu trả về {thực hiện logic}
function sum(a: number, b: number): number {
  //thực hiện logic
  const tinhTong: number = a + b;
  return tinhTong;
}

//hàm không có giá trị trả về
//công thức chung: function tenHam(thamSo: kiểu dữ liệu): void {}

//arrow function
//công thức chung: const tenHam = (thamSo: kiểu dữ liệu): kiểu dữ liệu trả về => {thực hiện logic}
const tinhTong = (c: number, d: number): number => {
  //thực hiện logic
  return c + d;
};

//functional type: khai báo kiểu cho hàm
type MyFunction = (thamSo1: number, thamSo2: number) => number;
const sub: MyFunction = (e, f) => {
  return e - f;
};

// => type alias: có thể chứa nhiều kiểu dữ liệu: primitive value, union, enum, functional type, object, array
type Status = "active" | "inactive" | "pending";
type Product = {
  id: number;
  name: string;
  price: number;
};

const phone: Product = {
  id: 1,
  name: "Iphone 17",
  price: 2000,
};

//interface: tạo kiểu dữ liệu mới => thường dùng cho object
interface Student {
  id: number;
  name: string;
  age: number;
  address: string;
}

const student1: Student = {
  id: 1,
  name: "Nguyễn Văn A",
  age: 18,
  address: "TPHCM",
};
//kế thừa trong interface: extends
interface NhanVien {
  id: number;
  name: string;
}

interface GiamDoc extends NhanVien {
  salary: number;
}

const giamDoc: GiamDoc = {
  id: 1,
  name: "Nguyễn Văn A",
  salary: 3000,
};

//decleration merging: tạo ra kiểu dữ liệu mới từ nhiều interface
interface BankAccount {
  id: number;
  name: string;
}

interface BankAccount {
  balance: number;
}

const bankAccount: BankAccount = {
  id: 1,
  name: "Nguyễn Văn A",
  balance: 1000,
};
