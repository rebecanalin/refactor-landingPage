/**
 * RASP AUTOMAÇÃO - JAVASCRIPT MODULAR
 * Interatividade, Sliders, Efeitos 3D e Validação
 * Website: https://raspautomacao.com.br/
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initHeader();
  initMobileMenu();
  initHeroSlider();
  initScrollAnimations();
  initCounterStats();
  initServiceModals();
  initServiceFilters();
  initSmartForm();
  initWhatsAppWidget();
  initRippleEffect();
  initMagneticButtons();
  initCard3DTilt();
});

/* ==========================================================================
   1. SCROLL PROGRESS BAR & BACK TO TOP BUTTON
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const progressCircle = document.querySelector('.progress-ring-circle');

  if (!progressBar && !backToTopBtn) return;

  const totalLength = 140; // 2 * PI * 22 approx 138.2
  if (progressCircle) {
    progressCircle.style.strokeDasharray = `${totalLength}`;
    progressCircle.style.strokeDashoffset = `${totalLength}`;
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) : 0;
    const progressPercent = Math.min(Math.max(progress * 100, 0), 100);

    if (progressBar) {
      progressBar.style.width = `${progressPercent}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }

      if (progressCircle) {
        const offset = totalLength - (progress * totalLength);
        progressCircle.style.strokeDashoffset = `${offset}`;
      }
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/* ==========================================================================
   2. HEADER SCROLL & ACTIVE NAVIGATION (SCROLL SPY)
   ========================================================================== */
function initHeader() {
  const header = document.querySelector('.header');
  const navLinks = document.querySelectorAll('.nav-desktop .nav-link, .mobile-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll spy
    let currentSection = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   3. MOBILE MENU TOGGLE
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav .nav-link, .mobile-nav .btn');

  if (!toggleBtn || !mobileNav) return;

  toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      toggleBtn.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ==========================================================================
   4. HERO SLIDER COM FOTOS ORIGINAIS NÍTIDAS
   ========================================================================== */
function initHeroSlider() {
  const sliderContainer = document.querySelector('.hero-slider-container');
  const slides = document.querySelectorAll('.hero-slide');
  const prevBtn = document.getElementById('heroPrevBtn');
  const nextBtn = document.getElementById('heroNextBtn');
  const dotsContainer = document.getElementById('heroSliderDots');
  const sliderWrapper = document.getElementById('heroSlider');

  if (!sliderContainer || slides.length === 0) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  const slideCount = slides.length;

  // Generate pagination dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      if (idx === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Slide ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });
  }

  const dots = document.querySelectorAll('.slider-dot');

  function updateSlider() {
    sliderContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentIndex);
    });
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  function goToSlide(index) {
    currentIndex = (index + slideCount) % slideCount;
    updateSlider();
    resetAutoplay();
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  if (sliderWrapper) {
    sliderWrapper.addEventListener('mouseenter', stopAutoplay);
    sliderWrapper.addEventListener('mouseleave', startAutoplay);
  }

  // Touch Swipe for Mobile
  let startX = 0;
  let endX = 0;

  sliderContainer.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  sliderContainer.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });

  startAutoplay();
}

/* ==========================================================================
   5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
   ========================================================================== */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in-up');
  if (!animatedElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  animatedElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   6. ANIMATED COUNTER METRICS
   ========================================================================== */
function initCounterStats() {
  const counters = document.querySelectorAll('.metric-number[data-target]');
  if (!counters.length) return;

  let hasRun = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasRun) {
        hasRun = true;
        counters.forEach(counter => {
          const target = parseFloat(counter.getAttribute('data-target'));
          const isDecimal = target % 1 !== 0;
          const duration = 2000;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = easeProgress * target;

            const valElement = counter.querySelector('.counter-val');
            if (valElement) {
              if (isDecimal) {
                valElement.textContent = currentVal.toFixed(1);
              } else {
                valElement.textContent = Math.floor(currentVal);
              }
            }

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else if (valElement) {
              valElement.textContent = isDecimal ? target.toFixed(1) : target;
            }
          }

          requestAnimationFrame(updateCounter);
        });
      }
    });
  }, { threshold: 0.3 });

  const metricsSection = document.querySelector('.metrics-section');
  if (metricsSection) observer.observe(metricsSection);
}

