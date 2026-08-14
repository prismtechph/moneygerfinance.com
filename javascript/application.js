const scriptURL = "https://script.google.com/macros/s/AKfycbykzC4q6tlJ63aASV3KzpW7Jc9IXrvY2UVKpFWW1Dz6ZyIJLFJlMQJb4VGYcgbvKQCj/exec";
// const proxyURL = "/netlify/functions/proxy";

document.addEventListener("DOMContentLoaded", () => {
  // Load dropdowns
   fetch(scriptURL + "?action=getDropdowns")
  //  fetch(proxyURL + "?action=getDropdowns")
    .then(res => res.json())
    .then(data => {
      console.log("Dropdown data received:", data);

      // Province
      let provinceSelect = document.getElementById("province");
      provinceSelect.innerHTML = "<option value=''>-- Select Province --</option>";
      data.Province.forEach(val => {
        let opt = document.createElement("option");
        opt.value = val;
        opt.textContent = val;
        provinceSelect.appendChild(opt);
      });

      // Town
      let townSelect = document.getElementById("town");
      townSelect.innerHTML = "<option value=''>-- Select Town --</option>";
      data.Town.forEach(val => {
        let opt = document.createElement("option");
        opt.value = val;
        opt.textContent = val;
        townSelect.appendChild(opt);
      });

      // Loan Terms
      let loanSelect = document.getElementById("loanTerms");
      loanSelect.innerHTML = "<option value=''>-- Select Term --</option>";
      data["Loan Terms"].forEach(val => {
        let opt = document.createElement("option");
        opt.value = val;
        opt.textContent = val + " months";
        loanSelect.appendChild(opt);
      });

      // Loan Type
      let typeSelect = document.getElementById("loantype");
      typeSelect.innerHTML = "<option value=''>-- Select Loan Type --</option>";
      data["Loan Type"].forEach(val => {
        let opt = document.createElement("option");
        opt.value = val;
        opt.textContent = val + " Loan";
        typeSelect.appendChild(opt);
      });
    })
    .catch(err => console.error("Dropdown fetch error:", err));
});

// Submit form
document.getElementById("loanForm").addEventListener("submit", e => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const data = {};

  formData.forEach((value, key) => {
    if (value instanceof File) {
      data[key] = value.name || ""; // store filename only
    } else {
      data[key] = value;
    }
  });

// fetch(scriptURL, {
// fetch(proxyURL, {
//    method: "POST",
//    body: JSON.stringify(data),
//    headers: { "Content-Type": "application/json" }
//  })
//
fetch(scriptURL, {
  method: "POST",
  body: new FormData(e.target) // ✅ sends as form-urlencoded
})
  .then(res => res.text())
  .then(msg => {
    alert("Application submitted successfully!");
    console.log("Server response:", msg);
    e.target.reset();
  })
  .catch(err => {
    console.error("Submission error:", err);
    alert("There was an error submitting your application.");
  });
});