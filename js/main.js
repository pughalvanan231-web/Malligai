/* ===== MENU DATA ===== */
const menuData = {
  breakfast: [
    {
      name: "Idli (2 pcs)",
      desc: "Soft, steamed rice cakes served with sambar & chutney.",
      price: "₹60",
      img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80",
    },
    {
      name: "Dosa",
      desc: "Crispy golden dosa with potato filling, sambar & chutney.",
      price: "₹80",
      img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&q=80",
    },
    {
      name: "Vada (2 pcs)",
      desc: "Crispy lentil donuts served with sambar & chutney.",
      price: "₹50",
      img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&q=80",
    },
    {
      name: "Pongal",
      desc: "Comforting rice & lentil dish tempered with pepper & ghee.",
      price: "₹90",
      img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&q=80",
    },
    {
      name: "Upma",
      desc: "Savory semolina with vegetables and mild spices.",
      price: "₹70",
      img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&q=80",
    },
    {
      name: "Poori Masala",
      desc: "Fluffy fried bread with spiced potato curry.",
      price: "₹85",
      img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&q=80",
    },
  ],
  lunch: [
    {
      name: "Veg Meals",
      desc: "Traditional South Indian meal on banana leaf with unlimited servings.",
      price: "₹220",
      img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
    },
    {
      name: "Chicken Meals",
      desc: "Non-veg thali with chicken curry, sides & dessert.",
      price: "₹280",
      img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
    },
    {
      name: "Fish Curry Rice",
      desc: "Tangy fish curry served with steamed rice.",
      price: "₹260",
      img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
    },
    {
      name: "Sambar Rice",
      desc: "Classic South Indian comfort meal with ghee.",
      price: "₹150",
      img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
    },
    {
      name: "Curd Rice",
      desc: "Cool yogurt rice tempered with mustard & curry leaves.",
      price: "₹120",
      img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
    },
    {
      name: "Lemon Rice",
      desc: "Tangy lemon rice with peanuts & curry leaves.",
      price: "₹130",
      img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
    },
  ],
  dinner: [
    {
      name: "Chicken Chettinad",
      desc: "Spicy, aromatic Chettinad chicken curry.",
      price: "₹320",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80",
    },
    {
      name: "Mutton Pepper Fry",
      desc: "Tender mutton with cracked pepper & spices.",
      price: "₹380",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80",
    },
    {
      name: "Prawn Masala",
      desc: "Succulent prawns in coconut-based masala.",
      price: "₹350",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80",
    },
    {
      name: "Naan & Paneer",
      desc: "Butter naan with creamy paneer butter masala.",
      price: "₹280",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80",
    },
    {
      name: "Veg Biriyani",
      desc: "Fragrant veg biriyani with raita.",
      price: "₹200",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80",
    },
    {
      name: "Parotta Salna",
      desc: "Flaky layered parotta with spicy gravy.",
      price: "₹120",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80",
    },
  ],
  biriyani: [
    {
      name: "Chicken Biriyani",
      desc: "Fragrant basmati rice with tender spiced chicken.",
      price: "₹280",
      img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
    },
    {
      name: "Mutton Biriyani",
      desc: "Rich biriyani with slow-cooked succulent mutton.",
      price: "₹350",
      img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80",
    },
    {
      name: "Egg Biriyani",
      desc: "Aromatic biriyani with spiced boiled eggs.",
      price: "₹200",
      img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
    },
    {
      name: "Fish Biriyani",
      desc: "Special biriyani with marinated fish chunks.",
      price: "₹320",
      img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
    },
    {
      name: "Prawn Biriyani",
      desc: "Premium biriyani with succulent prawns.",
      price: "₹350",
      img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
    },
    {
      name: "Veg Biriyani",
      desc: "Garden-fresh vegetables in fragrant spice mix.",
      price: "₹200",
      img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
    },
  ],
  chinese: [
    {
      name: "Gobi Manchurian",
      desc: "Crispy cauliflower tossed in spicy soy sauce.",
      price: "₹180",
      img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80",
    },
    {
      name: "Chilli Chicken",
      desc: "Boneless chicken in spicy, tangy chilli sauce.",
      price: "₹240",
      img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80",
    },
    {
      name: "Fried Rice",
      desc: "Wok-tossed rice with vegetables & egg.",
      price: "₹180",
      img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80",
    },
    {
      name: "Noodles",
      desc: "Stir-fried noodles with vegetables.",
      price: "₹170",
      img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80",
    },
    {
      name: "Schezwan Chicken",
      desc: "Spicy schezwan-style chicken preparation.",
      price: "₹260",
      img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80",
    },
    {
      name: "Manchow Soup",
      desc: "Hot & sour soup with crispy noodles.",
      price: "₹120",
      img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80",
    },
  ],
  beverages: [
    {
      name: "Filter Coffee",
      desc: "Traditional South Indian filter coffee.",
      price: "₹50",
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
    },
    {
      name: "Fresh Lime Soda",
      desc: "Refreshing lime soda (sweet/salt).",
      price: "₹60",
      img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80",
    },
    {
      name: "Mango Lassi",
      desc: "Creamy yogurt drink blended with mango.",
      price: "₹90",
      img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80",
    },
    {
      name: "Buttermilk",
      desc: "Spiced buttermilk with curry leaves.",
      price: "₹40",
      img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80",
    },
    {
      name: "Fresh Juice",
      desc: "Seasonal fresh fruit juice.",
      price: "₹120",
      img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80",
    },
    {
      name: "Tea",
      desc: "Masala chai or regular tea.",
      price: "₹30",
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
    },
  ],
  desserts: [
    {
      name: "Gulab Jamun (3 pcs)",
      desc: "Deep-fried milk dumplings in rose syrup.",
      price: "₹80",
      img: "https://images.unsplash.com/photo-1505253304499-671c8fb3f12d?w=400&q=80",
    },
    {
      name: "Rasmalai",
      desc: "Soft paneer discs in sweetened saffron milk.",
      price: "₹120",
      img: "https://images.unsplash.com/photo-1505253304499-671c8fb3f12d?w=400&q=80",
    },
    {
      name: "Payasam",
      desc: "Creamy rice kheer with nuts & cardamom.",
      price: "₹90",
      img: "https://images.unsplash.com/photo-1505253304499-671c8fb3f12d?w=400&q=80",
    },
    {
      name: "Ice Cream",
      desc: "Vanilla, chocolate, or mango ice cream.",
      price: "₹70",
      img: "https://images.unsplash.com/photo-1505253304499-671c8fb3f12d?w=400&q=80",
    },
    {
      name: "Jigarthanda",
      desc: "Famous Madurai cold milk dessert drink.",
      price: "₹100",
      img: "https://images.unsplash.com/photo-1505253304499-671c8fb3f12d?w=400&q=80",
    },
    {
      name: "Fruit Salad",
      desc: "Fresh seasonal fruits with ice cream.",
      price: "₹110",
      img: "https://images.unsplash.com/photo-1505253304499-671c8fb3f12d?w=400&q=80",
    },
  ],
};

