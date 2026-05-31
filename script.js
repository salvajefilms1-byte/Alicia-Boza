/* ═══════════════════════════════════════════════════
   ALICIA BOZA — SCRIPT.JS — V3
   ═══════════════════════════════════════════════════
   1.  Loader
   2.  Cursor personalizado
   3.  Navegación
   4.  Reveal al scroll
   5.  Preview flotante (Trabajos)
   6.  Filtros de categoría
   7.  Modal de proyectos ← EDITA DATOS AQUÍ
   8.  Barras de skills
   9.  Parallax suave (hero)
   10. Formulario de contacto
   11. Smooth scroll
═══════════════════════════════════════════════════ */
'use strict';

/* ──────────────────────────────────────────────────
   DATOS DE PROYECTOS PARA EL MODAL
   *** EDITA TÍTULO, DESCRIPCIÓN, IMAGEN Y TÉCNICA ***
   El orden coincide con data-idx="0, 1, 2..." en HTML
────────────────────────────────────────────────── */
const PROYECTOS = [
  /* 0 */ {
    titulo: 'Fotografía y postproducción',
    cat: 'Fotografía corporativa · Retratos · Social · Artística',
    año: '2024',
    credito: 'Fotografía y edición: Alicia Boza',
    desc: 'Portafolio de fotografía digital que abarca retratos artísticos, fotografía corporativa e institucional, proyectos sociales y series artísticas. Cada imagen es trabajada con cuidado en postproducción para mantener una coherencia visual y narrativa.',
    /* *** CAMBIA POR TU IMAGEN: 'images/foto-postpro.jpg' *** */
    img: 'https://static.wixstatic.com/media/8c7979_ff5d9add470d4947adc118c1abc3a23d~mv2.jpg',
    tech: 'Cámara digital · Lightroom · Photoshop · Capture One'
  },
  /* 1 */ {
    titulo: 'Fotografía de productos',
    cat: 'Still life · Product photography · Dirección de arte',
    año: '2024',
    credito: 'Fotografía: Alicia Boza',
    desc: 'Sesiones de fotografía de producto donde cada objeto es abordado como una pieza escultórica. Composición cuidadosa, iluminación controlada y postproducción profesional para comunicar el valor de la marca.',
    img: 'https://static.wixstatic.com/media/8c7979_506c67d57ffd43a0a60bb39e744b3fc1~mv2.jpg',
    tech: 'Estudio controlado · Lightroom · Photoshop · Composición de luz'
  },
  /* 2 */ {
    titulo: 'Retrato artístico',
    cat: 'Retratos de estudio · Exteriores · Luz natural',
    año: '2024',
    credito: 'Retrato: Alicia Boza',
    desc: 'Serie de retratos artísticos en estudio y exteriores. Cada imagen busca revelar la esencia del sujeto más allá de la superficie, trabajando con luz natural, composición y la relación con el entorno.',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85',
    tech: 'Luz natural y artificial · Lightroom · Photoshop'
  },
  /* 3 */ {
    titulo: 'Fotografía análoga',
    cat: '35mm · Película · Grano analógico',
    año: '2023',
    credito: 'Fotografía análoga: Alicia Boza',
    desc: 'Serie analógica en 35mm. La textura orgánica del celuloide, el grano y las características propias de la película son parte consciente de la narrativa visual. Una exploración de lo físico frente a lo digital.',
    img: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200&q=85',
    tech: 'Cámara 35mm · Película analógica · Revelado · Escaneo'
  },
  /* 4 */ {
    titulo: 'Video y postproducción',
    cat: 'Dirección · Producción · Grabación · Montaje',
    año: '2024',
    credito: 'Dirección y producción: Alicia Boza',
    desc: 'Proyectos de realización audiovisual completos: desde la concepción y dirección hasta la grabación, producción y edición final. Cortometrajes, videos corporativos, publicitarios y contenido para plataformas digitales.',
    img: 'https://images.unsplash.com/photo-1487887235947-a955ef187fea?w=1200&q=85',
    tech: 'Dirección · Premiere Pro · DaVinci Resolve · After Effects · Audition'
  },
  /* 5 */ {
    titulo: 'Edición y color',
    cat: 'Post-producción · Color grading · Motion graphics',
    año: '2023',
    credito: 'Post-producción: Alicia Boza',
    desc: 'Edición y colorización de proyectos audiovisuales. El color como herramienta narrativa para amplificar la emoción y el mensaje de cada escena. Trabajo de motion graphics para potenciar la comunicación visual.',
    img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=85',
    tech: 'Premiere Pro · DaVinci Resolve · After Effects · Final Cut'
  },
  /* 6 */ {
    titulo: 'Ilustración',
    cat: 'Arte conceptual · Ilustración publicitaria · Dibujo técnico',
    año: '2023',
    credito: 'Ilustración: Alicia Boza',
    desc: 'Serie de ilustraciones que abarca arte conceptual, ilustración publicitaria y dibujo técnico. Trabajos para publicaciones editoriales, campañas y proyectos creativos personales. Técnica mixta digital y tradicional.',
    img: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=1200&q=85',
    tech: 'Illustrator · ArtRage · Autodesk SketchBook · Técnica mixta'
  },
  /* 7 */ {
    titulo: 'Diseño editorial y digital',
    cat: 'Revistas · Catálogos · Material promocional · Arte publicitario',
    año: '2023',
    credito: 'Diseño: Alicia Boza',
    desc: 'Diseño de revistas, catálogos, dibujos técnicos, material promocional y arte para comerciales publicitarios. Sistemas gráficos completos que combinan tipografía, imagen y composición para comunicar con impacto.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85',
    tech: 'InDesign · Illustrator · Photoshop · Affinity Designer · Corel Draw'
  },
  /* 8 */ {
    titulo: 'Packaging y tarjetas',
    cat: 'Diseño de empaque · Identidad visual · Branding',
    año: '2023',
    credito: 'Diseño: Alicia Boza',
    desc: 'Diseño de empaque e identidad visual para marcas. Packaging que comunica el valor del producto y conecta con el consumidor desde el primer contacto visual. Tarjetas de presentación y material de branding.',
    img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85',
    tech: 'Illustrator · Photoshop · InDesign · Producción gráfica'
  },
  /* 9 */ {
    titulo: 'Diseño textil',
    cat: 'Estampados · Patrones · Diseño de tela',
    año: '2024',
    credito: 'Diseño textil: Alicia Boza',
    desc: 'Diseño de estampados, patrones y motivos textiles para tela y confección. Exploración del lenguaje visual aplicado al textil, combinando técnica de ilustración con procesos de producción para moda y hogar.',
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=85',
    tech: 'Illustrator · Photoshop · Diseño de patrones · Preparación para impresión'
  },
  /* 10 */ {
    titulo: 'Diseño gráfico publicitario',
    cat: 'Arte para comerciales · Piezas digitales · Campañas',
    año: '2024',
    credito: 'Diseño: Alicia Boza',
    desc: 'Arte gráfico para comerciales publicitarios, campañas digitales y piezas de comunicación. Diseño orientado al impacto visual y la efectividad del mensaje, con dominio de los formatos digitales y tradicionales.',
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=85',
    tech: 'Photoshop · Illustrator · After Effects · Diseño para medios digitales'
  }
];


