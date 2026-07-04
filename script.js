// ==========================================================================
// BANCO DE DADOS FICTÍCIO (GESTÃO DE DADOS)
// ==========================================================================
const database = {
    courses: [
        { title: "HTML Semântico & ARIA", desc: "Domine a base da acessibilidade web criando estruturas que todos conseguem navegar.", level: "Iniciante" },
        { title: "CSS Layouts Responsivos", desc: "Aprenda CSS Grid e Flexbox com abordagens mobile-first eficientes.", level: "Intermediário" },
        { title: "JavaScript Funcional", desc: "Manipule a DOM e crie componentes ricos com foco em usabilidade e performance.", level: "Avançado" }
    ],
    testimonials: [
        { quote: "A didática inclusiva mudou minha carreira. Hoje entendo o impacto real do código.", author: "Ana Silva" },
        { quote: "O suporte a leitores de tela na plataforma facilitou completamente meus estudos.", author: "Marcos Souza" },
        { quote: "Simplesmente o melhor design system de aprendizado que já utilizei.", author: "Letícia Lima" }
    ],
    faq: [
        { question: "Os cursos possuem certificado?", answer: "Sim, todos os nossos cursos oferecem certificado de conclusão acessível com validação digital." },
        { question: "Como funciona o suporte técnico?", answer: "Temos fóruns monitorados por instrutores e suporte dedicado para tecnologias assistivas." }
    ]
};

// ==========================================================================
// INICIALIZAÇÃO E RENDERIZAÇÃO DINÂMICA
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    renderCourses();
    renderTestimonials();
    renderFAQ();
    initAccessibility();
    initCarousel();
    initAccordion();
    initScrollReveal();
});

function renderCourses() {
    const grid = document.getElementById("courses-grid");
    grid.innerHTML = database.courses.map(course => `
        <article class="course-card">
            <div>
                <h3>${course.title}</h3>
                <p style="color: var(--text-muted); margin: 0.5rem 0;">${course.desc}</p>
            </div>
            <span style="font-weight:bold; color: var(--primary-color); margin-top: 1rem;">${course.level}</span>
        </article>
    `).join('');
}

function renderTestimonials() {
    const track = document.getElementById("carousel-track");
    track.innerHTML = database.testimonials.map((t, index) => `
        <li class="carousel-slide" role="group" aria-roledescription="slide" aria-label="${index + 1} de ${database.testimonials.length}">
            <blockquote style="font-style: italic; font-size: 1.2rem;">"${t.quote}"</blockquote>
            <cite style="display:block; margin-top: 0.5rem; font-weight: bold;">- ${t.author}</cite>
        </li>
    `).join('');
}

function renderFAQ() {
    const accordion = document.getElementById("faq-accordion");
    accordion.innerHTML = database.faq.map((item, index) => `
        <div class="accordion-item">
            <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-ans-${index}">
                ${item.question}
                <span class="icon" aria-hidden="true">+</span>
            </button>
            <div id="faq-ans-${index}" class="accordion-content" role="region">
                <p style="padding-top: 0.5rem;">${item.answer}</p>
            </div>
        </div>
    `).join('');
}

// ==========================================================================
// ACESSIBILIDADE: CONTROLE DE FONTE E CONTRASTE
// ==========================================================================
function initAccessibility() {
    let fontScale = 100;
    
    document.getElementById("btn-contrast").addEventListener("click", function() {
        const isHighContrast = document.body.classList.toggle("high-contrast");
        this.setAttribute("aria-pressed", isHighContrast);
    });

    document.getElementById("btn-font-increase").addEventListener("click", () => {
        if(fontScale < 130) {
            fontScale += 10;
            document.documentElement.style.setProperty('--font-base-size', `${fontScale}%`);
        }
    });

    document.getElementById("btn-font-decrease").addEventListener("click", () => {
        if(fontScale > 90) {
            fontScale -= 10;
            document.documentElement.style.setProperty('--font-base-size', `${fontScale}%`);
        }
    });
}

// ==========================================================================
// COMPONENTE: CARROSSEL FUNCIONAL
// ==========================================================================
function initCarousel() {
    const track = document.getElementById("carousel-track");
    const slides = Array.from(track.children);
    const nextBtn = document.querySelector(".btn-next");
    const prevBtn = document.querySelector(".btn-prev");
    let currentIndex = 0;

    const moveToSlide = (index) => {
        track.style.transform = `translateX(-${index * 100}%)`;
        currentIndex = index;
    };

    nextBtn.addEventListener("click", () => {
        let index = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
        moveToSlide(index);
    });

    prevBtn.addEventListener("click", () => {
        let index = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
        moveToSlide(index);
    });
}

// ==========================================================================
// COMPONENTE: ACORDEÃO (EXPANDABLES)
// ==========================================================================
function initAccordion() {
    const triggers = document.querySelectorAll(".accordion-trigger");

    triggers.forEach(trigger => {
        trigger.addEventListener("click", function() {
            const item = this.parentElement;
            const isExpanded = this.getAttribute("aria-expanded") === "true";
            
            // Fecha todos antes de abrir o atual (Opcional)
            document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));
            document.querySelectorAll(".accordion-trigger").forEach(t => t.setAttribute("aria-expanded", "false"));

            if (!isExpanded) {
                item.classList.add("active");
                this.setAttribute("aria-expanded", "true");
            }
        });
    });
}

// ==========================================================================
// ANIMAÇÃO: SCROLL REVEAL (INTERSECTION OBSERVER)
// ==========================================================================
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".scroll-reveal").forEach(el => observer.observe(el));
}