/* ===== REVIEW DATA ===== */
const reviews = [
  {
    name: "Priya Sharma",
    text: "Absolutely divine! The biriyani at Malligai is the best I've had outside of home. The ambiance is elegant and the service is impeccable.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    text: "A gem in Chennai! Their ghee roast dosa is legendary. The restaurant has a wonderful atmosphere perfect for family dinners.",
    rating: 5,
  },
  {
    name: "Ananya Patel",
    text: "Malligai never disappoints. The veg meals on banana leaf take me back to my childhood. Truly authentic flavours!",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    text: "We celebrated our anniversary here. The staff went above and beyond to make it special. Food was outstanding, especially the Chettinad chicken.",
    rating: 5,
  },
  {
    name: "Lakshmi Nair",
    text: "The fusion of tradition and modernity at Malligai is perfect. From the decor to the presentation, everything exudes class. A must-visit!",
    rating: 5,
  },
];

/* ===== DOM READY ===== */
document.addEventListener("DOMContentLoaded", () => {
  /* ---- LOADER ---- */
  window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
      loader.classList.add("fade-out");
    }, 800);
  });

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById("navbar");
  const scrollTopBtn = document.getElementById("scroll-top");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle("scrolled", scrollY > 60);
    scrollTopBtn.classList.toggle("visible", scrollY > 400);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---- HAMBURGER MENU ---- */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileClose = document.getElementById("mobile-close");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  function toggleMenu() {
    const isOpen = mobileMenu.classList.contains("translate-x-0");
    mobileMenu.classList.toggle("translate-x-0");
    mobileMenu.classList.toggle("translate-x-full");
    hamburger.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", !isOpen);
    mobileMenu.setAttribute("aria-hidden", isOpen);
    document.body.style.overflow = isOpen ? "" : "hidden";
  }

  hamburger.addEventListener("click", toggleMenu);
  mobileClose.addEventListener("click", toggleMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      toggleMenu();
    });
  });

  /* ---- MENU TABS ---- */
  const menuTabs = document.querySelectorAll(".menu-tab");
  const menuGrid = document.getElementById("menu-grid");
  let currentCategory = "breakfast";

  function loadMenuItems(category) {
    const items = menuData[category] || [];
    menuGrid.innerHTML = items
      .map(
        (item, idx) => `
      <div class="menu-card reveal" style="transition-delay: ${idx * 0.05}s">
        <div class="h-48 overflow-hidden">
          <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover" loading="lazy">
        </div>
        <div class="card-content">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-playfair font-bold text-warm text-lg">${item.name}</h3>
            <span class="card-price">${item.price}</span>
          </div>
          <p class="text-warm/50 text-sm leading-relaxed">${item.desc}</p>
        </div>
      </div>
    `,
      )
      .join("");

    // Re-trigger scroll reveal for new items
    setTimeout(() => {
      document.querySelectorAll("#menu-grid .reveal").forEach((el) => {
        el.classList.add("visible");
      });
    }, 100);
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const category = tab.dataset.category;
      if (category === currentCategory) return;

      menuTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      currentCategory = category;

      // Fade out, then load
      menuGrid.style.opacity = "0";
      menuGrid.style.transform = "translateY(20px)";
      menuGrid.style.transition = "all 0.3s ease";

      setTimeout(() => {
        loadMenuItems(category);
        menuGrid.style.opacity = "1";
        menuGrid.style.transform = "translateY(0)";
      }, 300);
    });
  });

  // Load initial menu
  loadMenuItems("breakfast");

  /* ---- COUNTER ANIMATION ---- */
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    const counters = document.querySelectorAll(".counter");
    counters.forEach((counter) => {
      const target = parseInt(counter.dataset.target);
      const duration = 1500;
      const startTime = performance.now();

      const formatNumber = (num) => {
        if (target >= 1000) {
          if (num < 1000) return Math.round(num / 100) / 10 + "K+";
          return Math.round(num / 1000) + "K+";
        }
        return Math.round(num).toString();
      };

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * target;

        counter.textContent = formatNumber(current);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    });
  }

  /* ---- SCROLL REVEAL ---- */
  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right",
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // Trigger counters when about section is revealed
          if (entry.target.closest("#about") && !countersAnimated) {
            animateCounters();
          }
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Also observe menu card reveals
  const menuObserver = new MutationObserver(() => {
    document.querySelectorAll("#menu-grid .reveal").forEach((el) => {
      revealObserver.observe(el);
    });
  });
  menuObserver.observe(menuGrid, { childList: true });

  /* ---- REVIEW CAROUSEL ---- */
  const reviewTrack = document.getElementById("review-track");
  const reviewDots = document.getElementById("review-dots");
  const prevBtn = document.getElementById("review-prev");
  const nextBtn = document.getElementById("review-next");
  let currentReview = 0;
  let reviewInterval;

  function buildReviews() {
    reviewTrack.innerHTML = reviews
      .map(
        (review) => `
      <div class="review-card">
        <div class="stars mb-4" aria-label="${review.rating} out of 5 stars">
          ${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}
        </div>
        <blockquote class="text-warm/80 italic leading-relaxed">
          "${review.text}"
        </blockquote>
        <div class="mt-6 pt-6 border-t border-white/5">
          <p class="text-warm font-semibold">${review.name}</p>
          <p class="text-gold text-sm">Verified Guest</p>
        </div>
      </div>
    `,
      )
      .join("");

    reviewDots.innerHTML = reviews
      .map(
        (_, i) =>
          `<button class="dot ${i === 0 ? "active" : ""}" data-index="${i}" aria-label="Go to review ${i + 1}"></button>`,
      )
      .join("");
  }

  function goToReview(index) {
    if (index < 0) index = reviews.length - 1;
    if (index >= reviews.length) index = 0;
    currentReview = index;
    reviewTrack.style.transform = `translateX(-${currentReview * 100}%)`;
    document.querySelectorAll(".dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentReview);
    });
  }

  function nextReview() {
    goToReview(currentReview + 1);
  }
  function prevReview() {
    goToReview(currentReview - 1);
  }

  function startAutoSlide() {
    stopAutoSlide();
    reviewInterval = setInterval(nextReview, 5000);
  }

  function stopAutoSlide() {
    if (reviewInterval) {
      clearInterval(reviewInterval);
      reviewInterval = null;
    }
  }

  buildReviews();
  startAutoSlide();

  nextBtn.addEventListener("click", () => {
    nextReview();
    startAutoSlide();
  });
  prevBtn.addEventListener("click", () => {
    prevReview();
    startAutoSlide();
  });

  reviewDots.addEventListener("click", (e) => {
    const dot = e.target.closest(".dot");
    if (dot) {
      goToReview(parseInt(dot.dataset.index));
      startAutoSlide();
    }
  });

  // Pause on hover
  const carouselContainer = document.querySelector("#review-carousel");
  carouselContainer.addEventListener("mouseenter", stopAutoSlide);
  carouselContainer.addEventListener("mouseleave", startAutoSlide);

  /* ---- GALLERY LIGHTBOX ---- */
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.style.overflow = "hidden";
    });

    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        item.click();
      }
    });

    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", "View full image");
  });

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---- RESERVATION FORM ---- */
  const form = document.getElementById("reservation-form");
  const successToast = document.getElementById("success-toast");
  let toastTimeout;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    const name = document.getElementById("res-name");
    const phone = document.getElementById("res-phone");
    const email = document.getElementById("res-email");
    const date = document.getElementById("res-date");
    const time = document.getElementById("res-time");
    const guests = document.getElementById("res-guests");

    // Reset errors
    document
      .querySelectorAll(".error-msg")
      .forEach((el) => el.classList.add("hidden"));
    document
      .querySelectorAll(".form-group input, .form-group select")
      .forEach((el) => el.classList.remove("error"));

    function showError(inputId) {
      const input = document.getElementById(inputId);
      input.classList.add("error");
      const errorMsg = input.parentElement.querySelector(".error-msg");
      if (errorMsg) errorMsg.classList.remove("hidden");
      isValid = false;
    }

    if (!name.value.trim()) showError("res-name");
    if (!phone.value.trim() || phone.value.length < 10) showError("res-phone");
    if (!email.value.trim() || !email.value.includes("@"))
      showError("res-email");
    if (!date.value) showError("res-date");
    if (!time.value) showError("res-time");
    if (!guests.value) showError("res-guests");

    if (isValid) {
      // Show success
      clearTimeout(toastTimeout);
      successToast.classList.add("show");
      toastTimeout = setTimeout(() => {
        successToast.classList.remove("show");
      }, 5000);

      form.reset();
    }
  });

  // Real-time validation on blur
  document
    .querySelectorAll("#reservation-form input, #reservation-form select")
    .forEach((input) => {
      input.addEventListener("blur", () => {
        if (input.value.trim()) {
          input.classList.remove("error");
          const errorMsg = input.parentElement.querySelector(".error-msg");
          if (errorMsg) errorMsg.classList.add("hidden");
        }
      });
    });

  /* ---- SMOOTH NAV LINK ACTIVE ---- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 150;
      if (window.scrollY >= top) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.style.color =
        link.getAttribute("href") === `#${current}` ? "#D4AF37" : "";
    });
  });

  console.log("Malligai Restaurant — Authentic South Indian Flavours");
});