/* ══════════════════════════════════════════════════
   1. LOADER
══════════════════════════════════════════════════ */
(function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  document.body.style.overflow = 'hidden';
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('out');
      document.body.style.overflow = '';
    }, 1900);
  });
})();


/* ══════════════════════════════════════════════════
   2. CURSOR PERSONALIZADO
══════════════════════════════════════════════════ */
function initCursor() {
  const dot  = document.getElementById('c-dot');
  const ring = document.getElementById('c-ring');
  if (!dot || !ring || !window.matchMedia('(hover:hover)').matches) return;

  let rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    dot.style.left  = e.clientX + 'px';
    dot.style.top   = e.clientY + 'px';
    rx += (e.clientX - rx) * 0.11;
    ry += (e.clientY - ry) * 0.11;
  }, { passive: true });

  (function moveRing() {
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(moveRing);
  })();

  /* Agrandar cursor sobre elementos interactivos */
  document.querySelectorAll(
    'a, button, .tr-fila, .fb, .sd-link, .ct-link, .soft-tags span'
  ).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-big'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-big'));
  });
}


/* ══════════════════════════════════════════════════
   3. NAVEGACIÓN
══════════════════════════════════════════════════ */
function initNav() {
  const nav   = document.getElementById('nav');
  const btn   = document.getElementById('nav-btn');
  const menu  = document.getElementById('nav-menu');
  const links = document.querySelectorAll('.nl');
  const sects = document.querySelectorAll('section[id]');
  if (!nav) return;

  /* Scroll → fondo */
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.pageYOffset > 60);
  }, { passive: true });

  /* Menú móvil */
  btn?.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu?.classList.toggle('open');
  });
  links.forEach(l => l.addEventListener('click', () => {
    btn?.classList.remove('open');
    menu?.classList.remove('open');
  }));

  /* Sección activa resaltada en el menú */
  window.addEventListener('scroll', () => {
    const y = window.pageYOffset + 130;
    sects.forEach(s => {
      if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
        links.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + s.id);
        });
      }
    });
  }, { passive: true });
}


