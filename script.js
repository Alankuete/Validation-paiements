const methods = [
  { name: "Orange Money", color: "#ff6900", key: "orange" },
  { name: "TMoney", color: "#ffd400", key: "tmoney" },
  { name: "Moov Money", color: "#00c900", key: "moov" },
  { name: "Wave Money", color: "#0868c9", key: "wave" },
  { name: "Airtel Money", color: "#f40000", key: "airtel" }
];

const homePage = document.getElementById("homePage");
const formPage = document.getElementById("formPage");
const paymentList = document.getElementById("paymentList");
const formTitle = document.getElementById("formTitle");
const paymentForm = document.getElementById("paymentForm");
const result = document.getElementById("result");
let selectedMethod = null;

methods.forEach((method) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `payment-choice ${method.key}`;
  button.style.backgroundColor = method.color;
  button.innerHTML = '<span class="wallet-icon" aria-hidden="true"></span><span></span>';
  button.querySelector("span:last-child").textContent = method.name;
  button.addEventListener("click", () => openForm(method));
  paymentList.appendChild(button);
});

function openForm(method) {
  selectedMethod = method;
  formTitle.textContent = `Paiement via ${method.name}`;
  document.querySelector(".receive-button").style.backgroundColor = method.color;
  homePage.classList.add("hidden");
  formPage.classList.remove("hidden");
  result.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function goBack() {
  formPage.classList.add("hidden");
  homePage.classList.remove("hidden");
  paymentForm.reset();
  result.classList.add("hidden");
  selectedMethod = null;
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.getElementById("backButton").addEventListener("click", goBack);

paymentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!paymentForm.reportValidity()) return;
  // Démonstration locale : aucune donnée n'est envoyée, stockée ou traitée.
  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  paymentForm.reset();
});
