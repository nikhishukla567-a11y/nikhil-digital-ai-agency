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

document.addEventListener("DOMContentLoaded", function () {
  const paidCheckbox = document.getElementById("qrPaymentDoneCheckbox");
  const directLink = document.getElementById("notesDirectLink");
  const downloadBtn = document.getElementById("notesDownloadActionBtn");
  const statusNote = document.getElementById("pdfStatusNote");

  // Yahan apna asli Google Drive view/share link daalein
  const PDF_URL = "https://drive.google.com/file/d/1S4_EHXFzHrXj23AsynKKq1qtGPCf4WJI/view?usp=drivesdk"
  
  function updatePdfAccess(isUnlocked) {
    const controls = [directLink, downloadBtn];

    controls.forEach(function (el) {
      if (!el) return;
      if (isUnlocked) {
        el.classList.remove("is-locked");
        el.removeAttribute("aria-disabled");
        el.setAttribute("href", PDF_URL);
      } else {
        el.classList.add("is-locked");
        el.setAttribute("aria-disabled", "true");
        el.removeAttribute("href");
      }
    });

    if (statusNote) {
      statusNote.textContent = isUnlocked
        ? "Active: Ab aap PDF Link open kar sakte hain ya Download PDF button se file download kar sakte hain."
        : "Locked: QR payment ke baad upar checkbox tick karein, tab Link aur Download Button active honge.";
    }
  }

  // Page load hote hi link aur download button locked rakhein
  updatePdfAccess(false);

  if (paidCheckbox) {
    paidCheckbox.addEventListener("change", function () {
      updatePdfAccess(paidCheckbox.checked);
    });
  }

  // Extra safety: agar kisi tarah locked state mein click event aaye to rok dein
  [directLink, downloadBtn].forEach(function (el) {
    if (!el) return;
    el.addEventListener("click", function (event) {
      if (!paidCheckbox || !paidCheckbox.checked) {
        event.preventDefault();
        updatePdfAccess(false);
      }
    });
  });
});

// Popup ke bahar click karne par band karein
window.addEventListener("click", function (e) {
  const modal = document.getElementById("upiModal");
  if (e.target === modal) {
    closeUPIPayment();
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const paidCheckbox = document.getElementById("qrPaymentDoneCheckbox");
  const directLink = document.getElementById("notesDirectLink");
  const downloadBtn = document.getElementById("notesDownloadActionBtn");
  const statusNote = document.getElementById("pdfStatusNote");

  // Yahan apna asli Google Drive view/share link daalein
  const PDF_URL = "https://drive.google.com/file/d/1S4_EHXFzHrXj23AsynKKq1qtGPCf4WJI/view?usp=drivesdk"
  
  function updatePdfAccess(isUnlocked) {
    const controls = [directLink, downloadBtn];

    controls.forEach(function (el) {
      if (!el) return;
      if (isUnlocked) {
        el.classList.remove("is-locked");
        el.removeAttribute("aria-disabled");
        el.setAttribute("href", PDF_URL);
      } else {
        el.classList.add("is-locked");
        el.setAttribute("aria-disabled", "true");
        el.removeAttribute("href");
      }
    });

    if (statusNote) {
      statusNote.textContent = isUnlocked
        ? "Active: Ab aap PDF Link open kar sakte hain ya Download PDF button se file download kar sakte hain."
        : "Locked: QR payment ke baad upar checkbox tick karein, tab Link aur Download Button active honge.";
    }
  }

  // Page load hote hi link aur download button locked rakhein
  updatePdfAccess(false);

  if (paidCheckbox) {
    paidCheckbox.addEventListener("change", function () {
      updatePdfAccess(paidCheckbox.checked);
    });
  }

  // Extra safety: agar kisi tarah locked state mein click event aaye to rok dein
  [directLink, downloadBtn].forEach(function (el) {
    if (!el) return;
    el.addEventListener("click", function (event) {
      if (!paidCheckbox || !paidCheckbox.checked) {
        event.preventDefault();
        updatePdfAccess(false);
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const paidCheckbox = document.getElementById("qrPaymentDoneCheckbox");

  // MS-Excel Buttons
  const excelOpenBtn = document.getElementById("notesDirectLink");
  const excelDownloadBtn = document.getElementById("notesDownloadActionBtn");

  // MS-Word Buttons
  const wordOpenBtn = document.getElementById("wordDirectLink");
  const wordDownloadBtn = document.getElementById("wordDownloadActionBtn");

  const statusNote = document.getElementById("pdfStatusNote");

  // Yahan apni Google Drive File IDs dalein
  const EXCEL_FILE_ID = "1S4_EHXFzHrXj23AsynKKq1qtGPCf4WJI";
  const WORD_FILE_ID = "APNI_MS_WORD_PDF_FILE_ID_YAHAN_DALEIN";

  const excelOpenUrl = `https://drive.google.com/file/d/${EXCEL_FILE_ID}/view?usp=sharing`;
  const excelDownloadUrl = `https://drive.google.com/uc?export=download&id=${EXCEL_FILE_ID}`;

  const wordOpenUrl = `https://drive.google.com/file/d/${WORD_FILE_ID}/view?usp=sharing`;
  const wordDownloadUrl = `https://drive.google.com/uc?export=download&id=${WORD_FILE_ID}`;

  function setButtonState(btn, isUnlocked, url) {
    if (!btn) return;
    if (isUnlocked) {
      btn.classList.remove("is-locked");
      btn.removeAttribute("aria-disabled");
      btn.setAttribute("href", url);
    } else {
      btn.classList.add("is-locked");
      btn.setAttribute("aria-disabled", "true");
      btn.removeAttribute("href");
    }
  }

  function updatePdfAccess(isUnlocked) {
    setButtonState(excelOpenBtn, isUnlocked, excelOpenUrl);
    setButtonState(excelDownloadBtn, isUnlocked, excelDownloadUrl);
    setButtonState(wordOpenBtn, isUnlocked, wordOpenUrl);
    setButtonState(wordDownloadBtn, isUnlocked, wordDownloadUrl);

    if (statusNote) {
      statusNote.textContent = isUnlocked
        ? "Active: Ab aap MS-Excel aur MS-Word dono ke PDF open ya download kar sakte hain."
        : "Locked: QR payment ke baad upar checkbox tick karein, tab sabhi buttons active honge.";
    }
  }

  updatePdfAccess(false);

  if (paidCheckbox) {
    paidCheckbox.addEventListener("change", function () {
      updatePdfAccess(paidCheckbox.checked);
    });
  }

  const allButtons = [excelOpenBtn, excelDownloadBtn, wordOpenBtn, wordDownloadBtn];
  allButtons.forEach(function (el) {
    if (!el) return;
    el.addEventListener("click", function (event) {
      if (!paidCheckbox || !paidCheckbox.checked) {
        event.preventDefault();
        updatePdfAccess(false);
      }
    });
  });
});
