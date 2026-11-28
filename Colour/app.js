
/* ENTER YOUR WHATSAPP NUMBER BELOW.
   India example: 919876543210
   Use your own number. Do not use + or spaces.
*/

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const books = [
  {
    title: "Book 1: Product Manish",
    description: "Preview all 10 pages of this book.",
    file: "product%20manish.pdf"
  },
  {
    title: "Book 2: Product Manish 2",
    description: "Preview all 10 pages of this book.",
    file: "product%20manish%202.pdf"
  }
];

const viewer = document.getElementById("pdf-viewer");
const title = document.getElementById("current-book-title");
const description = document.getElementById("current-book-description");
const openPdf = document.querySelector(".pdf-open");

const tabs = document.querySelectorAll(".tab");

function showBook(index) {

  const book = books[index];

  if (!book) return;

  viewer.src = book.file + "#toolbar=1&navpanes=1&view=FitH";

  viewer.title = book.title + " complete PDF preview";

  title.textContent = book.title;

  description.textContent = book.description;

  openPdf.href = book.file;

  tabs.forEach((tab, tabIndex) => {

    const active = tabIndex === index;

    tab.classList.toggle("active", active);

    tab.setAttribute("aria-selected", String(active));

  });
}

tabs.forEach((tab) => {

  tab.addEventListener("click", () => {

    showBook(Number(tab.dataset.book));

  });

});

const message = encodeURIComponent(
  "Hello, I am interested in purchasing your drawing and colouring books."
);

const numberIsSet =
  /^\d{10,15}$/.test(WHATSAPP_NUMBER) &&
  !WHATSAPP_NUMBER.includes("X");

const whatsappUrl = numberIsSet
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
  : "https://wa.me/?text=" + message;

document.querySelectorAll(".whatsapp-link").forEach((link) => {

  link.href = whatsappUrl;

  link.addEventListener("click", (event) => {

    if (!numberIsSet) {

      event.preventDefault();

      alert(
        "Please add your WhatsApp number in script.js first. Use country code and digits only."
      );

    }

  });

});

showBook(0);
