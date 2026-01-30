window.addEventListener("DOMContentLoaded", () => {
  const student = JSON.parse(localStorage.getItem("selectedStudent"));
  const allStudents = JSON.parse(localStorage.getItem("students")) || [];

  if (!student) {
    document.body.innerHTML = "<h2>No student selected!</h2>";
    return;
  }

  document.getElementById("photo").src = student.photo || "https://via.placeholder.com/150";
  document.getElementById("name").textContent = student.name;
  document.getElementById("age").textContent = student.age;
  document.getElementById("dob").textContent = student.dob;
  document.getElementById("email").textContent = student.email;
  document.getElementById("address").textContent = student.address;
  document.getElementById("city").textContent = student.city;
  document.getElementById("phone").textContent = student.phone;
  document.getElementById("course").textContent = student.course;
  document.getElementById("reg").textContent = student.reg;

});

function handleBackClick(){
  localStorage.removeItem('selectedStudent')
  window.location.href = 'index1.html'
}