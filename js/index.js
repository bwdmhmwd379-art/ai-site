document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("tip-btn");
  const tipBox = document.getElementById("tip-box");

  if (!btn || !tipBox) return;

  btn.addEventListener("click", () => {
    tipBox.textContent =
      "ابدأ بأداة واحدة لمدة أسبوع، وقِس الوقت الذي وفّرته قبل إضافة أدوات أخرى.";
    tipBox.hidden = false;
  });
});
