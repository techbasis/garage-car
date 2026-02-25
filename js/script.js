// Aguarda o carregamento completo (Imagens + Scripts + CSS)
window.addEventListener('load', () => {

    // --- 1. MOBILE MENU TOGGLE ---
    const menuToggle = document.querySelector('.header__toggle');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav__link');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            const icon = menuToggle.querySelector('i');

            // Alterna ícone (Hambúrguer <-> X)
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Fecha o menu ao clicar em um link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                if (menuToggle.querySelector('i')) {
                    menuToggle.querySelector('i').classList.remove('fa-xmark');
                    menuToggle.querySelector('i').classList.add('fa-bars');
                }
            });
        });
    }

    // --- 2. HEADER SCROLL EFFECT ---
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 3. GSAP ANIMATIONS ---
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.refresh();

    // Hero Animations
    const tlHero = gsap.timeline();

    tlHero.from('.hero__tag', {
        y: 20, opacity: 0, duration: 0.8, delay: 0.2, ease: "power2.out"
    })
        .from('.hero__title', {
            y: 30, opacity: 0, duration: 1, ease: "power3.out"
        }, "-=0.4")
        .from('.hero__description', {
            y: 20, opacity: 0, duration: 0.8, ease: "power2.out"
        }, "-=0.6");

    // Botões do Hero (FromTo para evitar bug de sumir)
    tlHero.fromTo('.hero__actions .btn',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "back.out(1.7)" },
        "-=0.4"
    );

    // Títulos das Seções
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header, start: "top 80%", toggleActions: "play none none reverse"
            },
            y: 50, opacity: 0, duration: 1, ease: "power3.out"
        });
    });

    // Cards de Serviços
    gsap.from('.card', {
        scrollTrigger: { trigger: '.services__grid', start: "top 75%" },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out"
    });

    // Imagens do Showcase
    gsap.from('.showcase__item--portrait', {
        scrollTrigger: { trigger: '.showcase__grid', start: "top 75%" },
        y: 50, opacity: 0, duration: 1, stagger: 0.2, ease: "power2.out"
    });

    // Botão do Instagram (Showcase)
    gsap.from('.showcase__action-container', {
        scrollTrigger: { trigger: '.showcase__action-container', start: "top 90%" },
        y: 20, opacity: 0, duration: 1, ease: "power2.out"
    });

    // Diferenciais
    gsap.from('.differential__box', {
        scrollTrigger: { trigger: '.differentials', start: "top 80%" },
        y: 30, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out"
    });

    // Formulário de Contato
    gsap.from('.contact__cta-box', {
        scrollTrigger: { trigger: '.contact', start: "top 70%" },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

/* --- 4. FUNÇÃO DE WHATSAPP (FORA DO LOAD PARA SER ACESSADA PELO HTML) --- */
function sendToWhatsapp() {
    var nameInput = document.getElementById("clientName");
    var descInput = document.getElementById("clientDesc");

    var name = nameInput.value;
    var desc = descInput.value;

    // 2. Número do WhatsApp
    var phoneNumber = "5571996759571";

    // 3. Validação simples
    if (name === "") {
        nameInput.style.borderColor = "red";
        alert("Digite seu nome para iniciarmos o contato.");
        return;
    } else {
        nameInput.style.borderColor = "var(--color-border-subtle)";
    }

    // 4. Monta a mensagem
    var text = "Olá, meu nome é " + name + ".";
    if (desc !== "") {
        text += " Gostaria de saber mais sobre " + desc;
    }

    // 5. Redireciona
    var url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(text);
    window.open(url, '_blank');
}