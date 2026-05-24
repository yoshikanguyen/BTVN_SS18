// SS18_BT01_Nguyễn Bình Lam Nghi


// console.log("Bài 1:");
// let products = [
//   {id: 1, name: "Milk", count: 100},
//   {id: 2, name: "Orange", count: 100},
//   {id: 3, name: "Butter", count: 100},
// ];

// console.log("Product ban đầu");
// console.log(products);

// let newProducts = {id: 4, name: "Carrot", count: 80};

// products.push(newProducts);

// console.log("Sau khi thêm product");
// console.log(products);

// let del = products.findIndex(item => item.id === 2);
// products.splice(del,1);

// console.log("Sau khi xóa product");
// console.log(products);

// let id3 = products.find(item => item.id === 3);
// if (id3) {id3.count = 0};

// console.log("Cập nhật số lượng ID3");
// console.log(products);

// console.log("Tìm Butter");
// let butter = "Butter";
// let findProduct = products.find(item => item.name === butter);

// if (findProduct) {
//   console.log("Id: ", findProduct.id);
//   console.log("Name: ",findProduct.name);
//   console.log("Count: ", findProduct.count);
// } else {
//   console.log("Không có dữ liệu bạn tìm kiếm");
// }


// console.log("-------------------");


console.log("Bài 2:");

let course = [
  {
    id: 1,
    name: "HTML",
    complete: "false",
  },
  {
    id: 2,
    name: "CSS",
    complete: "false",
  },
  {
    id: 3,
    name: "Basic od JS",
    complete: "false",
  },
  {
    id: 4,
    name: "Node package Manager (npm)",
    complete: "false",
  },
  {
    id: 5,
    name: "Git",
    complete: "false",
  },
];

while (true) {
  let userInput = prompt("Hãy nhập C/R/U/D/E").toUpperCase();

  if (userInput === "C") {
    let name = prompt("Hãy nhập tên khóa học mới");
    let complete = prompt("Hãy nhập trạng thái khóa học");
    let newCourse = {
      id: Math.random(),
      name: name,
      complete: complete,
    };
    course.push(newCourse);
    console.log("Bạn đã chọn C: Thêm khóa học mới");
    console.log(newCourse);
    break;

  } else if (userInput === "R") {

    console.log("Bạn đã chọn R: Xem danh sách khóa học");
    console.log(course);
    break;

  } else if (userInput === "U") {
    let idUpdate = +prompt("Hãy nhập id khóa học bạn muốn cập nhật");
    let userUpdate = course.findIndex(item => item.id === idUpdate);
    if (userUpdate !== -1) {
      let name = prompt("Hãy nhập tên mới");
      let complete = prompt("Hãy nhập trạng thái mới");
      course[userUpdate].name = name;
      course[userUpdate].complete = complete;
    } else {
      alert(`Khóa học không tồn tại`);
    }

    console.log("Cập nhật khóa học");
    console.log(course);
    break;

  } else if (userInput === "D") {
    let idDel = +prompt("Hãy nhập id khóa học bạn muốn xóa");
    let userDel = course.findIndex(item => item.id === idDel);
    if (userDel !== -1) {
      course.splice(idDel -1, 1);
    } else {
      alert(`Khóa học không tồn tại`);
    }
    console.log(`Khóa học ${idDel} đã bị xóa`);
    console.log(course);
    break;

  } else if (userInput === "E") {
    console.log("Cảm ơn bạn đã đến với Rikkei Academy");
    break;

  } else {
    alert("Bạn nhập không đúng. Vui lòng nhập lại");
  };
}




console.log("-------------------");