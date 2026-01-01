// Resume
document.querySelector(".btn").addEventListener("click", (e) => {
    e.preventDefault();
    window.open("Kivinshi_Patel_Resume.pdf", "_blank");
});

// GitHub
document.querySelector(".fa-github").parentElement.addEventListener("click", (e) => {
    e.preventDefault();
    window.open("https://github.com/Kivinshi29", "_blank");
});

// LinkedIn
document.querySelector(".fa-linkedin-in").parentElement.addEventListener("click", (e) => {
    e.preventDefault();
    window.open("https://linkedin.com/in/gec-bharuch-comp-dte-kivinshi-patel", "_blank");
});

// ===============================
// SCROLL SLIDE ANIMATION
// ===============================

const slideElements = document.querySelectorAll(
    ".slide-left, .slide-right, .slide-up"
);

const slideObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.2
    }
);

slideElements.forEach(el => slideObserver.observe(el));
