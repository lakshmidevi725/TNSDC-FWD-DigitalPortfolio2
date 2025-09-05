document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  let name = document.getElementById("name").value.trim();

  let email = document.getElementById("email").value.trim();

  let message = document.getElementById("message").value.trim();

  let formMessage = document.getElementById("formMessage");

  if (name === "" || email === "") {

    formMessage.textContent = "⚠️ Please fill out all required fields.";

    formMessage.style.color = "red";

  } else {

    formMessage.textContent = "✅ Thank you! Your message has been sent.";

    formMessage.style.color = "green";

    document.getElementById("contactForm").reset();

  }

});