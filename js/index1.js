window.addEventListener("DOMContentLoaded", () => {
  const students = JSON.parse(localStorage.getItem("students")) || [];
  const cardsContainer = document.querySelector(".cards");

  if (students.length === 0) {
    cardsContainer.innerHTML = "<h3>No student data found</h3>";
    return;
  }

  students.forEach((student, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${student.photo || 'https://via.placeholder.com/100'}" alt="Profile Picture" class="photo">
      <h2>${student.name}</h2>
      <p><strong>Course:</strong> ${student.course}</p>
      <p><strong>Reg No:</strong> ${student.reg}</p>
    `;

    
    card.addEventListener("click", () => {
      localStorage.setItem("selectedStudent", JSON.stringify(student));
      window.location.href="profile.html";
    });

    cardsContainer.appendChild(card);
  });

});
  