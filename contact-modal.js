(() => {
  const contactLinks = [...document.querySelectorAll('a[href$="contact.html"]')];
  if (contactLinks.length === 0) return;

  const dialog = document.createElement("dialog");
  dialog.className = "contact-modal";
  dialog.setAttribute("aria-labelledby", "contactModalTitle");
  dialog.innerHTML = `
    <div class="contact-modal__header">
      <span id="contactModalTitle">เขียนข้อความปรึกษา</span>
      <button class="contact-modal__close" type="button" aria-label="ปิดหน้าต่าง">×</button>
    </div>
    <iframe class="contact-modal__frame" src="./contact.html?popup=1" title="แบบฟอร์มเขียนข้อความปรึกษา"></iframe>
  `;
  document.body.append(dialog);

  dialog.querySelector(".contact-modal__close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  contactLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (typeof dialog.showModal !== "function") return;
      event.preventDefault();
      dialog.showModal();
    });
  });
})();
