/**
 * Lógica do portfólio minimalista (Home 2x2 + Projeto + Sobre mim + Contato + Lightbox).
 * JavaScript puro compatível com file:// e GitHub Pages.
 */

(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) {
    return;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (typeof text === "string") {
      node.textContent = text;
    }
    return node;
  }

  function initShell(activeProjectId) {
    var perfil = data.perfil || {};
    var projetos = data.projetos || [];

    var sidebarBrand = document.getElementById("sidebar-brand");
    if (sidebarBrand && perfil.nome) {
      sidebarBrand.textContent = perfil.nome;
    }

    var footerCredit = document.getElementById("footer-credit");
    if (footerCredit) {
      footerCredit.textContent =
        (perfil.nome || "ronieri") +
        " · " +
        (perfil.localizacao || "Rio de Janeiro, RJ");
    }

    // Popula a lista de projetos tanto na sidebar desktop quanto no menu mobile
    var sidebarList = document.getElementById("sidebar-projects");
    var mobileList = document.getElementById("mobile-projects");

    [sidebarList, mobileList].forEach(function (container) {
      if (!container) {
        return;
      }
      container.innerHTML = "";
      projetos.forEach(function (proj) {
        var a = el("a", "nav-project-link", proj.titulo);
        a.href = "projeto.html?id=" + encodeURIComponent(proj.id);
        a.dataset.projectId = proj.id;
        if (activeProjectId && proj.id === activeProjectId) {
          a.setAttribute("aria-current", "page");
        }
        container.appendChild(a);
      });
    });

    // Menu mobile
    var toggle = document.getElementById("mobile-toggle");
    var menu = document.getElementById("mobile-menu");
    if (toggle && menu) {
      function setOpen(open) {
        menu.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      }

      toggle.addEventListener("click", function () {
        setOpen(!menu.classList.contains("is-open"));
      });

      menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setOpen(false);
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menu.classList.contains("is-open")) {
          setOpen(false);
          toggle.focus();
        }
      });
    }

    // Voltar ao topo
    var backToTop = document.getElementById("back-to-top");
    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function syncSidebarHighlight(projectId, active) {
    var sidebarList = document.getElementById("sidebar-projects");
    if (!sidebarList) {
      return;
    }
    sidebarList.querySelectorAll(".nav-project-link").forEach(function (link) {
      if (link.dataset.projectId === projectId) {
        link.classList.toggle("is-synced", active);
      }
    });
  }

  function renderHome() {
    initShell(null);

    var perfil = data.perfil || {};
    var tagline = document.getElementById("home-tagline");
    if (tagline && perfil.tituloHero) {
      tagline.textContent = perfil.tituloHero;
    }

    var projetos = data.projetos || [];
    var grid = document.getElementById("home-grid");
    if (!grid) {
      return;
    }
    grid.innerHTML = "";

    projetos.forEach(function (projeto, idx) {
      var tile = el("a", "home-tile");
      tile.href = "projeto.html?id=" + encodeURIComponent(projeto.id);
      tile.setAttribute("aria-label", projeto.titulo);

      var baseImg = el("img", "tile-img tile-img-base");
      baseImg.src = projeto.capa;
      baseImg.alt = projeto.capaAlt || projeto.titulo;
      baseImg.loading = idx < 2 ? "eager" : "lazy";
      tile.appendChild(baseImg);

      if (projeto.capaHover) {
        var hoverImg = el("img", "tile-img tile-img-hover");
        hoverImg.src = projeto.capaHover;
        hoverImg.alt = "";
        hoverImg.loading = "lazy";
        tile.appendChild(hoverImg);
      }

      var caption = el("div", "tile-caption");
      caption.appendChild(el("span", "tile-title", projeto.titulo));
      var metaParts = [
        projeto.meta && projeto.meta.categoria,
        projeto.meta && projeto.meta.ano
      ].filter(Boolean);
      if (metaParts.length) {
        caption.appendChild(el("span", "tile-meta", metaParts.join(" · ")));
      }
      tile.appendChild(caption);

      tile.addEventListener("mouseenter", function () {
        syncSidebarHighlight(projeto.id, true);
      });
      tile.addEventListener("mouseleave", function () {
        syncSidebarHighlight(projeto.id, false);
      });
      tile.addEventListener("focus", function () {
        syncSidebarHighlight(projeto.id, true);
      });
      tile.addEventListener("blur", function () {
        syncSidebarHighlight(projeto.id, false);
      });

      grid.appendChild(tile);
    });
  }

  function renderProjectPage() {
    var projetos = data.projetos || [];
    if (!projetos.length) {
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var requestedId = params.get("id");
    var currentIndex = 0;

    if (requestedId) {
      var foundIndex = projetos.findIndex(function (p) {
        return p.id === requestedId;
      });
      if (foundIndex !== -1) {
        currentIndex = foundIndex;
      }
    }

    var projeto = projetos[currentIndex];
    initShell(projeto.id);

    var nomeSite = (data.perfil && data.perfil.nome) || "ronieri";
    document.title = projeto.titulo + " — " + nomeSite;

    var intro = document.getElementById("case-intro");
    if (intro) {
      intro.innerHTML = "";
      intro.appendChild(el("h1", "case-title", projeto.titulo));

      var meta = projeto.meta || {};
      var metaParts = [meta.ano, meta.categoria, meta.local].filter(Boolean);
      if (metaParts.length) {
        intro.appendChild(el("p", "case-meta-line", metaParts.join(" · ")));
      }

      if (Array.isArray(projeto.secoes) && projeto.secoes.length) {
        var sectionsWrap = el("div", "case-sections");
        projeto.secoes.forEach(function (secao) {
          var sec = el("section", "case-section");
          if (secao.titulo) {
            sec.appendChild(el("h2", "case-section-title", secao.titulo));
          }
          (secao.texto || []).forEach(function (paragrafo) {
            sec.appendChild(el("p", "", paragrafo));
          });
          sectionsWrap.appendChild(sec);
        });
        intro.appendChild(sectionsWrap);
      }

      if (Array.isArray(projeto.fichaTecnica) && projeto.fichaTecnica.length) {
        var credits = el("div", "case-credits");
        credits.appendChild(el("h2", "case-section-title", "Ficha Técnica"));
        var list = el("ul", "case-credits-list");
        projeto.fichaTecnica.forEach(function (item) {
          var li = el("li");
          li.appendChild(el("strong", "", item.label + ": "));
          li.appendChild(document.createTextNode(item.valor));
          list.appendChild(li);
        });
        credits.appendChild(list);
        intro.appendChild(credits);
      }

      if (projeto.linkExterno && projeto.linkExterno.url) {
        var ext = el(
          "a",
          "case-external",
          (projeto.linkExterno.texto || "Acessar referência") + " ↗"
        );
        ext.href = projeto.linkExterno.url;
        ext.target = "_blank";
        ext.rel = "noopener noreferrer";
        intro.appendChild(ext);
      }
    }

    // Catálogo de Publicações OU empilhamento vertical de imagens
    var publicacoes = Array.isArray(projeto.publicacoes)
      ? projeto.publicacoes
      : [];
    var galeria = publicacoes.length
      ? publicacoes.map(function (pub) {
          return {
            src: pub.capa,
            alt: pub.alt || pub.titulo,
            legenda: pub.titulo
          };
        })
      : Array.isArray(projeto.galeria)
      ? projeto.galeria
      : [];

    var stack = document.getElementById("case-stack");
    if (stack) {
      stack.innerHTML = "";
      if (publicacoes.length) {
        var showcase = el("div", "pub-showcase");
        showcase.appendChild(
          el(
            "h2",
            "pub-heading",
            projeto.publicacoesTitulo || "Alguns destaques"
          )
        );
        var pubList = el("div", "pub-list");
        publicacoes.forEach(function (pub, index) {
          var item = el("article", "pub-item");

          var coverBtn = el("button", "pub-cover-btn");
          coverBtn.type = "button";
          coverBtn.setAttribute("aria-label", "Ampliar capa: " + pub.titulo);

          var coverImg = el("img");
          coverImg.src = pub.capa;
          coverImg.alt = pub.alt || pub.titulo;
          coverImg.loading = index < 2 ? "eager" : "lazy";
          coverBtn.appendChild(coverImg);
          coverBtn.addEventListener("click", function () {
            openLightbox(index, coverBtn);
          });

          var info = el("div", "pub-info");
          var titleEl = el("h3", "pub-title");
          if (pub.url) {
            var titleLink = el("a", "pub-title-link", pub.titulo + " ");
            titleLink.href = pub.url;
            titleLink.target = "_blank";
            titleLink.rel = "noopener noreferrer";
            var arrow = el("span", "pub-arrow", "↗");
            arrow.setAttribute("aria-hidden", "true");
            titleLink.appendChild(arrow);
            titleEl.appendChild(titleLink);
          } else {
            titleEl.textContent = pub.titulo;
          }
          info.appendChild(titleEl);
          if (pub.resumo) {
            info.appendChild(el("p", "pub-desc", pub.resumo));
          }

          item.appendChild(coverBtn);
          item.appendChild(info);
          pubList.appendChild(item);
        });
        showcase.appendChild(pubList);
        stack.appendChild(showcase);
      } else {
        galeria.forEach(function (item, index) {
          var btn = el("button", "stack-item");
          btn.type = "button";
          btn.setAttribute(
            "aria-label",
            "Ampliar imagem " + (index + 1) + " de " + galeria.length
          );

          var img = el("img");
          img.src = item.src;
          img.alt = item.alt || projeto.titulo + " — imagem " + (index + 1);
          img.loading = index === 0 ? "eager" : "lazy";
          btn.appendChild(img);

          btn.addEventListener("click", function () {
            openLightbox(index, btn);
          });

          stack.appendChild(btn);
        });
      }
    }

    // Paginação minimalista entre projetos
    var pagination = document.getElementById("case-pagination");
    if (pagination && projetos.length > 1) {
      pagination.innerHTML = "";
      var prevProj =
        projetos[(currentIndex - 1 + projetos.length) % projetos.length];
      var nextProj = projetos[(currentIndex + 1) % projetos.length];

      var prevLink = el(
        "a",
        "case-page-link",
        "← " + prevProj.titulo
      );
      prevLink.href = "projeto.html?id=" + encodeURIComponent(prevProj.id);

      var nextLink = el(
        "a",
        "case-page-link",
        nextProj.titulo + " →"
      );
      nextLink.href = "projeto.html?id=" + encodeURIComponent(nextProj.id);

      pagination.appendChild(prevLink);
      pagination.appendChild(nextLink);
    }

    // Lightbox
    var lightbox = document.getElementById("lightbox");
    var lbImg = document.getElementById("lightbox-img");
    var lbCaption = document.getElementById("lightbox-caption");
    var lbCounter = document.getElementById("lightbox-counter");
    var lbClose = document.getElementById("lightbox-close");
    var lbPrev = document.getElementById("lightbox-prev");
    var lbNext = document.getElementById("lightbox-next");
    var activeIndex = 0;
    var lastFocused = null;
    var touchStartX = 0;

    function showSlide(index) {
      if (!galeria.length || !lbImg) {
        return;
      }
      activeIndex = (index + galeria.length) % galeria.length;
      var item = galeria[activeIndex];
      lbImg.src = item.src;
      lbImg.alt = item.alt || projeto.titulo;
      if (lbCaption) {
        lbCaption.textContent = item.legenda || "";
      }
      if (lbCounter) {
        lbCounter.textContent = activeIndex + 1 + " / " + galeria.length;
      }
    }

    function openLightbox(index, triggerEl) {
      if (!lightbox) {
        return;
      }
      lastFocused = triggerEl || document.activeElement;
      showSlide(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (lbClose) {
        lbClose.focus();
      }
    }

    function closeLightbox() {
      if (!lightbox) {
        return;
      }
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    if (lbClose) {
      lbClose.addEventListener("click", closeLightbox);
    }
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        showSlide(activeIndex - 1);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        showSlide(activeIndex + 1);
      });
    }
    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (
          event.target === lightbox ||
          event.target.classList.contains("lightbox-stage")
        ) {
          closeLightbox();
        }
      });

      lightbox.addEventListener(
        "touchstart",
        function (event) {
          if (event.changedTouches && event.changedTouches[0]) {
            touchStartX = event.changedTouches[0].screenX;
          }
        },
        { passive: true }
      );

      lightbox.addEventListener(
        "touchend",
        function (event) {
          if (!event.changedTouches || !event.changedTouches[0]) {
            return;
          }
          var diff = event.changedTouches[0].screenX - touchStartX;
          if (Math.abs(diff) > 45) {
            showSlide(diff > 0 ? activeIndex - 1 : activeIndex + 1);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener("keydown", function (event) {
      if (!lightbox || !lightbox.classList.contains("is-open")) {
        return;
      }
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showSlide(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        showSlide(activeIndex + 1);
      }
    });
  }

  function renderAboutPage() {
    initShell(null);

    var perfil = data.perfil || {};
    var bioEl = document.getElementById("about-bio");
    var highlightsEl = document.getElementById("about-highlights");
    var photoEl = document.getElementById("about-photo");

    if (bioEl && Array.isArray(perfil.bio)) {
      bioEl.innerHTML = "";
      perfil.bio.forEach(function (p) {
        bioEl.appendChild(el("p", "", p));
      });
    }

    if (highlightsEl && Array.isArray(perfil.destaques)) {
      highlightsEl.innerHTML = "";
      perfil.destaques.forEach(function (item) {
        var li = el("li");
        li.appendChild(el("strong", "", item.label + ": "));
        li.appendChild(document.createTextNode(item.valor));
        highlightsEl.appendChild(li);
      });
    }

    if (photoEl && perfil.foto) {
      photoEl.src = perfil.foto;
      photoEl.alt = perfil.fotoAlt || perfil.nomeCompleto || "Retrato";
    }
  }

  function copyToClipboard(text, btn) {
    function markCopied() {
      var original = btn.dataset.originalLabel || btn.textContent;
      btn.dataset.originalLabel = original;
      btn.textContent = "Copiado ✓";
      btn.classList.add("is-copied");
      window.setTimeout(function () {
        btn.textContent = original;
        btn.classList.remove("is-copied");
      }, 2200);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(markCopied)
        .catch(function () {
          fallbackCopy(text, markCopied);
        });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (e) {
      // Silencioso caso o navegador bloqueie cópia automática
    }
    document.body.removeChild(textarea);
  }

  function renderContactPage() {
    initShell(null);

    var perfil = data.perfil || {};
    var emailWrap = document.getElementById("contact-email-wrap");
    var actionsEl = document.getElementById("contact-actions");
    var locEl = document.getElementById("contact-location");

    if (emailWrap && perfil.email) {
      emailWrap.innerHTML = "";
      var mailLink = el("a", "contact-email-link", perfil.email);
      mailLink.href = "mailto:" + perfil.email;
      emailWrap.appendChild(mailLink);
    }

    if (actionsEl) {
      actionsEl.innerHTML = "";
      if (perfil.email) {
        var copyBtn = el("button", "btn-minimal", "Copiar e-mail");
        copyBtn.type = "button";
        copyBtn.addEventListener("click", function () {
          copyToClipboard(perfil.email, copyBtn);
        });
        actionsEl.appendChild(copyBtn);
      }

      if (Array.isArray(perfil.redes)) {
        perfil.redes.forEach(function (rede) {
          var redeLink = el("a", "btn-minimal", rede.nome + " ↗");
          redeLink.href = rede.url;
          redeLink.target = "_blank";
          redeLink.rel = "noopener noreferrer";
          actionsEl.appendChild(redeLink);
        });
      }
    }

    if (locEl && perfil.localizacao) {
      locEl.textContent = perfil.localizacao;
    }
  }

  var page = document.body.getAttribute("data-page");
  if (page === "home") {
    renderHome();
  } else if (page === "projeto") {
    renderProjectPage();
  } else if (page === "sobre") {
    renderAboutPage();
  } else if (page === "contato") {
    renderContactPage();
  }
})();