/* ==========================================================================
   7. SERVICE DETAILS MODAL SYSTEM
   ========================================================================== */
const serviceDetailsData = {
  eletrica: {
    tag: "INFRAESTRUTURA & POTÊNCIA",
    title: "Instalações Elétricas Industriais e Residenciais",
    desc: "Execução completa de infraestrutura elétrica para indústrias, comércios e residências, garantindo fornecimento seguro, estável e em estrita conformidade técnica.",
    scope: [
      "Montagem e fixação de infraestrutura em eletrocalhas, perfilados e leitos",
      "Quadros de distribuição de força (QDF) e quadros para alimentação de máquinas",
      "Projetos de aterramento elétrico estruturado e SPDA",
      "Instalação de Dispositivos de Proteção contra Surtos (DPS) e disjuntores",
      "Projetos luminotécnicos industriais em LED com alta eficiência energética",
      "Adequação técnica rigorosa e emissão de ART de engenharia"
    ],
    standards: "NR-10 | ABNT NBR 5410 | NBR 5419 (SPDA)"
  },
  automacao: {
    tag: "AUTOMAÇÃO & MOVIMENTO",
    title: "Controle e Automação de Processos e Máquinas",
    desc: "Desenvolvimento e integração de sistemas automáticos para aumentar o rendimento operacional, precisão dimensional e velocidade das linhas produtivas.",
    scope: [
      "Integração de servomotores e servoacionamentos de alta dinâmica",
      "Parametrização avançada de inversores de frequência para controle escalar e vetorial",
      "Sincronismo eletrônico multieixos e corte em movimento",
      "Automação de esteiras transportadoras, dosadoras, envasadoras e prensas",
      "Comunicação em rede industrial aberta (Profinet, Ethernet/IP, Modbus TCP/RTU)",
      "Integração de sensores ópticos, indutivos e atuadores industriais"
    ],
    standards: "IEC 61131-3 | NR-12 | ISA-88 / ISA-95"
  },
  paineis: {
    tag: "MONTAGEM DE PAINÉIS",
    title: "Montagem de Painéis Elétricos",
    desc: "Construção de painéis sob medida com acabamento impecável, identificação de cabos de ponta a ponta e diagramação de esquemas elétricos em EPLAN.",
    scope: [
      "Montagem de Painéis de comando, força e automação sob medida",
      "Diagramação completa de esquemas elétricos em EPLAN / AutoCAD Electrical",
      "Barramentos de cobre dimensionados com cálculo de dissipação térmica",
      "Identificação total de bornes, fios e anilhamento térmico padronizado",
      "Testes de fábrica rigorosos (F.A.T.) antes da entrega em campo"
    ],
    standards: "NBR IEC 61439 | NR-10 | NR-12"
  },
  projetos: {
    tag: "ENGENHARIA CONSULTIVA",
    title: "Projetos Elétricos e de Engenharia",
    desc: "Desenvolvemos o projeto executivo de engenharia a partir da análise da sua aplicação. Você conhece o processo; nós tornamos real, eficiente e seguro.",
    scope: [
      "Diagramas elétricos unifilares, multifilares e funcionais completos",
      "Dimensionamento de condutores, chaves de partida, transformadores e geradores",
      "Estudos de curto-circuito, coordenação e seletividade da proteção",
      "Listas de materiais (BOM) detalhadas para otimização de compras",
      "Projetos de segurança para adequação às exigências da NR-12",
      "Laudos técnicos de instalações elétricas com Anotação de Responsabilidade Técnica (ART)"
    ],
    standards: "ABNT NBR 5410 | NR-10 | Resoluções CONFEA/CREA"
  },
  manutencao: {
    tag: "DISPONIBILIDADE OPERACIONAL",
    title: "Manutenção Preventiva, Preditiva e Corretiva",
    desc: "Suporte especializado para manter seus equipamentos operando continuamente, prevenindo panes elétricas, queimas de motores e paradas catastróficas.",
    scope: [
      "Termografia periódica para detecção de pontos quentes e sobrecargas",
      "Reaperto técnico de conexões, testes de isolamento e medição de aterramento",
      "Diagnóstico de falhas em CLPs, drives, sensores e redes de comunicação",
      "Atendimento a chamados corretivos e paradas emergenciais de máquina",
      "Elaboração de planos de manutenção preventiva personalizados",
      "Upgrades de segurança e modernização contínua do parque instalado"
    ],
    standards: "NR-10 | Gestão TPM (Total Productive Maintenance)"
  },
  clp: {
    tag: "SOFTWARE INDUSTRIAL",
    title: "Programação de CLPs e IHMs (Norma IEC 61131-3)",
    desc: "Programação de Controladores Lógicos Programáveis e Interfaces Homem-Máquina com arquitetura modular, alarmes intuitivos e diagnóstico facilitado.",
    scope: [
      "Desenvolvimento nas linguagens da norma IEC 61131-3: Ladder (LD), FBD, ST, SFC",
      "Desenvolvimento de telas touch IHM ergonômicas com navegação clara e receitas",
      "Integração com principais marcas: WEG, Delta, Panasonic, Siemens, Schneider",
      "Histórico de alarmes, relatórios de produção, rastreabilidade e telemetria",
      "Comissionamento em campo (S.A.T.), testes de malha e sintonia de PID",
      "Entrega do código fonte com comentários completos e backup garantido"
    ],
    standards: "IEC 61131-3 | ISA-101 (Ergonomia em IHM)"
  }
};

