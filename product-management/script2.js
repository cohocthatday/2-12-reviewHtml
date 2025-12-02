const students = [
  { name: "Alice", age: 20, grade: 10 },
  { name: "Bob", age: 22, grade: 20 },
  { name: "Charlie", age: 23, grade: 30 },
  { name: "David", age: 21, grade: 40 },
];

// 1. forEach - Lặp qua từng phần tử trong mảng
// const forEachTest = students.forEach((student) => {
//   return student.name;
// });
// 2. map - Tạo một mảng mới từ mảng ban đầu bằng cách áp dụng hàm cho từng phần tử
// const mapTest = students.map((student) => {
//   return student.name;
// });

// console.log(forEachTest);
// console.log(mapTest, "mapTest");

// 3. filter - Tạo một mảng mới chứa các phần tử thỏa mãn điều kiện
const filterStudents = students.filter(
  (student) => student.age >= 22 && student.grade >= 85
);
console.log(filterStudents, "filterStudents");

// 4. find - Tìm phần tử đầu tiên thỏa mãn điều kiện

const firstStudent = students.find((student) => student.age > 21);
console.log(firstStudent, "firstStudent");

// 5. reduce - Rút gọn mảng thành một giá trị duy nhất

const totalGrade = students.reduce((total, student) => {
  return total + student.grade;
}, 0);

console.log(totalGrade, "totalGrade");

// 6. some - Kiểm tra xem có ít nhất một phần tử thỏa mản điều kiện
const hasAdultStudent = students.some((student) => student.grade >= 20);
console.log(hasAdultStudent, "hasAdultStudent");

// 7. every - Kiểm tra xem tất cả các phần tử có thỏa mãn điều kiện

const allAdultStudents = students.every((student) => student.grade >= 10);
console.log(allAdultStudents, "allAdultStudents");

// Xử lý string - substring
const sampleString = "Hello, welcome to the world of JavaScript!";
console.log(
  sampleString.length > 20
    ? `${sampleString.substring(0, 20)}...`
    : sampleString
);

// Bất đồng bộ: async await
// Xử lý lỗi: try catch

// 8.Storage: localStorage: getItem, setItem, removeItem, clear

// Lưu trữ dữ liệu vào localStorage
localStorage.setItem("username", "Nguyen Van A");
localStorage.setItem("username_1", "Nguyen Van B");
console.log(localStorage.getItem("username"));
localStorage.removeItem("username_1");
localStorage.clear();
