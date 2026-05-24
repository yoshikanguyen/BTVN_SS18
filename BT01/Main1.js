// SS18_BT01_Nguyễn Bình Lam Nghi

console.log("Bài 1:");

let person = {
  name: "Abby",
  age: 18,
  address: "HCM",
  phone: "0123456789"
};

console.log("Name: ", person.name);
console.log("Age: ", person.age);
console.log("Address: ", person.address);
console.log("Phone: ", person.phone);

console.log("-------------------");


console.log("Bài 2:");

let student = {
  id: 1,
  name: "Nguyễn Văn A",
  gender: "nam",
  age: 20,
  mark: 8
};

let newStudents = {
  id: 2,
  name: "Nguyễn Thị B",
  gender: "nữ",
  age: 22,
  mark: 10
};

let students = [];

students.push(student);
students.push(newStudents);

console.log(students);

console.log("-------------------");


console.log("Bài 3:");

let max = students[0];

for (let i=1; i < students.length; i++) {
  if (students[i].mark > max.mark) {
    max = students[i];
  }
};

console.log("Học sinh có điểm cao nhất:");
console.log(max.id);
console.log(max.name);
console.log(max.gender);
console.log(max.age);
console.log(max.mark);

console.log("-------------------");