function initServiceModals() {
  const modalOverlay = document.getElementById('serviceModal');
  if (!modalOverlay) return;

  const modalTag = modalOverlay.querySelector('.modal-tag');
  const modalTitle = modalOverlay.querySelector('.modal-title');
  const modalDesc = modalOverlay.querySelector('.modal-desc');
  const modalScope = modalOverlay.querySelector('.modal-scope-list');
  const modalStandards = modalOverlay.querySelector('.modal-standards-text');
  const modalQuoteBtn = modalOverlay.querySelector('.modal-quote-btn');
  const closeBtn = modalOverlay.querySelector('.modal-close');

  function openModal(serviceKey) {
    const data = serviceDetailsData[serviceKey];
    if (!data) return;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalStandards.textContent = data.standards;

    modalScope.innerHTML = '';
    data.scope.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <svg viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
        </svg>
        <span>${item}</span>
      `;
      modalScope.appendChild(li);
    });

    modalQuoteBtn.onclick = () => {
      closeModal();
      const serviceSelect = document.getElementById('formService');
      if (serviceSelect) {
        serviceSelect.value = serviceKey;
      }
      const contactSection = document.getElementById('contato');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    modalOverlay.classList.add('open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });

  document.querySelectorAll('[data-service-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceKey = trigger.getAttribute('data-service-modal');
      openModal(serviceKey);
    });
  });
}

/* ==========================================================================
   8. SERVICES CATEGORY FILTER
   ========================================================================== */
function initServiceFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  if (!filterBtns.length || !serviceCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* ==========================================================================
   9. SMART CONTACT FORM & WHATSAPP DISPATCH
   ========================================================================== */
function initSmartForm() {
  const form = document.getElementById('contactForm');
  const phoneInput = document.getElementById('formPhone');
  const feedback = document.getElementById('formFeedback');

  if (!form) return;

  // Phone Mask: (11) 99999-9999
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      if (val.length > 11) val = val.substring(0, 11);

      if (val.length > 6) {
        val = `(${val.substring(0, 2)}) ${val.substring(2, 7)}-${val.substring(7)}`;
      } else if (val.length > 2) {
        val = `(${val.substring(0, 2)}) ${val.substring(2)}`;
      } else if (val.length > 0) {
        val = `(${val}`;
      }
      e.target.value = val;
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('formName').value.trim();
    const company = document.getElementById('formCompany').value.trim() || 'Não informada';
    const phone = document.getElementById('formPhone').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const service = document.getElementById('formService').selectedOptions[0].text;
    const message = document.getElementById('formMessage').value.trim() || 'Sem observações adicionais.';

    if (!name || !phone || !email) {
      if (feedback) {
        feedback.className = 'form-feedback error';
        feedback.style.display = 'block';
        feedback.textContent = 'Por favor, preencha todos os campos obrigatórios (*).';
      }
      return;
    }

    const whatsappMessage = 
      `*SOLICITAÇÃO DE ORÇAMENTO - RASP AUTOMAÇÃO*\n\n` +
      `👤 *Nome:* ${name}\n` +
      `🏢 *Empresa:* ${company}\n` +
      `📱 *Telefone:* ${phone}\n` +
      `✉️ *E-mail:* ${email}\n` +
      `⚙️ *Serviço:* ${service}\n` +
      `📝 *Detalhes:* ${message}\n\n` +
      `_Enviado através do formulário oficial do site RASP Automação._`;

    const encodedMsg = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=5511963987438&text=${encodedMsg}`;

    if (feedback) {
      feedback.className = 'form-feedback success';
      feedback.textContent = 'Solicitação validada! Redirecionando para o canal de engenharia no WhatsApp...';
    }

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      form.reset();
    }, 800);
  });
}

