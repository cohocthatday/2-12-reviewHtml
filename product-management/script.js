console.log("script loaded");

// Lắng nghe sự kiện submit, sử dụng addEventListener
const form = document.getElementById("productForm");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("price");
const productList = document.getElementById("productList");

console.log(productList, "productList");

form.addEventListener("submit", (event) => {
  // Ngăn chặn hành vi mặc định của form (tải lại trang)
  event.preventDefault();
  // Lấy giá trị từ các trường input
  const name = productName.value.trim();
  const price = productPrice.value.trim();

  //   console.log("Product Name:", name);
  //   console.log("Product Price:", price);
  // Tạo phần tử và nối vào Table
  const row = document.createElement("tr");
  row.innerHTML = `
     <td></td>
     <td>${name}</td>
     <td>${price}</td>
     <td><button class="delete-btn">Xoá</button></td>
 `;
  row.querySelector(".delete-btn").addEventListener("click", () => {
    row.remove();
  });
  productList.appendChild(row);
  updateIndex();
  // Xoá trắng các trường input sau khi thêm
  productName.value = "";
  productPrice.value = "";
});

// Update số thứ tự
const updateIndex = () => {
  // ...: spread operator = chuyển NodeList thành Array
  [...productList.querySelectorAll("tr")].forEach((row, index) => {
    row.children[0].innerHTML = `<b>${index + 1}</b>`;
  });
};
