let form = document.getElementById("enquiryForm");
let message = document.getElementById("formMessage");
let popup;

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let number = document.getElementById("Number").value.trim();
  let email = document.getElementById("email").value.trim();
  let enquiry = document.getElementById("enquiry").value.trim();

  let invalidField = form.querySelector(":invalid");
  if (invalidField) {
    showPopup(invalidField.validationMessage);
    return;
  }

  if (number === "" || email === "" || enquiry === "") {
    showPopup("Please fill in all fields.");
    return;
  }

  if (!/^\d{8,15}$/.test(number)) {
    showPopup("Please enter a valid phone number (8 to 15 digits).");
    return;
  }
  if (enquiry.length < 10) {
    showPopup("Please write at least 10 characters in your enquiry.");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showPopup("Please enter a valid email address.");
    return;
  }

  showMessage("Enquiry submitted successfully! Redirecting...", "success");
  setTimeout(function () {
    form.submit(); // sends the form data to thank-you-page.html
  }, 1500);
});

function showPopup(text) {
  if (!popup) {
    popup = document.createElement("dialog");
    popup.className = "validation-popup";
    popup.setAttribute("aria-labelledby", "popupTitle");
    popup.innerHTML =
      '<h2 id="popupTitle">Form validation</h2><p></p><button type="button">OK</button>';
    popup.querySelector("button").addEventListener("click", function () {
      popup.close();
    });
    document.body.appendChild(popup);
  }

  popup.querySelector("p").textContent = text;
  popup.showModal();
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}