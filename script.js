
var modeBtn = document.getElementById("mode");
modeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        modeBtn.innerHTML = '<i class="fa-solid fa-moon  text-dark"></i>';

    } else {
        modeBtn.innerHTML = '<i class="fa-solid fa-sun  text-light "></i>' ;
    }
});
// .........................................
const words = ["Web Developer", "Designer", "Sondos"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
function typing() {
  const text = document.getElementById("text");
  const word = words[wordIndex];
  if (!isDeleting) {
    text.innerHTML = word.substring(0, charIndex + 1);
    charIndex++;
  } else {
    text.innerHTML = word.substring(0, charIndex - 1);
    charIndex--;
  }
  if (!isDeleting && charIndex === word.length) {
    setTimeout(() => isDeleting = true, 1000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }
  setTimeout(typing, 150);
}
typing();
///..............................................................................
function submitForm(event) {
    var name = document.getElementById('Name').value;
    var email = document.getElementById('Email1').value;
    var phone = document.getElementById('Phone').value;
    var subject = document.getElementById('Subject').value;
    var message = document.getElementById('Message').value;
    if (name === "" || email === "" || phone === "" || subject === "" || message === "") {
        alert("Please fill out all fields in the form.");
        return false;
    }
    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        alert("Please enter a valid email address.");
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}
// ...........................................