/* ══════════════════════════════════════════════════
   4. REVEAL AL SCROLL
══════════════════════════════════════════════════ */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
}


/* ══════════════════════════════════════════════════
   5. PREVIEW FLOTANTE (sigue el cursor en la lista)
══════════════════════════════════════════════════ */
function initPreview() {
  const filas = document.querySelectorAll('.tr-fila');
  /* Solo en dispositivos con mouse */
  if (!window.matchMedia('(hover:hover)').matches) return;

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
  }, { passive: true });

  filas.forEach(fila => {
    const prev = fila.querySelector('.tr-preview');
    if (!prev) return;
    let raf;

    fila.addEventListener('mouseenter', () => {
      function seguir() {
        const PW = 270, PH = 190;
        /* Offset para no tapar el texto */
        let fx = mx + 26;
        let fy = my - 80;
        /* Mantener dentro de la ventana */
        fx = Math.min(fx, window.innerWidth  - PW - 16);
        fy = Math.max(16, Math.min(fy, window.innerHeight - PH - 16));
        prev.style.left = fx + 'px';
        prev.style.top  = fy + 'px';
        raf = requestAnimationFrame(seguir);
      }
      seguir();
    });
    fila.addEventListener('mouseleave', () => cancelAnimationFrame(raf));
  });
}


/* ══════════════════════════════════════════════════
   6. FILTROS DE CATEGORÍA
══════════════════════════════════════════════════ */
function initFiltros() {
  const botones = document.querySelectorAll('.fb');
  const filas   = document.querySelectorAll('.tr-fila');
  if (!botones.length) return;

  botones.forEach(btn => {
    btn.addEventListener('click', () => {
      botones.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.f;

      filas.forEach((fila, i) => {
        const cat  = fila.dataset.cat;
        const show = (f === 'todo') || (cat === f);

        if (show) {
          fila.classList.remove('oculta');
          fila.style.opacity = '0';
          setTimeout(() => {
            fila.style.transition = 'opacity .4s ease';
            fila.style.opacity = '1';
          }, i * 40);
        } else {
          fila.style.transition = 'opacity .25s ease';
          fila.style.opacity = '0';
          setTimeout(() => fila.classList.add('oculta'), 260);
        }
      });
    });
  });
}


/* ══════════════════════════════════════════════════
   7. MODAL DE PROYECTOS
══════════════════════════════════════════════════ */
function initModal() {
  const modal  = document.getElementById('modal');
  const cuerpo = document.getElementById('modal-cuerpo');
  const cerrar = document.getElementById('modal-cerrar');
  const fondo  = document.getElementById('modal-bg');
  if (!modal) return;

  function abrir(idx) {
    const d = PROYECTOS[idx];
    if (!d) return;
    cuerpo.innerHTML = `
      <img src="${d.img}" alt="${d.titulo}" loading="lazy"/>
      <h2>${d.titulo}</h2>
      <p>${d.desc}</p>
      <div class="modal-meta">
        <div class="mm"><span class="mm-l">Categoría</span><span class="mm-v">${d.cat}</span></div>
        <div class="mm"><span class="mm-l">Año</span><span class="mm-v">${d.año}</span></div>
        <div class="mm"><span class="mm-l">Créditos</span><span class="mm-v">${d.credito}</span></div>
        <div class="mm"><span class="mm-l">Técnica</span><span class="mm-v">${d.tech}</span></div>
      </div>`;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function cerrarModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* Clic en cualquier parte de la fila → abre modal */
  document.querySelectorAll('.tr-fila').forEach(fila => {
    fila.addEventListener('click', () => abrir(parseInt(fila.dataset.idx)));
  });

  cerrar?.addEventListener('click', cerrarModal);
  fondo?.addEventListener('click', cerrarModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') cerrarModal();
  });
}


