const nameStudent = document.getElementById("nameStudent");
const ageStudent = document.getElementById("ageStudent");
const interestStudent = document.getElementById("interest");
const form = document.getElementById("managerStudentForm");
const list = document.getElementById("studentList");

let editStudent = null;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameValue = nameStudent.value.trim();
  const ageValue = ageStudent.value.trim();
  const interestValue = interestStudent.value.trim();

  if (!nameValue || !ageValue || !interestValue) return;

  if (editStudent) {
    editStudent.querySelector(".student-name").textContent = nameValue;
    editStudent.querySelector(".student-age").textContent = ageValue;
    editStudent.querySelector(".student-interest").textContent = interestValue;
    editStudent = null;
    nameStudent.value = "";
    ageStudent.value = "";
    interestStudent.value = "";
    return;
  }

  const tr = document.createElement("tr");
  tr.innerHTML = `
    
    <td class="student-name">${nameValue}</td>
    <td class="student-age">${ageValue}</td>
    <td class="student-interest">${interestValue}</td>
    <td>
        <button class="delete">Xoá</button>
        <button class="edit">Sửa</button>
    </td>
    `;

  const deleteBtn = tr.querySelector(".delete");
  const editBtn = tr.querySelector(".edit");

  deleteBtn.addEventListener("click", () => {
    tr.remove();
  });

  editBtn.addEventListener("click", () => {
    nameStudent.value = tr.querySelector(".student-name").textContent;
    ageStudent.value = tr.querySelector(".student-age").textContent;
    interestStudent.value = tr.querySelector(".student-interest").textContent;
    nameStudent.focus();
    editStudent = tr;
  });

  list.appendChild(tr);

  nameStudent.value = "";
  ageStudent.value = "";
  interestStudent.value = "";
  nameStudent.focus();
});
