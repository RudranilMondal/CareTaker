const planPricing = {
  basic: { label: "Basic", monthly: 999 },
  standard: { label: "Standard", monthly: 1799 },
  premium: { label: "Premium", monthly: 2999 },
};

const trackingRecords = {
  "CTK-2048": {
    campus: "Delhi University North Campus",
    plan: "Standard",
    status: "Stored safely at our Delhi hub",
    updates: [
      "Pickup completed from hostel gate",
      "Items photographed and barcoded",
      "Ready for return scheduling",
    ],
  },
  "CTK-1189": {
    campus: "Christ University Bengaluru",
    plan: "Basic",
    status: "Pickup scheduled for tomorrow, 2 PM to 5 PM",
    updates: [
      "Booking confirmed",
      "Driver assigned",
      "Inventory verification pending",
    ],
  },
  "CTK-9931": {
    campus: "SRM University Chennai",
    plan: "Premium",
    status: "Return delivery in transit",
    updates: [
      "Storage completed for 3 months",
      "Return slot approved",
      "Driver is on the way to campus",
    ],
  },
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const revealItems = document.querySelectorAll(".reveal");
const planSelect = document.getElementById("plan-select");
const durationSelect = document.getElementById("duration-select");
const campusSelect = document.getElementById("campus-select");
const estimateTotal = document.getElementById("estimate-total");
const estimateNote = document.getElementById("estimate-note");
const bookingForm = document.getElementById("booking-form");
const bookingSuccess = document.getElementById("booking-success");
const trackingForm = document.getElementById("tracking-form");
const trackingResult = document.getElementById("tracking-result");
const faqQuestions = document.querySelectorAll(".faq-question");

const updateEstimate = () => {
  const selectedPlan = planPricing[planSelect.value];
  const months = Number(durationSelect.value);
  const total = selectedPlan.monthly * months;

  estimateTotal.textContent = formatCurrency(total);
  estimateNote.textContent = `${selectedPlan.label} plan for ${months} month${
    months > 1 ? "s" : ""
  } at ${campusSelect.value}, including pickup and return support.`;
};

const handleBookingSubmit = (event) => {
  event.preventDefault();

  const formData = new FormData(bookingForm);
  const name = formData.get("name");
  const campus = formData.get("campus");
  const plan = planPricing[formData.get("plan")];
  const months = Number(formData.get("duration"));

  bookingSuccess.style.display = "block";
  bookingSuccess.textContent = `${name}, your ${plan.label.toLowerCase()} storage request for ${campus} is ready. We will confirm your ${months}-month pickup slot shortly.`;
  bookingForm.reset();
  planSelect.value = "standard";
  durationSelect.value = "2";
  campusSelect.value = "Delhi University North Campus";
  updateEstimate();
};

const handleTrackingSubmit = (event) => {
  event.preventDefault();
  const formData = new FormData(trackingForm);
  const id = String(formData.get("trackingId") || "")
    .trim()
    .toUpperCase();

  const record = trackingRecords[id];
  if (!record) {
    trackingResult.innerHTML = `
      <strong>No matching tracking ID yet</strong>
      <p>Try <code>CTK-2048</code>, <code>CTK-1189</code>, or <code>CTK-9931</code> to preview the tracking experience.</p>
    `;
    return;
  }

  trackingResult.innerHTML = `
    <strong>${record.status}</strong>
    <p>${record.plan} plan for ${record.campus}</p>
    <ul>${record.updates.map((update) => `<li>${update}</li>`).join("")}</ul>
  `;
};

const toggleFaq = (button) => {
  const faqItem = button.closest(".faq-item");
  const answer = faqItem.querySelector(".faq-answer");
  const isOpen = faqItem.classList.contains("is-open");

  faqQuestions.forEach((question) => {
    const item = question.closest(".faq-item");
    const currentAnswer = item.querySelector(".faq-answer");
    item.classList.remove("is-open");
    question.setAttribute("aria-expanded", "false");
    currentAnswer.style.maxHeight = "0px";
  });

  if (!isOpen) {
    faqItem.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    answer.style.maxHeight = `${answer.scrollHeight}px`;
  }
};

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteHeader.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "Close" : "Menu";
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 40, 220)}ms`;
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

planSelect.addEventListener("change", updateEstimate);
durationSelect.addEventListener("change", updateEstimate);
campusSelect.addEventListener("change", updateEstimate);
bookingForm.addEventListener("submit", handleBookingSubmit);
trackingForm.addEventListener("submit", handleTrackingSubmit);
faqQuestions.forEach((question) => {
  question.addEventListener("click", () => toggleFaq(question));
});

updateEstimate();