/* ══════════════════════════════════════════════════
   8. BARRAS DE SKILLS — animación al aparecer
══════════════════════════════════════════════════ */
function initSkills() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const lvl = e.target.dataset.lvl || 70;
        setTimeout(() => { e.target.style.width = lvl + '%'; }, 160);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.sk-relleno').forEach(b => io.observe(b));
}


/* ══════════════════════════════════════════════════
   9. PARALLAX SUAVE — nombre ghost del hero
══════════════════════════════════════════════════ */
function initParallax() {
  const ghost  = document.querySelector('.hero-ghost');
  const scroll = document.querySelector('.hero-scroll');

  window.addEventListener('scroll', () => {
    const y = window.pageYOffset;
    if (ghost)  ghost.style.transform  = `translateY(${y * 0.16}px)`;
    if (scroll) scroll.style.opacity   = Math.max(0, 1 - y / 180);
  }, { passive: true });
}


/* ══════════════════════════════════════════════════
   10. FORMULARIO DE CONTACTO
══════════════════════════════════════════════════ */
function initFormulario() {
  const form = document.getElementById('formulario');
  const ok   = document.getElementById('f-ok');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const nombre  = form.querySelector('#f-nombre').value.trim();
    const email   = form.querySelector('#f-email').value.trim();
    const msg     = form.querySelector('#f-msg').value.trim();
    const rxEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /* Validación básica */
    let valido = true;
    [
      ['#f-nombre', nombre],
      ['#f-email',  email],
      ['#f-msg',    msg]
    ].forEach(([sel, val]) => {
      if (!val || (sel === '#f-email' && !rxEmail.test(val))) {
        const el = form.querySelector(sel);
        el.style.borderColor = '#CC2222';
        setTimeout(() => el.style.borderColor = '', 2000);
        valido = false;
      }
    });
    if (!valido) return;

    const btn = form.querySelector('.f-enviar');
    btn.querySelector('span').textContent = 'Enviando...';
    btn.disabled = true;

    /* ═══════════════════════════════════════════════
       PARA RECIBIR EMAILS REALES — elige una opción:

       OPCIÓN A — Formspree (más fácil, gratis 50/mes):
         1. Ve a formspree.io → crear cuenta → New Form
         2. Copia tu código (ej: xabcdef1)
         3. En index.html agrega al <form>:
            action="https://formspree.io/f/xabcdef1" method="POST"
         4. Aquí reemplaza el setTimeout por:
            form.submit();

       OPCIÓN B — EmailJS (gratis 200/mes):
         1. emailjs.com → conecta tu Gmail
         2. Agrega SDK antes de </body> en index.html
         3. Reemplaza el setTimeout por:
            emailjs.sendForm('SERVICE_ID','TEMPLATE_ID', form)
              .then(() => { ok?.classList.add('show'); form.reset(); })
    ═══════════════════════════════════════════════ */
    setTimeout(() => {
      form.reset();
      btn.querySelector('span').textContent = 'Enviar mensaje';
      btn.disabled = false;
      ok?.classList.add('show');
      setTimeout(() => ok?.classList.remove('show'), 5000);
    }, 1400);
  });

  /* Quitar borde rojo de error al escribir */
  form.querySelectorAll('input, textarea').forEach(f => {
    f.addEventListener('input', () => { f.style.borderColor = ''; });
  });
}


/* ══════════════════════════════════════════════════
   11. SMOOTH SCROLL
══════════════════════════════════════════════════ */
function initScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: 'smooth'
      });
    });
  });
}


/* ── ARRANQUE ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNav();
  initReveal();
  initPreview();
  initFiltros();
  initModal();
  initSkills();
  initParallax();
  initFormulario();
  initScroll();

  console.log(
    '%c Alicia Boza · Realizadora Multidisciplinaria ',
    'background:#CC2222;color:#F4F2EE;padding:4px 14px;font-size:13px;'
  );
});

/* Clase para dispositivos táctiles (desactiva cursor custom) */
if ('ontouchstart' in window) {
  document.documentElement.classList.add('touch');
}
