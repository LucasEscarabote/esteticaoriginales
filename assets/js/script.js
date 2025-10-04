// FILE: assets/js/script.js

document.addEventListener("DOMContentLoaded", () => {
  // =======================================================
  // 1. Menu Mobile e Smooth Scroll
  // =======================================================
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

  // Toggle Menu Mobile
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // Fechar menu mobile e fazer smooth scroll ao clicar em um link
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      // Se for um link mobile, fecha o menu
      if (!mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
      }

      // Garante o smooth scroll para todos os links internos
      e.preventDefault();
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          // Obtém a altura do header fixo para calcular o offset
          const headerHeight =
            document.getElementById("main-header").offsetHeight;
          const offsetTop = targetElement.offsetTop - headerHeight;

          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // =======================================================
  // 2. Lightbox (Modal de Visualização da Galeria)
  // =======================================================
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightboxClose = document.getElementById("lightbox-close");

  galleryItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const imageUrl = item.getAttribute("href");

      lightboxImage.setAttribute("src", imageUrl);
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex"); // Mostra o lightbox
      document.body.style.overflow = "hidden"; // Evita scroll do fundo
    });
  });

  // Fechar Lightbox ao clicar no botão 'X' ou no fundo
  const closeLightbox = () => {
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
    document.body.style.overflow = ""; // Restaura o scroll
  };

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    // Fecha somente se clicar diretamente no fundo (não na imagem)
    if (e.target.id === "lightbox") {
      closeLightbox();
    }
  });

  // Fechar Lightbox com a tecla ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });

  // =======================================================
  // 3. Lazy Loading (Carregamento Preguiçoso)
  // Usando Intersection Observer para maior performance
  // =======================================================

  // Verifica se o navegador suporta Intersection Observer
  if ("IntersectionObserver" in window) {
    const lazyLoadImages = document.querySelectorAll("img.lazy-load");

    const observerOptions = {
      root: null, // viewport
      rootMargin: "0px 0px 200px 0px", // Carrega 200px antes de entrar na tela
      threshold: 0.01,
    };

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const image = entry.target;
          const src = image.getAttribute("data-src");

          if (src) {
            image.src = src; // Move o caminho de data-src para src
            image.removeAttribute("data-src"); // Opcional, remove o atributo para limpeza
          }

          observer.unobserve(image); // Para de observar a imagem
        }
      });
    }, observerOptions);

    lazyLoadImages.forEach((img) => {
      imageObserver.observe(img);
    });
  } else {
    // Fallback simples para navegadores mais antigos (apenas move data-src para src)
    console.warn(
      "Intersection Observer não suportado. Usando fallback simples para Lazy Load."
    );
    const lazyLoadImages = document.querySelectorAll("img.lazy-load");
    lazyLoadImages.forEach((image) => {
      const src = image.getAttribute("data-src");
      if (src) {
        image.src = src;
        image.removeAttribute("data-src");
      }
    });
  }
});
