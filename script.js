// Apna 10-digit WhatsApp number yahan dalein (91 ke saath)
const myWhatsAppNumber = "919015364546";

// Service book karne ka function
function bookService(serviceName) {
  const message = "Namaste Nikhil ji, mujhe aapki agency se '" + serviceName + "' ke baare mein jankari chahiye.";
  
  // WhatsApp link taiyar karna
  const whatsappURL = "https://web.whatsapp.com//" + myWhatsAppNumber + "?text=" + encodeURIComponent(message);
  
  // Naye tab mein WhatsApp kholna
  window.open(whatsappURL, "_blank");
}

// Apni asli UPI ID aur WhatsApp Number (91 ke saath) yahan likhein
const MY_UPI_ID = "nikhilshukla@upi";
const MY_PAYEE_NAME = "Nikhil Shukla";
const MY_WHATSAPP = "919015364546";

let selectedService = "";
let selectedAmount = 0;

function openUPIPayment(serviceName, amount) {
  selectedService = serviceName;
  selectedAmount = amount;

  // Text update karein
  document.getElementById("upiServiceTitle").innerText = serviceName;
  document.getElementById("upiAmountText").innerText = "₹" + amount;
  document.getElementById("upiIdDisplay").innerText = MY_UPI_ID;

  // UPI payment intent string
  const upiString =
    "upi://pay?pa=" +
    encodeURIComponent(MY_UPI_ID) +
    "&pn=" +
    encodeURIComponent(MY_PAYEE_NAME) +
    "&am=" +
    amount +
    "&cu=INR&tn=" +
    encodeURIComponent(serviceName);

  // Mobile UPI app button link
  document.getElementById("upiAppLink").href = upiString;

  // QR Code image generate karein
  document.getElementById("upiQrImg").src =
    "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=" +
    encodeURIComponent(upiString);

  // Popup show karein
  document.getElementById("upiModal").style.display = "flex";
}

function closeUPIPayment() {
  document.getElementById("upiModal").style.display = "none";
}

function copyUpiId() {
  navigator.clipboard.writeText(MY_UPI_ID).then(function () {
    alert("UPI ID copy ho gayi: " + MY_UPI_ID);
  });
}

function sendPaymentProof() {
  const text =
    "Namaste Nikhil ji, maine '" +
    selectedService +
    "' (₹" +
    selectedAmount +
    ") ke liye UPI payment kar diya hai. Screenshot bhej raha/rahi hoon.";
  const url =
    "https://web.whatsapp.com//" + MY_WHATSAPP + "?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

// Popup ke bahar click karne par band karein
window.addEventListener("click", function (e) {
  const modal = document.getElementById("upiModal");
  if (e.target === modal) {
    closeUPIPayment();
  }
});
