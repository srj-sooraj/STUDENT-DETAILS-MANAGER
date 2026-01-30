const studentDetails = [
  { id: "name", name: "Name", placeholder: "Name", type: "text" },
  { id: "age", name: "Age", placeholder: "Age", type: "text" },
  { id: "DoB", name: "DOB", placeholder: "Date of birth", type: "date" },
  { id: "email", name: "Email", placeholder: "Email", type: "text" },
  { id: "Address", name: "Address", placeholder: "Address", type: "text" },
  { id: "city", name: "City", placeholder: "City", type: "text" },
  { id: "phone", name: "Phone.No", placeholder: "Phone number", type: "number" },
  { id: "course", name: "Course", placeholder: "Course", type: "text" },
  { id: "Reg", name: "Reg.no", placeholder: "Reg.no", type: "number" },
  { id: "photo", name: "Photo", placeholder: "Upload Photo", type: "file" },
  { id: "Submit", name: "Submit", placeholder: "Submit", type: "submit" }
];

let base64Image = "";

function setInput() {
  let str = ``;
  studentDetails.forEach(field => {
    if (field.type === "submit") {
      str += `
        <div class="submitbtn">
          <button id="${field.id}" type="${field.type}">${field.placeholder}</button>
        </div>`;
    } else {
      str += `
        <div>
          <label for="${field.id}">${field.placeholder}</label>
          <input name="${field.name}" id="${field.id}" placeholder="${field.placeholder}" type="${field.type}" required>
        </div>`;
    }
  });

  document.getElementById("form").innerHTML = str;

  
  document.getElementById("photo").addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function () {
        base64Image = reader.result;
      };
      reader.readAsDataURL(file);
    }
  });

  
  document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      photo: base64Image || "",
      name: document.getElementById("name").value,
      age: document.getElementById("age").value,
      dob: document.getElementById("DoB").value,
      email: document.getElementById("email").value,
      address: document.getElementById("Address").value,
      city: document.getElementById("city").value,
      phone: document.getElementById("phone").value,
      course: document.getElementById("course").value,
      reg: document.getElementById("Reg").value
    };

   
    const students = JSON.parse(localStorage.getItem("students")) || [];

  
    students.push(data);

    localStorage.setItem("students", JSON.stringify(students));

    alert("Student details added successfully!");
    window.location.href = "index1.html";
  });
}

setInput();
