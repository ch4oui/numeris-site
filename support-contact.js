// Keep the address out of plain HTML and reveal it only after a user action.
const supportAddress = String.fromCharCode(
  115, 97, 109, 105, 45, 99, 104, 97, 111, 117, 105, 64,
  104, 111, 116, 109, 97, 105, 108, 46, 99, 111, 109,
);

document.querySelectorAll("[data-email-reveal]").forEach((button) => {
  button.addEventListener("click", () => {
    const link = document.createElement("a");
    link.className = "email-link";
    link.href = `mailto:${supportAddress}`;
    link.textContent = supportAddress;
    button.replaceWith(link);
    link.focus();
  }, { once: true });
});
