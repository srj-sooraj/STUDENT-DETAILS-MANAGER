window.addEventListener("DOMContentLoaded", () => {
  const editBtn = document.getElementById("editBtn");
  const saveBtn = document.getElementById("saveBtn");
  const deleteBtn = document.getElementById("deleteBtn"); 
  const allStudents = JSON.parse(localStorage.getItem("students")) || [];
  let student = JSON.parse(localStorage.getItem("selectedStudent"));

  if (!student) return;

 
  editBtn.addEventListener("click", () => {
    editBtn.style.display = "none";
    saveBtn.style.display = "inline-block";

    document.getElementById("name").innerHTML = `<input id="edit-name" value="${student.name}">`;
    document.getElementById("age").innerHTML = `<input id="edit-age" value="${student.age}">`;
    document.getElementById("dob").innerHTML = `<input id="edit-dob" value="${student.dob}">`;
    document.getElementById("email").innerHTML = `<input id="edit-email" value="${student.email}">`;
    document.getElementById("address").innerHTML = `<input id="edit-address" value="${student.address}">`;
    document.getElementById("city").innerHTML = `<input id="edit-city" value="${student.city}">`;
    document.getElementById("phone").innerHTML = `<input id="edit-phone" value="${student.phone}">`;
    document.getElementById("course").innerHTML = `<input id="edit-course" value="${student.course}">`;
    document.getElementById("reg").innerHTML = `<input id="edit-reg" value="${student.reg}" readonly>`;
  });

 
  saveBtn.addEventListener("click", () => {
    const updated = {
      ...student,
      name: document.getElementById("edit-name").value,
      age: document.getElementById("edit-age").value,
      dob: document.getElementById("edit-dob").value,
      email: document.getElementById("edit-email").value,
      address: document.getElementById("edit-address").value,
      city: document.getElementById("edit-city").value,
      phone: document.getElementById("edit-phone").value,
      course: document.getElementById("edit-course").value,
      reg: document.getElementById("edit-reg").value
    };

    const index = allStudents.findIndex(s => s.reg === student.reg);
    if (index !== -1) {
      allStudents[index] = updated;
      localStorage.setItem("students", JSON.stringify(allStudents));
    }

    localStorage.setItem("selectedStudent", JSON.stringify(updated));

    alert(" Student details updated successfully!");
    location.reload();
  });

  deleteBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete this student?")) {
      const updatedList = allStudents.filter(s => s.reg !== student.reg);
      localStorage.setItem("students", JSON.stringify(updatedList));
      localStorage.removeItem("selectedStudent");

      alert(" Student deleted successfully!");
      window.location.href = "index1.html"; 
    }
  });
});
