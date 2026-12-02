document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '5492323422175';

  // Sticky Header Shadow
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // Coverage Tabs Filter (Personas / Empresas / Todas)
  const tabButtons = document.querySelectorAll('.tab-btn');
  const coverageCards = document.querySelectorAll('.coverage-card');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      coverageCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Pre-select coverage from card links
  document.querySelectorAll('[data-quote-type]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      const selectedType = trigger.getAttribute('data-quote-type');
      const selectEl = document.getElementById('tipoSeguro');
      if (selectEl && selectedType) {
        selectEl.value = selectedType;
      }
    });
  });

  // Quote Form Submission -> WhatsApp Direct Message
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = document.getElementById('nombre').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const tipo = document.getElementById('tipoSeguro').value;
      const detalle = document.getElementById('detalle').value.trim();

      const mensaje = [
        `Hola *Musso Seguros*, quisiera solicitar una cotización desde la web:`,
        `• *Nombre:* ${nombre}`,
        `• *Teléfono:* ${telefono}`,
        `• *Cobertura de interés:* ${tipo}`,
        detalle ? `• *Detalle:* ${detalle}` : ''
      ].filter(Boolean).join('\n');

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
});