/* ==========================================================================
   10. WHATSAPP FLOATING WIDGET
   ========================================================================== */
function initWhatsAppWidget() {
  const bubble = document.querySelector('.whatsapp-bubble');
  const popover = document.querySelector('.whatsapp-popover');

  if (!bubble || !popover) return;

  bubble.addEventListener('click', (e) => {
    e.stopPropagation();
    popover.classList.toggle('show');
  });

  document.addEventListener('click', (e) => {
    if (!popover.contains(e.target) && !bubble.contains(e.target)) {
      popover.classList.remove('show');
    }
  });

  // Auto pop after 12s on first visit
  setTimeout(() => {
    if (!sessionStorage.getItem('rasp_wa_popped')) {
      popover.classList.add('show');
      sessionStorage.setItem('rasp_wa_popped', 'true');
    }
  }, 12000);
}

/* ==========================================================================
   11. RIPPLE CLICK EFFECT ON BUTTONS & CARDS
   ========================================================================== */
function initRippleEffect() {
  const clickableElements = document.querySelectorAll('.btn, .service-card, .pillar-card, .filter-btn');

  clickableElements.forEach(el => {
    el.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const diameter = Math.max(rect.width, rect.height);
      const radius = diameter / 2;

      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.clientX - rect.left - radius}px`;
      circle.style.top = `${e.clientY - rect.top - radius}px`;
      circle.classList.add('ripple');

      const existingRipple = this.querySelector('.ripple');
      if (existingRipple) existingRipple.remove();

      this.appendChild(circle);

      setTimeout(() => {
        circle.remove();
      }, 600);
    });
  });
}

/* ==========================================================================
   12. MAGNETIC BUTTONS EFFECT (DESKTOP)
   ========================================================================== */
function initMagneticButtons() {
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const magneticBtns = document.querySelectorAll('.magnetic-btn');

    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
      });
    });
  }
}

/* ==========================================================================
   13. 3D PERSPECTIVE TILT ON SERVICE CARDS
   ========================================================================== */
function initCard3DTilt() {
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cards = document.querySelectorAll('.service-card');

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }
}
