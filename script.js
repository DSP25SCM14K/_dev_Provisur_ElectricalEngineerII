const typedText = document.querySelector("#typed-text");
const typedPhrases = [
  "PLC sequences that are easy to commission and diagnose",
  "servo motion paths tuned with kinematic intent",
  "Industrial PC HMIs that make machine state visible",
  "IIOT telemetry that turns sensor events into action",
  "C/C++ control paths that keep high-speed equipment precise"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function tickTypedText() {
  if (!typedText) return;
  const phrase = typedPhrases[phraseIndex];
  typedText.textContent = phrase.slice(0, charIndex);

  if (!deleting && charIndex < phrase.length) {
    charIndex += 1;
    setTimeout(tickTypedText, 42);
    return;
  }

  if (!deleting && charIndex === phrase.length) {
    deleting = true;
    setTimeout(tickTypedText, 1450);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(tickTypedText, 22);
    return;
  }

  deleting = false;
  phraseIndex = (phraseIndex + 1) % typedPhrases.length;
  setTimeout(tickTypedText, 320);
}

tickTypedText();

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix ?? "";
    const duration = 1100;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      element.textContent = target % 1 === 0 ? Math.round(value).toString() : value.toFixed(2);
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toString() + suffix;
      }
    }

    requestAnimationFrame(update);
    observer.unobserve(element);
  });
}, { threshold: 0.5 });

counters.forEach((counter) => counterObserver.observe(counter));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const filters = document.querySelectorAll(".filter-button");
const projects = document.querySelectorAll(".project-card");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projects.forEach((project) => {
      const tags = project.dataset.tags.split(" ");
      const visible = filter === "all" || tags.includes(filter);
      project.hidden = !visible;
    });
  });
});
