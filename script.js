document.addEventListener("DOMContentLoaded", () => {
  const tabs = [...document.querySelectorAll(".menu-tab")];
  const menuCards = [...document.querySelectorAll(".menu-card")];

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      const category = tab.dataset.category;
      menuCards.forEach((card) => {
        card.hidden = card.dataset.category !== category;
      });
    });
  });

  document.querySelectorAll(".cat-card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.classList.toggle("flipped");
      }
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".lightbox-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const image = trigger.querySelector("img");
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.classList.contains("lightbox-close")) closeLightbox();
  });
  document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  const form = document.getElementById("reservation-form");
  const feedback = document.getElementById("form-feedback");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.className = "form-feedback";
    const data = new FormData(form);
    const date = data.get("date");
    const time = data.get("time");
    const guests = data.get("guests");
    const name = data.get("name")?.trim();
    const phone = data.get("phone")?.trim();

    if (!date || !time || !guests || !name || !phone) {
      feedback.textContent = "請完整填寫日期、時段、人數、姓名與聯絡電話。";
      return;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(`${date}T00:00:00`);
    if (selectedDate < today) {
      feedback.textContent = "預約日期不可早於今日。";
      return;
    }
    if (!/^09\d{8}$/.test(phone.replace(/[-\s]/g, ""))) {
      feedback.textContent = "請輸入有效的手機號碼（09 開頭共 10 碼）。";
      return;
    }
    feedback.classList.add("success");
    feedback.textContent = `預約已送出！${name}，我們已收到 ${date} ${time}、${guests} 人的據點請求。`;
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById("nav-links")?.classList.remove("open");
    });
  });

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("nav-links");
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  const particleContainer = document.getElementById("clover-particles");
  const createParticle = () => {
    if (!particleContainer) return;
    const particle = document.createElement("span");
    particle.className = `clover-particle${Math.random() > .45 ? "" : " dark"}`;
    particle.textContent = "☘";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.fontSize = `${10 + Math.random() * 12}px`;
    particle.style.animationDuration = `${7 + Math.random() * 7}s`;
    particle.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
    particleContainer.appendChild(particle);
    particle.addEventListener("animationend", () => particle.remove());
  };
  for (let i = 0; i < 22; i += 1) {
    setTimeout(createParticle, i * 180);
  }
  setInterval(createParticle, 900);
});
