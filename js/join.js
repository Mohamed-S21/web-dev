// join.js: checks the membership form on join.html and shows a thank-you box.
// Nothing is sent to a server: the site has no backend yet.

// I look for the elements once, at the top, and reuse them in the functions.
const form = document.querySelector("#joinForm");
const errorText = document.querySelector("#error");
const successBox = document.querySelector("#success");
const thanksTitle = document.querySelector("#thanks");
const summaryList = document.querySelector("#summary");
const againButton = document.querySelector("#againButton");
const nextStep = document.querySelector("#nextStep");

// The official club registration page on MyDAUST, the DAUST student platform.
const myDaustUrl = "https://mydaust.daust.org/student/affairs/clubs";

// The four radio buttons in an array, so find() can give me the ticked one.
const interestButtons = [
  document.querySelector("#interest-entrepreneurship"),
  document.querySelector("#interest-tech"),
  document.querySelector("#interest-design"),
  document.querySelector("#interest-communication")
];

// Reads every field and returns all the answers in one object.
// trim() removes the spaces at the start and the end, so "   " counts as empty.
function readForm() {
  // find() returns undefined when no radio button is ticked.
  const chosenInterest = interestButtons.find((button) => button.checked);
  let interest = "";
  if (chosenInterest !== undefined) {
    interest = chosenInterest.value;
  }

  return {
    name: document.querySelector("#name").value.trim(),
    email: document.querySelector("#email").value.trim(),
    major: document.querySelector("#major").value,
    year: document.querySelector("#year").value,
    interest: interest,
    motivation: document.querySelector("#motivation").value.trim(),
    agreed: document.querySelector("#agree").checked
  };
}

// Checks the answers in order and returns the message for the FIRST problem.
// Returns an empty string "" when everything is correct.
function findError(answers) {
  if (answers.name === "") {
    return "Please enter your full name.";
  }
  if (answers.email.includes("@") === false) {
    return "Please enter a valid email address (it must contain @).";
  }
  if (answers.major === "") {
    return "Please choose your major.";
  }
  if (answers.year === "") {
    return "Please choose your year.";
  }
  if (answers.interest === "") {
    return "Please choose an area of interest.";
  }
  if (answers.motivation.length < 20) {
    return `Please write at least 20 characters about your motivation (you wrote ${answers.motivation.length}).`;
  }
  if (answers.agreed === false) {
    return "Please tick the box to agree to take part respectfully.";
  }
  return "";
}

// Returns the first word of the full name: "Awa Diop" gives "Awa".
// split(" ") cuts the name at each space into an array, [0] is the first part.
function getFirstName(fullName) {
  return fullName.split(" ")[0];
}

// Adds one line like "Major: Business" to the summary list.
function addSummaryLine(label, value) {
  const line = document.createElement("li");
  line.textContent = `${label}: ${value}`;
  summaryList.append(line);
}

// Hides the form and shows the thank-you box with a summary of the answers.
// Everything uses textContent, so what the user typed is shown as plain text.
function showSuccess(answers) {
  thanksTitle.textContent = `Thank you, ${getFirstName(answers.name)}!`;

  // Empty the summary first, in case someone sends the form a second time.
  summaryList.textContent = "";
  addSummaryLine("Name", answers.name);
  addSummaryLine("Email", answers.email);
  addSummaryLine("Major", answers.major);
  addSummaryLine("Year", answers.year);
  addSummaryLine("Area of interest", answers.interest);
  addSummaryLine("Motivation", answers.motivation);

  // Last step: our form is not the official registration, MyDAUST is.
  // Empty the box first, so a second answer does not add a second link.
  nextStep.textContent = "";

  const lastStep = document.createElement("p");
  lastStep.textContent = "Last step: register officially on MyDAUST.";

  const link = document.createElement("a");
  link.href = myDaustUrl;
  link.textContent = "Register on MyDAUST";
  link.target = "_blank"; // opens MyDAUST in a new tab
  link.classList.add("button", "button-secondary");

  nextStep.append(lastStep, link);

  form.classList.add("hidden");
  successBox.classList.remove("hidden");
}

// Runs when the user clicks "Join the club".
form.addEventListener("submit", (event) => {
  // Without this, the browser would reload the page and we would lose everything.
  event.preventDefault();

  const answers = readForm();
  const error = findError(answers);

  if (error !== "") {
    errorText.textContent = error;
  } else {
    errorText.textContent = "";
    showSuccess(answers);
  }
});

// "Submit another response": empty the form and show it again.
againButton.addEventListener("click", () => {
  form.reset();
  successBox.classList.add("hidden");
  form.classList.remove("hidden");
});
