//kiểu dữ liệu
//kiểu primitive value: string, number, boolean, null, undefined
// array (mảng): mảng số number[]
var number = 10;
var hoTen = "Nguyễn Văn A";
console.log(number, hoTen);
//enum: tập hợp các biến là hằng số => giúp code dễ đọc, quản lý
var Role;
(function (Role) {
    Role["ADMIN"] = "ADMIN";
    Role["USER"] = "USER";
    Role["GUEST"] = "GUEST";
})(Role || (Role = {}));
var user = Role.USER;
console.log(user);
var Direction;
(function (Direction) {
    Direction[Direction["UP"] = 1] = "UP";
    Direction[Direction["DOWN"] = 2] = "DOWN";
    Direction[Direction["LEFT"] = 3] = "LEFT";
    Direction[Direction["RIGHT"] = 4] = "RIGHT";
})(Direction || (Direction = {}));
var direction = Direction.DOWN;
console.log(direction);
//union: kiểu cho phép biến hoặc tham số có nhiều kiểu dữ liệu
var id = 13123;
console.log(id);
var maSV = "123";
console.log(maSV);
maSV = 456;
console.log(maSV);
//hàm cơ bản
function hello(name) {
    console.log("Hello:", name);
}
//hàm có giá trị trả về
//công thức chung: function tenHam(thamSo: kiểu dữ liệu): kiểu dữ liệu trả về {thực hiện logic}
function sum(a, b) {
    //thực hiện logic
    var tinhTong = a + b;
    return tinhTong;
}
//hàm không có giá trị trả về
//công thức chung: function tenHam(thamSo: kiểu dữ liệu): void {}
//arrow function
//công thức chung: const tenHam = (thamSo: kiểu dữ liệu): kiểu dữ liệu trả về => {thực hiện logic}
var tinhTong = function (c, d) {
    //thực hiện logic
    return c + d;
};
var sub = function (e, f) {
    return e - f;
};
var phone = {
    id: 1,
    name: "Iphone 17",
    price: 2000,
};
var student1 = {
    id: 1,
    name: "Nguyễn Văn A",
    age: 18,
    address: "TPHCM",
};
var giamDoc = {
    id: 1,
    name: "Nguyễn Văn A",
    salary: 3000,
};
var bankAccount = {
    id: 1,
    name: "Nguyễn Văn A",
    balance: 1000,
};
