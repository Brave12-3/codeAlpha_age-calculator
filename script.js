const ageForm = document.getElementById("ageForm");
const dobInput = document.getElementById("dob");
const resultDiv = document.getElementById("result");

// Restrict future dates
const today = new Date();
const yyyy = today.getFullYear();
let mm = today.getMonth() + 1;
let dd = today.getDate();
if (mm < 10) mm = '0' + mm;
if (dd < 10) dd = '0' + dd;
dobInput.setAttribute('max', `${yyyy}-${mm}-${dd}`);

ageForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const dob = new Date(dobInput.value);
  const today = new Date();

  if (dob > today || isNaN(dob)) {
    resultDiv.innerText = "Please enter a valid date.";
    return;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  resultDiv.innerText = `Your Age: ${years} Years, ${months} Months, ${days} Days`;
});
