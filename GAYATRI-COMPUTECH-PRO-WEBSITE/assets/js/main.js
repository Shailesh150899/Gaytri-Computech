// Gallery modal preview
document.addEventListener("click", function (e) {
  const a = e.target.closest("a.gallery-item");
  if (!a) return;
  const img = a.getAttribute("data-img");
  const modalImg = document.getElementById("modalImg");
  if (modalImg && img) modalImg.src = img;
});

// Home lead form -> WhatsApp
const leadForm = document.getElementById("leadForm");
if (leadForm) {
  leadForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const fd = new FormData(leadForm);
    const name = (fd.get("name") || "").toString().trim();
    const phone = (fd.get("phone") || "").toString().trim();
    const service = (fd.get("service") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();

    const text =
      `Hi Gayatri Computech,%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Service: ${encodeURIComponent(service)}%0A` +
      `Message: ${encodeURIComponent(message)}`;

    window.open(`https://wa.me/919998716812?text=${text}`, "_blank", "noopener");
    leadForm.reset();
  });
}

// Contact page form -> WhatsApp
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const fd = new FormData(contactForm);
    const name = (fd.get("name") || "").toString().trim();
    const phone = (fd.get("phone") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();

    const text =
      `Hi Gayatri Computech,%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Message: ${encodeURIComponent(message)}`;

    window.open(`https://wa.me/919998716812?text=${text}`, "_blank", "noopener");
    contactForm.reset();
  });
}
