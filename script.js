/* =========================================================
   SOMMA SOLUÇÕES — SCRIPT.JS
   Funcionalidades principais do site
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. ELEMENTOS PRINCIPAIS
    ===================================================== */

    const body = document.body;

    const menuToggle = document.querySelector(".menu-toggle");
    const mainNavigation = document.querySelector(".main-navigation");

    const languageSelector = document.querySelector(".language-selector");
    const languageButton = document.querySelector(".language-button");
    const languageMenu = document.querySelector(".language-menu");

    const contactForm = document.querySelector("#contact-form");
    const currentYear = document.querySelector("#current-year");


    /* =====================================================
       2. ANO AUTOMÁTICO DO RODAPÉ
    ===================================================== */

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================================
       3. MENU MOBILE
    ===================================================== */

    function openMobileMenu() {

        if (!menuToggle || !mainNavigation) {
            return;
        }

        menuToggle.classList.add("is-active");
        mainNavigation.classList.add("is-open");

        menuToggle.setAttribute("aria-expanded", "true");

        body.classList.add("menu-open");
    }


    function closeMobileMenu() {

        if (!menuToggle || !mainNavigation) {
            return;
        }

        menuToggle.classList.remove("is-active");
        mainNavigation.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");

        body.classList.remove("menu-open");
    }


    function toggleMobileMenu() {

        if (!menuToggle || !mainNavigation) {
            return;
        }

        const isOpen = mainNavigation.classList.contains("is-open");

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }


    if (menuToggle) {

        menuToggle.addEventListener("click", toggleMobileMenu);

    }


    /* =====================================================
       4. FECHAR MENU AO CLICAR NUM LINK
    ===================================================== */

    if (mainNavigation) {

        const navigationLinks =
            mainNavigation.querySelectorAll("a[href^='#']");

        navigationLinks.forEach((link) => {

            link.addEventListener("click", () => {

                closeMobileMenu();

            });

        });

    }


    /* =====================================================
       5. FECHAR MENU COM ESC
    ===================================================== */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            closeMobileMenu();

            closeLanguageMenu();

        }

    });


    /* =====================================================
       6. FECHAR MENU MOBILE AO REDIMENSIONAR
    ===================================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 800) {

            closeMobileMenu();

        }

    });


    /* =====================================================
       7. SELETOR DE IDIOMAS
    ===================================================== */

    function openLanguageMenu() {

        if (!languageSelector || !languageButton) {
            return;
        }

        languageSelector.classList.add("is-open");

        languageButton.setAttribute("aria-expanded", "true");
    }


    function closeLanguageMenu() {

        if (!languageSelector || !languageButton) {
            return;
        }

        languageSelector.classList.remove("is-open");

        languageButton.setAttribute("aria-expanded", "false");
    }


    function toggleLanguageMenu() {

        if (!languageSelector) {
            return;
        }

        const isOpen =
            languageSelector.classList.contains("is-open");

        if (isOpen) {
            closeLanguageMenu();
        } else {
            openLanguageMenu();
        }

    }


    if (languageButton) {

        languageButton.setAttribute("aria-expanded", "false");

        languageButton.setAttribute(
            "aria-haspopup",
            "true"
        );

        languageButton.addEventListener(
            "click",
            toggleLanguageMenu
        );

    }


    /* =====================================================
       8. FECHAR SELETOR DE IDIOMAS AO CLICAR FORA
    ===================================================== */

    document.addEventListener("click", (event) => {

        if (
            languageSelector &&
            !languageSelector.contains(event.target)
        ) {

            closeLanguageMenu();

        }

    });


    /* =====================================================
       9. TRADUÇÕES
    ===================================================== */

    const translations = {

        pt: {

            /* ---------- Especialidades em destaque (7 serviços) ---------- */
            "solutions.kicker": "Especialidades & Acabamentos",
            "solutions.title": "Os nossos principais serviços em Faro e no Algarve",
            "solutions.description": "Execução especializada em microcimento, papel de parede, bricolage, pinturas, ladrilhos, mármores e impermeabilização.",
            "solutions.more": "Pedir orçamento →",

            "solutions.microcement.title": "Microcimento",
            "solutions.microcement.text": "Aplicação de microcimento para interiores e exteriores, com acabamento contínuo e contemporâneo. Em parceria com Colorifício Veneziano, com garantia de 10 anos.",

            "solutions.wallpaper.title": "Papel de Parede",
            "solutions.wallpaper.text": "Aplicação profissional de papel de parede para criar ambientes elegantes, personalizados e com remates limpos.",

            "solutions.handyman.title": "Bricolage",
            "solutions.handyman.text": "Montagem de móveis, acessórios e ferragens, pequenas reparações domésticas e apoio prático na conservação do imóvel.",

            "solutions.painting.title": "Pinturas",
            "solutions.painting.text": "Pinturas interiores e exteriores com preparação cuidada das superfícies e atenção rigorosa ao acabamento final.",

            "solutions.tiles.title": "Ladrilhos",
            "solutions.tiles.text": "Assentamento de ladrilhos em pavimentos e paredes, com foco no nivelamento, alinhamento e durabilidade.",

            "solutions.marble.title": "Mármores",
            "solutions.marble.text": "Instalações, restaurações e polimentos em mármore para recuperar o brilho, a uniformidade e a valorização das superfícies.",

            "solutions.waterproofing.title": "Impermeabilização",
            "solutions.waterproofing.text": "Proteção eficaz de lajes, coberturas, terraços, piscinas, reservatórios e estruturas de contenção de água.",

            /* ---------- Apoio técnico & obra civil (3 blocos) ---------- */
            "services.kicker": "Apoio Técnico & Obra Civil",
            "services.title": "Soluções complementares para acompanhar a sua obra",
            "services.description": "Trabalhos estruturais, instalações técnicas e conservação agrupados de forma prática para quem procura uma solução completa.",

            "services.masonry.title": "Preparação, Alvenaria & Acabamentos",
            "services.masonry.intro": "Base técnica para regularizar, isolar e preparar superfícies antes ou durante a remodelação.",
            "services.masonry.bricklayer": "Pedreiro e acabamentos (alvenarias, reparações e remates)",
            "services.masonry.render": "Reboco e regularização de paredes",
            "services.masonry.screed": "Betonilhas e regularização de pavimentos",
            "services.masonry.plaster": "Estuque projetado em paredes e tetos",
            "services.masonry.pladur": "Pladur (paredes, divisórias e tetos)",
            "services.masonry.capoto": "Capoto (isolamento e revestimento exterior)",

            "services.installations.title": "Canalização & Eletricidade",
            "services.installations.intro": "Instalações e manutenções essenciais para o funcionamento seguro de habitações e espaços comerciais.",
            "services.installations.plumbing": "Canalização: redes de água, esgotos, fugas e loiças sanitárias",
            "services.installations.electrical": "Eletricidade: pontos de luz, tomadas, iluminação e sancas",
            "services.installations.support": "Apoio técnico e substituição de componentes em remodelações",

            "services.cleaning.title": "Limpeza & Conservação de Ambientes",
            "services.cleaning.intro": "Cuidado final e manutenção contínua para entregar e conservar espaços prontos a utilizar.",
            "services.cleaning.postwork": "Limpeza pós-obra e remoção de resíduos de construção",
            "services.cleaning.deep": "Limpeza profunda e preparação de espaços para entrega",
            "services.cleaning.care": "Conservação contínua de imóveis e espaços comerciais",

            /* ---------- Navegação ---------- */

            "nav.home": "Início",
            "nav.solutions": "Soluções",
            "nav.services": "Serviços",
            "nav.about": "Sobre",
            "nav.gallery": "Galeria",
            "nav.contact": "Contacto",


            /* ---------- Hero ---------- */

            "hero.eyebrow":
                "REMODELAÇÕES · MANUTENÇÃO · BRICOLAGE · LIMPEZA",

            "hero.title":
                "SOMMA Soluções",

            "hero.subtitle":
                "Soluções especializadas para transformar, proteger e valorizar os seus espaços.",

            "hero.location":
                "Faro e toda a região do Algarve",

            "hero.whatsapp":
                "Pedir orçamento pelo WhatsApp",

            "hero.services":
                "Conhecer as nossas soluções",


            /* ---------- Soluções ---------- */

            "solutions.kicker":
                "O nosso trabalho",

            "solutions.title":
                "Principais soluções",

            "solutions.description":
                "Serviços especializados para valorizar, proteger e transformar os seus espaços, com destaque para microcimento, paredes decorativas, papel de parede e impermeabilização.",

            "solutions.microcement.title":
                "Microcimento",

            "solutions.microcement.text":
                "Revestimentos contemporâneos para interiores e exteriores, com acabamento elegante, contínuo e sofisticado.",

            "solutions.walls.title":
                "Paredes Decorativas",

            "solutions.walls.text":
                "Soluções decorativas para criar ambientes únicos, modernos e personalizados.",

            "solutions.wallpaper.title":
                "Papel de Parede",

            "solutions.wallpaper.text":
                "Aplicação de papel de parede para transformar ambientes com soluções decorativas, elegantes e personalizadas.",

            "solutions.waterproofing.title":
                "Impermeabilização",

            "solutions.waterproofing.text":
                "Proteção de lajes, coberturas, terraços, piscinas, reservatórios e estruturas de contenção de água.",

            "solutions.marble.title":
                "Restauração de Mármores",

            "solutions.marble.text":
                "Recuperação e valorização de superfícies em mármore, com atenção aos detalhes e aos acabamentos.",

            "solutions.screedplaster.title":
                "Betomilhas e Reboco Projetado",

            "solutions.screedplaster.text":
                "Execução de betomilhas e reboco projetado para preparação, regularização e acabamento de superfícies.",

            "solutions.electrical.title":
                "Eletricidade, Instalações e Reparações",

            "solutions.electrical.text":
                "Serviços de eletricidade, instalações, manutenção e reparações para habitações, espaços comerciais e outros imóveis.",

            "solutions.more":
                "Saber mais →",


            /* ---------- Serviços ---------- */

            "services.kicker":
                "Serviços",

            "services.title":
                "Soluções completas para o seu espaço",

            "services.description":
                "Um conjunto de serviços para construção, renovação, revestimentos, instalações, manutenção, reparações, proteção e conservação.",


            "services.finishes.title":
                "Revestimentos e Acabamentos",

            "services.finishes.microcement":
                "Microcimento",

            "services.finishes.walls":
                "Paredes decorativas",

            "services.finishes.wallpaper":
                "Papel de parede",

            "services.finishes.tiles":
                "Ladrilhos e revestimentos",

            "services.finishes.marble":
                "Restauração de mármores",


            "services.waterproofing.title":
                "Impermeabilização",

            "services.waterproofing.pools":
                "Impermeabilização e revestimento de piscinas",

            "services.waterproofing.structures":
                "Impermeabilização de reservatórios e estruturas de contenção de água",

            "services.waterproofing.roofs":
                "Impermeabilização de lajes, coberturas e terraços",

            "services.waterproofing.terraces":
                "Impermeabilização de terraços e lajes exteriores",

            "services.waterproofing.membrane":
                "Manta asfáltica e soluções de impermeabilização",


            "services.electrical.title":
                "Eletricidade, Instalações e Reparações",

            "services.electrical.electrical":
                "Instalações elétricas",

            "services.electrical.maintenance":
                "Manutenção elétrica",

            "services.electrical.plumbing":
                "Canalização",

            "services.electrical.waterheater":
                "Instalação de termoacumuladores",

            "services.electrical.taps":
                "Instalação e substituição de torneiras e misturadores",

            "services.electrical.repairs":
                "Reparações gerais",

            "services.electrical.unblocking":
                "Desentupimentos",


            "services.screedplaster.title":
                "Betomilhas e Reboco Projetado",

            "services.screedplaster.screed":
                "Execução de betomilhas",

            "services.screedplaster.floors":
                "Regularização de pavimentos",

            "services.screedplaster.surfaces":
                "Preparação de superfícies",

            "services.screedplaster.plaster":
                "Reboco projetado",

            "services.screedplaster.walls":
                "Regularização e preparação de paredes",

            "services.screedplaster.finishes":
                "Preparação para acabamentos",


            "services.cleaning.title":
                "Limpeza e Conservação de Ambientes",

            "services.cleaning.postconstruction":
                "Limpeza pós-obra",

            "services.cleaning.environment":
                "Limpeza e conservação de ambientes",


            /* ---------- Sobre ---------- */

            "about.kicker":
                "Sobre a empresa",

            "about.title":
                "Experiência que se transforma em soluções.",

            "about.text1":
                "A SOMMA Soluções nasce da união de experiência profissional acumulada em Portugal e no Brasil, com atuação em diferentes áreas da construção, manutenção e conservação.",

            "about.text2":
                "O nosso objetivo é oferecer um serviço profissional, responsável e atento aos detalhes, procurando compreender as necessidades de cada cliente e encontrar a solução adequada para cada projeto.",

            "about.experience":
                "anos de experiência",

            "about.countries":
                "Experiência em Portugal e Brasil",

            "about.solutions":
                "Soluções integradas",

            "about.brand":
                "Uma marca construída sobre experiência, dedicação e confiança.",


            /* ---------- Localização ---------- */

            "location.kicker":
                "Onde trabalhamos",

            "location.title":
                "Faro e toda a região do Algarve",

            "location.text":
                "Entre em contacto para saber como podemos ajudar no seu projeto.",


            /* ---------- Galeria ---------- */

            "gallery.kicker":
                "Portefólio",

            "gallery.title":
                "Galeria de trabalhos",

            "gallery.description":
                "Em breve apresentaremos alguns dos nossos projetos e trabalhos realizados.",

            "gallery.placeholder.title":
                "Os nossos trabalhos",

            "gallery.placeholder.text":
                "Estamos a preparar uma seleção de projetos para apresentar aqui.",


            /* ---------- Contacto ---------- */

            "contact.kicker":
                "Fale connosco",

            "contact.title":
                "Vamos conversar sobre o seu projeto?",

            "contact.description":
                "Entre em contacto para solicitar informações ou pedir um orçamento.",

            "contact.instagram":
                "Link será adicionado brevemente",

            "contact.facebook":
                "Link será adicionado brevemente",


            /* ---------- Formulário ---------- */

            "form.name":
                "Nome",

            "form.namePlaceholder":
                "O seu nome",

            "form.email":
                "E-mail",

            "form.emailPlaceholder":
                "O seu e-mail",

            "form.phone":
                "Telefone",

            "form.phonePlaceholder":
                "O seu telefone",

            "form.service":
                "Serviço pretendido",

            "form.serviceSelect":
                "Selecione um serviço",

            "form.electrical":
                "Eletricidade",

            "form.installations":
                "Instalações",

            "form.repairs":
                "Reparações",

            "form.screedPlaster":
                "Betomilhas e Reboco Projetado",

            "form.other":
                "Outro",

            "form.message":
                "Mensagem",

            "form.messagePlaceholder":
                "Conte-nos brevemente o que precisa.",

            "form.submit":
                "Enviar mensagem",

            "form.note":
                "Poderá também contactar-nos diretamente pelo WhatsApp.",


            /* ---------- CTA ---------- */

            "cta.kicker":
                "SOMMA Soluções",

            "cta.title":
                "A soma de experiência, técnica e dedicação.",

            "cta.text":
                "Construção, revestimentos, instalações, manutenção, reparações e limpeza para cuidar dos seus espaços.",

            "cta.button":
                "Falar pelo WhatsApp",


            /* ---------- Rodapé ---------- */

            "footer.tagline":
                "Construção · Revestimentos · Instalações · Manutenção · Reparações · Limpeza",

            "footer.navigation":
                "Navegação",

            "footer.social":
                "Redes sociais",

            "footer.contact":
                "Contacto",

            "footer.rights":
                "Todos os direitos reservados.",

            "footer.top":
                "Voltar ao topo ↑"

        },


        /* ===================================================
           ENGLISH
        =================================================== */

        en: {

            "nav.home": "Home",
            "nav.solutions": "Solutions",
            "nav.services": "Services",
            "nav.about": "About",
            "nav.gallery": "Gallery",
            "nav.contact": "Contact",

            "hero.eyebrow":
                "MICROCEMENT · WALLPAPER · WATERPROOFING",

            "hero.title":
                "SOMMA Solutions",

            "hero.subtitle":
                "Specialized solutions to transform, protect and enhance your spaces.",

            "hero.location":
                "Faro and throughout the Algarve region",

            "hero.whatsapp":
                "Request a quote via WhatsApp",

            "hero.services":
                "Discover our solutions",

            "solutions.kicker":
                "Our work",

            "solutions.title":
                "Main solutions",

            "solutions.description":
                "Specialized services to enhance, protect and transform your spaces, with a focus on microcement, decorative walls, wallpaper and waterproofing.",

            "solutions.microcement.title":
                "Microcement",

            "solutions.microcement.text":
                "Contemporary finishes for interiors and exteriors, with an elegant, seamless and sophisticated result.",

            "solutions.walls.title":
                "Decorative Walls",

            "solutions.walls.text":
                "Decorative solutions to create unique, modern and personalized environments.",

            "solutions.wallpaper.title":
                "Wallpaper",

            "solutions.wallpaper.text":
                "Wallpaper installation to transform spaces with elegant, decorative and personalized solutions.",

            "solutions.waterproofing.title":
                "Waterproofing",

            "solutions.waterproofing.text":
                "Protection for slabs, roofs, terraces, swimming pools, reservoirs and water-containment structures.",

            "solutions.marble.title":
                "Marble Restoration",

            "solutions.marble.text":
                "Restoration and enhancement of marble surfaces, with attention to detail and finishes.",

            "solutions.screedplaster.title":
                "Screeds and Spray Plaster",

            "solutions.screedplaster.text":
                "Screed and spray plaster work for surface preparation, leveling and finishing.",

            "solutions.electrical.title":
                "Electrical, Installation and Repair Services",

            "solutions.electrical.text":
                "Electrical, installation, maintenance and repair services for homes, commercial spaces and other properties.",

            "solutions.more":
                "Learn more →",

            "services.kicker":
                "Services",

            "services.title":
                "Complete solutions for your space",

            "services.description":
                "A range of services for construction, renovation, finishes, installations, maintenance, repairs, protection and conservation.",

            "services.finishes.title":
                "Finishes and Coatings",

            "services.finishes.microcement":
                "Microcement",

            "services.finishes.walls":
                "Decorative walls",

            "services.finishes.wallpaper":
                "Wallpaper",

            "services.finishes.tiles":
                "Tiles and wall finishes",

            "services.finishes.marble":
                "Marble restoration",

            "services.waterproofing.title":
                "Waterproofing",

            "services.waterproofing.pools":
                "Swimming pool waterproofing and finishes",

            "services.waterproofing.structures":
                "Reservoir and water-containment structure waterproofing",

            "services.waterproofing.roofs":
                "Slab, roof and terrace waterproofing",

            "services.waterproofing.terraces":
                "Terrace and exterior slab waterproofing",

            "services.waterproofing.membrane":
                "Bituminous membranes and waterproofing solutions",

            "services.electrical.title":
                "Electrical, Installation and Repair Services",

            "services.electrical.electrical":
                "Electrical installations",

            "services.electrical.maintenance":
                "Electrical maintenance",

            "services.electrical.plumbing":
                "Plumbing",

            "services.electrical.waterheater":
                "Water heater installation",

            "services.electrical.taps":
                "Tap and mixer installation and replacement",

            "services.electrical.repairs":
                "General repairs",

            "services.electrical.unblocking":
                "Drain unblocking",

            "services.screedplaster.title":
                "Screeds and Spray Plaster",

            "services.screedplaster.screed":
                "Screed installation",

            "services.screedplaster.floors":
                "Floor leveling",

            "services.screedplaster.surfaces":
                "Surface preparation",

            "services.screedplaster.plaster":
                "Spray plaster",

            "services.screedplaster.walls":
                "Wall leveling and preparation",

            "services.screedplaster.finishes":
                "Preparation for finishes",

            "services.cleaning.title":
                "Environment Cleaning and Conservation",

            "services.cleaning.postconstruction":
                "Post-construction cleaning",

            "services.cleaning.environment":
                "Environment cleaning and conservation",

            "about.kicker":
                "About the company",

            "about.title":
                "Experience transformed into solutions.",

            "about.text1":
                "SOMMA Solutions was created from professional experience built in Portugal and Brazil, working across different areas of construction, maintenance and conservation.",

            "about.text2":
                "Our goal is to provide a professional, responsible service with attention to detail, understanding each client's needs and finding the right solution for every project.",

            "about.experience":
                "years of experience",

            "about.countries":
                "Experience in Portugal and Brazil",

            "about.solutions":
                "Integrated solutions",

            "about.brand":
                "A brand built on experience, dedication and trust.",

            "location.kicker":
                "Where we work",

            "location.title":
                "Faro and throughout the Algarve region",

            "location.text":
                "Get in touch to find out how we can help with your project.",

            "gallery.kicker":
                "Portfolio",

            "gallery.title":
                "Project gallery",

            "gallery.description":
                "We will soon present some of our projects and completed work.",

            "gallery.placeholder.title":
                "Our work",

            "gallery.placeholder.text":
                "We are preparing a selection of projects to present here.",

            "contact.kicker":
                "Get in touch",

            "contact.title":
                "Let's talk about your project?",

            "contact.description":
                "Contact us for information or to request a quote.",

            "contact.instagram":
                "Link will be added soon",

            "contact.facebook":
                "Link will be added soon",

            "form.name":
                "Name",

            "form.namePlaceholder":
                "Your name",

            "form.email":
                "Email",

            "form.emailPlaceholder":
                "Your email",

            "form.phone":
                "Phone",

            "form.phonePlaceholder":
                "Your phone number",

            "form.service":
                "Service required",

            "form.serviceSelect":
                "Select a service",

            "form.electrical":
                "Electrical",

            "form.installations":
                "Installations",

            "form.repairs":
                "Repairs",

            "form.screedPlaster":
                "Screeds and Spray Plaster",

            "form.other":
                "Other",

            "form.message":
                "Message",

            "form.messagePlaceholder":
                "Briefly tell us what you need.",

            "form.submit":
                "Send message",

            "form.note":
                "You can also contact us directly via WhatsApp.",

            "cta.kicker":
                "SOMMA Solutions",

            "cta.title":
                "The sum of experience, technique and dedication.",

            "cta.text":
                "Construction, finishes, installations, maintenance, repairs and cleaning to take care of your spaces.",

            "cta.button":
                "Contact us via WhatsApp",

            "footer.tagline":
                "Construction · Finishes · Installations · Maintenance · Repairs · Cleaning",

            "footer.navigation":
                "Navigation",

            "footer.social":
                "Social media",

            "footer.contact":
                "Contact",

            "footer.rights":
                "All rights reserved.",

            "footer.top":
                "Back to top ↑"

        },


        /* ===================================================
           FRANÇAIS
        =================================================== */

        fr: {

            "nav.home": "Accueil",
            "nav.solutions": "Solutions",
            "nav.services": "Services",
            "nav.about": "À propos",
            "nav.gallery": "Galerie",
            "nav.contact": "Contact",

            "hero.eyebrow":
                "MICROCIMENT · PAPIER PEINT · IMPERMÉABILISATION",

            "hero.title":
                "SOMMA Solutions",

            "hero.subtitle":
                "Des solutions spécialisées pour transformer, protéger et valoriser vos espaces.",

            "hero.location":
                "Faro et toute la région de l'Algarve",

            "hero.whatsapp":
                "Demander un devis via WhatsApp",

            "hero.services":
                "Découvrir nos solutions",

            "solutions.kicker":
                "Notre travail",

            "solutions.title":
                "Principales solutions",

            "solutions.description":
                "Des services spécialisés pour valoriser, protéger et transformer vos espaces, avec un accent sur le microciment, les murs décoratifs, le papier peint et l'imperméabilisation.",

            "solutions.microcement.title":
                "Microciment",

            "solutions.microcement.text":
                "Revêtements contemporains pour intérieurs et extérieurs, avec une finition élégante, continue et sophistiquée.",

            "solutions.walls.title":
                "Murs Décoratifs",

            "solutions.walls.text":
                "Des solutions décoratives pour créer des espaces uniques, modernes et personnalisés.",

            "solutions.wallpaper.title":
                "Papier Peint",

            "solutions.wallpaper.text":
                "Pose de papier peint pour transformer les espaces avec des solutions décoratives, élégantes et personnalisées.",

            "solutions.waterproofing.title":
                "Imperméabilisation",

            "solutions.waterproofing.text":
                "Protection des dalles, toitures, terrasses, piscines, réservoirs et structures de retenue d'eau.",

            "solutions.marble.title":
                "Restauration du Marbre",

            "solutions.marble.text":
                "Restauration et valorisation des surfaces en marbre, avec une attention particulière aux détails et aux finitions.",

            "solutions.screedplaster.title":
                "Chapes et Enduit Projeté",

            "solutions.screedplaster.text":
                "Réalisation de chapes et d'enduits projetés pour la préparation, la régularisation et la finition des surfaces.",

            "solutions.electrical.title":
                "Électricité, Installations et Réparations",

            "solutions.electrical.text":
                "Services d'électricité, d'installation, d'entretien et de réparation pour les habitations, locaux commerciaux et autres biens.",

            "solutions.more":
                "En savoir plus →",

            "services.kicker":
                "Services",

            "services.title":
                "Des solutions complètes pour votre espace",

            "services.description":
                "Un ensemble de services pour la construction, la rénovation, les revêtements, les installations, l'entretien, les réparations, la protection et la conservation.",

            "services.finishes.title":
                "Revêtements et Finitions",

            "services.finishes.microcement":
                "Microciment",

            "services.finishes.walls":
                "Murs décoratifs",

            "services.finishes.wallpaper":
                "Papier peint",

            "services.finishes.tiles":
                "Carrelage et revêtements",

            "services.finishes.marble":
                "Restauration du marbre",

            "services.waterproofing.title":
                "Imperméabilisation",

            "services.waterproofing.pools":
                "Imperméabilisation et revêtement des piscines",

            "services.waterproofing.structures":
                "Imperméabilisation des réservoirs et structures de retenue d'eau",

            "services.waterproofing.roofs":
                "Imperméabilisation des dalles, toitures et terrasses",

            "services.waterproofing.terraces":
                "Imperméabilisation des terrasses et dalles extérieures",

            "services.waterproofing.membrane":
                "Membrane bitumineuse et solutions d'imperméabilisation",

            "services.electrical.title":
                "Électricité, Installations et Réparations",

            "services.electrical.electrical":
                "Installations électriques",

            "services.electrical.maintenance":
                "Entretien électrique",

            "services.electrical.plumbing":
                "Plomberie",

            "services.electrical.waterheater":
                "Installation de chauffe-eau",

            "services.electrical.taps":
                "Installation et remplacement de robinets et mitigeurs",

            "services.electrical.repairs":
                "Réparations générales",

            "services.electrical.unblocking":
                "Débouchage",

            "services.screedplaster.title":
                "Chapes et Enduit Projeté",

            "services.screedplaster.screed":
                "Réalisation de chapes",

            "services.screedplaster.floors":
                "Régularisation des sols",

            "services.screedplaster.surfaces":
                "Préparation des surfaces",

            "services.screedplaster.plaster":
                "Enduit projeté",

            "services.screedplaster.walls":
                "Régularisation et préparation des murs",

            "services.screedplaster.finishes":
                "Préparation pour les finitions",

            "services.cleaning.title":
                "Nettoyage et Conservation des Environnements",

            "services.cleaning.postconstruction":
                "Nettoyage après travaux",

            "services.cleaning.environment":
                "Nettoyage et conservation des environnements",

            "about.kicker":
                "À propos de l'entreprise",

            "about.title":
                "L'expérience transformée en solutions.",

            "about.text1":
                "SOMMA Solutions est née de l'union d'une expérience professionnelle acquise au Portugal et au Brésil, dans différents domaines de la construction, de l'entretien et de la conservation.",

            "about.text2":
                "Notre objectif est d'offrir un service professionnel, responsable et attentif aux détails, en comprenant les besoins de chaque client et en recherchant la solution adaptée à chaque projet.",

            "about.experience":
                "ans d'expérience",

            "about.countries":
                "Expérience au Portugal et au Brésil",

            "about.solutions":
                "Solutions intégrées",

            "about.brand":
                "Une marque construite sur l'expérience, le dévouement et la confiance.",

            "location.kicker":
                "Où nous travaillons",

            "location.title":
                "Faro et toute la région de l'Algarve",

            "location.text":
                "Contactez-nous pour savoir comment nous pouvons vous aider dans votre projet.",

            "gallery.kicker":
                "Portfolio",

            "gallery.title":
                "Galerie de projets",

            "gallery.description":
                "Nous présenterons bientôt certains de nos projets et travaux réalisés.",

            "gallery.placeholder.title":
                "Nos travaux",

            "gallery.placeholder.text":
                "Nous préparons une sélection de projets à présenter ici.",

            "contact.kicker":
                "Contactez-nous",

            "contact.title":
                "Parlons de votre projet ?",

            "contact.description":
                "Contactez-nous pour obtenir des informations ou demander un devis.",

            "contact.instagram":
                "Lien bientôt disponible",

            "contact.facebook":
                "Lien bientôt disponible",

            "form.name":
                "Nom",

            "form.namePlaceholder":
                "Votre nom",

            "form.email":
                "E-mail",

            "form.emailPlaceholder":
                "Votre e-mail",

            "form.phone":
                "Téléphone",

            "form.phonePlaceholder":
                "Votre téléphone",

            "form.service":
                "Service souhaité",

            "form.serviceSelect":
                "Sélectionnez un service",

            "form.electrical":
                "Électricité",

            "form.installations":
                "Installations",

            "form.repairs":
                "Réparations",

            "form.screedPlaster":
                "Chapes et Enduit Projeté",

            "form.other":
                "Autre",

            "form.message":
                "Message",

            "form.messagePlaceholder":
                "Décrivez brièvement votre besoin.",

            "form.submit":
                "Envoyer le message",

            "form.note":
                "Vous pouvez également nous contacter directement via WhatsApp.",

            "cta.kicker":
                "SOMMA Solutions",

            "cta.title":
                "La somme de l'expérience, de la technique et du dévouement.",

            "cta.text":
                "Construction, revêtements, installations, entretien, réparations et nettoyage pour prendre soin de vos espaces.",

            "cta.button":
                "Nous contacter via WhatsApp",

            "footer.tagline":
                "Construction · Revêtements · Installations · Entretien · Réparations · Nettoyage",

            "footer.navigation":
                "Navigation",

            "footer.social":
                "Réseaux sociaux",

            "footer.contact":
                "Contact",

            "footer.rights":
                "Tous droits réservés.",

            "footer.top":
                "Retour en haut ↑"

        },


        /* ===================================================
           DEUTSCH
        =================================================== */

        de: {

            "nav.home": "Startseite",
            "nav.solutions": "Lösungen",
            "nav.services": "Leistungen",
            "nav.about": "Über uns",
            "nav.gallery": "Galerie",
            "nav.contact": "Kontakt",

            "hero.eyebrow":
                "MIKROZEMENT · TAPETEN · ABDICHTUNG",

            "hero.title":
                "SOMMA Lösungen",

            "hero.subtitle":
                "Spezialisierte Lösungen, um Ihre Räume zu gestalten, zu schützen und aufzuwerten.",

            "hero.location":
                "Faro und die gesamte Algarve-Region",

            "hero.whatsapp":
                "Angebot über WhatsApp anfordern",

            "hero.services":
                "Unsere Lösungen entdecken",

            "solutions.kicker":
                "Unsere Arbeit",

            "solutions.title":
                "Hauptlösungen",

            "solutions.description":
                "Spezialisierte Dienstleistungen zur Aufwertung, zum Schutz und zur Gestaltung Ihrer Räume, mit Schwerpunkt auf Mikrozement, dekorativen Wänden, Tapeten und Abdichtungen.",

            "solutions.microcement.title":
                "Mikrozement",

            "solutions.microcement.text":
                "Zeitgemäße Beschichtungen für Innen- und Außenbereiche mit einer eleganten, durchgehenden und hochwertigen Oberfläche.",

            "solutions.walls.title":
                "Dekorative Wände",

            "solutions.walls.text":
                "Dekorative Lösungen für einzigartige, moderne und individuelle Räume.",

            "solutions.wallpaper.title":
                "Tapeten",

            "solutions.wallpaper.text":
                "Professionelle Tapezierung zur Gestaltung eleganter und individueller Räume.",

            "solutions.waterproofing.title":
                "Abdichtung",

            "solutions.waterproofing.text":
                "Schutz von Decken, Dächern, Terrassen, Schwimmbädern, Behältern und Wasserhalteanlagen.",

            "solutions.marble.title":
                "Marmorrestaurierung",

            "solutions.marble.text":
                "Restaurierung und Aufwertung von Marmoroberflächen mit besonderer Aufmerksamkeit für Details und Oberflächen.",

            "solutions.screedplaster.title":
                "Estrich und Spritzputz",

            "solutions.screedplaster.text":
                "Ausführung von Estrich und Spritzputz zur Vorbereitung, Ausgleichung und Fertigstellung von Oberflächen.",

            "solutions.electrical.title":
                "Elektro-, Installations- und Reparaturarbeiten",

            "solutions.electrical.text":
                "Elektroarbeiten, Installationen, Wartung und Reparaturen für Wohnungen, Geschäftsräume und andere Immobilien.",

            "solutions.more":
                "Mehr erfahren →",

            "services.kicker":
                "Leistungen",

            "services.title":
                "Komplette Lösungen für Ihre Räume",

            "services.description":
                "Ein umfassendes Angebot für Bau, Renovierung, Beschichtungen, Installationen, Wartung, Reparaturen, Schutz und Erhaltung.",

            "services.finishes.title":
                "Beschichtungen und Oberflächen",

            "services.finishes.microcement":
                "Mikrozement",

            "services.finishes.walls":
                "Dekorative Wände",

            "services.finishes.wallpaper":
                "Tapeten",

            "services.finishes.tiles":
                "Fliesen und Wandbeläge",

            "services.finishes.marble":
                "Marmorrestaurierung",

            "services.waterproofing.title":
                "Abdichtung",

            "services.waterproofing.pools":
                "Abdichtung und Beschichtung von Schwimmbädern",

            "services.waterproofing.structures":
                "Abdichtung von Behältern und Wasserhalteanlagen",

            "services.waterproofing.roofs":
                "Abdichtung von Decken, Dächern und Terrassen",

            "services.waterproofing.terraces":
                "Abdichtung von Terrassen und Außenflächen",

            "services.waterproofing.membrane":
                "Bitumenbahnen und Abdichtungslösungen",

            "services.electrical.title":
                "Elektro-, Installations- und Reparaturarbeiten",

            "services.electrical.electrical":
                "Elektroinstallationen",

            "services.electrical.maintenance":
                "Elektrowartung",

            "services.electrical.plumbing":
                "Sanitärarbeiten",

            "services.electrical.waterheater":
                "Installation von Warmwasserspeichern",

            "services.electrical.taps":
                "Installation und Austausch von Armaturen und Mischbatterien",

            "services.electrical.repairs":
                "Allgemeine Reparaturen",

            "services.electrical.unblocking":
                "Abflussentstopfung",

            "services.screedplaster.title":
                "Estrich und Spritzputz",

            "services.screedplaster.screed":
                "Estricharbeiten",

            "services.screedplaster.floors":
                "Bodenausgleich",

            "services.screedplaster.surfaces":
                "Oberflächenvorbereitung",

            "services.screedplaster.plaster":
                "Spritzputz",

            "services.screedplaster.walls":
                "Ausgleich und Vorbereitung von Wänden",

            "services.screedplaster.finishes":
                "Vorbereitung für Oberflächen",

            "services.cleaning.title":
                "Reinigung und Pflege von Räumen",

            "services.cleaning.postconstruction":
                "Bauendreinigung",

            "services.cleaning.environment":
                "Reinigung und Pflege von Räumen",

            "about.kicker":
                "Über das Unternehmen",

            "about.title":
                "Erfahrung, die zu Lösungen wird.",

            "about.text1":
                "SOMMA Lösungen entstand aus langjähriger Berufserfahrung in Portugal und Brasilien in verschiedenen Bereichen des Bauwesens, der Wartung und der Instandhaltung.",

            "about.text2":
                "Unser Ziel ist es, einen professionellen, verantwortungsvollen und detailorientierten Service zu bieten, die Bedürfnisse jedes Kunden zu verstehen und für jedes Projekt die passende Lösung zu finden.",

            "about.experience":
                "Jahre Erfahrung",

            "about.countries":
                "Erfahrung in Portugal und Brasilien",

            "about.solutions":
                "Integrierte Lösungen",

            "about.brand":
                "Eine Marke, aufgebaut auf Erfahrung, Engagement und Vertrauen.",

            "location.kicker":
                "Unser Einsatzgebiet",

            "location.title":
                "Faro und die gesamte Algarve-Region",

            "location.text":
                "Kontaktieren Sie uns, um zu erfahren, wie wir Sie bei Ihrem Projekt unterstützen können.",

            "gallery.kicker":
                "Portfolio",

            "gallery.title":
                "Projektgalerie",

            "gallery.description":
                "Wir werden hier bald einige unserer Projekte und ausgeführten Arbeiten präsentieren.",

            "gallery.placeholder.title":
                "Unsere Arbeiten",

            "gallery.placeholder.text":
                "Wir bereiten derzeit eine Auswahl unserer Projekte vor.",

            "contact.kicker":
                "Kontaktieren Sie uns",

            "contact.title":
                "Sprechen wir über Ihr Projekt?",

            "contact.description":
                "Kontaktieren Sie uns für weitere Informationen oder ein Angebot.",

            "contact.instagram":
                "Link wird demnächst hinzugefügt",

            "contact.facebook":
                "Link wird demnächst hinzugefügt",

            "form.name":
                "Name",

            "form.namePlaceholder":
                "Ihr Name",

            "form.email":
                "E-Mail",

            "form.emailPlaceholder":
                "Ihre E-Mail",

            "form.phone":
                "Telefon",

            "form.phonePlaceholder":
                "Ihre Telefonnummer",

            "form.service":
                "Gewünschte Leistung",

            "form.serviceSelect":
                "Leistung auswählen",

            "form.electrical":
                "Elektroarbeiten",

            "form.installations":
                "Installationen",

            "form.repairs":
                "Reparaturen",

            "form.screedPlaster":
                "Estrich und Spritzputz",

            "form.other":
                "Andere",

            "form.message":
                "Nachricht",

            "form.messagePlaceholder":
                "Beschreiben Sie kurz, was Sie benötigen.",

            "form.submit":
                "Nachricht senden",

            "form.note":
                "Sie können uns auch direkt über WhatsApp kontaktieren.",

            "cta.kicker":
                "SOMMA Lösungen",

            "cta.title":
                "Die Summe aus Erfahrung, Technik und Engagement.",

            "cta.text":
                "Bau, Beschichtungen, Installationen, Wartung, Reparaturen und Reinigung für Ihre Räume.",

            "cta.button":
                "Über WhatsApp kontaktieren",

            "footer.tagline":
                "Bau · Beschichtungen · Installationen · Wartung · Reparaturen · Reinigung",

            "footer.navigation":
                "Navigation",

            "footer.social":
                "Soziale Netzwerke",

            "footer.contact":
                "Kontakt",

            "footer.rights":
                "Alle Rechte vorbehalten.",

            "footer.top":
                "Nach oben ↑"

        },


        /* ===================================================
           РУССКИЙ
        =================================================== */

        ru: {

            "nav.home":
                "Главная",

            "nav.solutions":
                "Решения",

            "nav.services":
                "Услуги",

            "nav.about":
                "О компании",

            "nav.gallery":
                "Галерея",

            "nav.contact":
                "Контакты",


            /* ---------- Hero ---------- */

            "hero.eyebrow":
                "МИКРОЦЕМЕНТ · ОБОИ · ГИДРОИЗОЛЯЦИЯ",

            "hero.title":
                "SOMMA Решения",

            "hero.subtitle":
                "Специализированные решения для преображения, защиты и повышения ценности ваших пространств.",

            "hero.location":
                "Фару и весь регион Алгарве",

            "hero.whatsapp":
                "Запросить смету через WhatsApp",

            "hero.services":
                "Познакомиться с нашими решениями",


            /* ---------- Решения ---------- */

            "solutions.kicker":
                "Наша работа",

            "solutions.title":
                "Основные решения",

            "solutions.description":
                "Специализированные услуги для улучшения, защиты и преобразования ваших пространств, с акцентом на микроцемент, декоративные стены, обои и гидроизоляцию.",

            "solutions.microcement.title":
                "Микроцемент",

            "solutions.microcement.text":
                "Современные покрытия для интерьеров и экстерьеров с элегантной, бесшовной и изысканной отделкой.",

            "solutions.walls.title":
                "Декоративные стены",

            "solutions.walls.text":
                "Декоративные решения для создания уникальных, современных и индивидуальных пространств.",

            "solutions.wallpaper.title":
                "Обои",

            "solutions.wallpaper.text":
                "Профессиональная поклейка обоев для преображения помещений с помощью элегантных, декоративных и индивидуальных решений.",

            "solutions.waterproofing.title":
                "Гидроизоляция",

            "solutions.waterproofing.text":
                "Защита плит перекрытия, кровель, террас, бассейнов, резервуаров и конструкций для удержания воды.",

            "solutions.marble.title":
                "Реставрация мрамора",

            "solutions.marble.text":
                "Восстановление и улучшение мраморных поверхностей с особым вниманием к деталям и качеству отделки.",

            "solutions.screedplaster.title":
                "Стяжка и машинная штукатурка",

            "solutions.screedplaster.text":
                "Выполнение стяжки и машинной штукатурки для подготовки, выравнивания и отделки поверхностей.",

            "solutions.electrical.title":
                "Электрика, установка и ремонт",

            "solutions.electrical.text":
                "Электромонтажные, установочные, технические и ремонтные работы для жилых, коммерческих и других объектов.",

            "solutions.more":
                "Подробнее →",


            /* ---------- Услуги ---------- */

            "services.kicker":
                "Услуги",

            "services.title":
                "Комплексные решения для вашего пространства",

            "services.description":
                "Комплекс услуг в области строительства, ремонта, отделки, установки, обслуживания, ремонта, защиты и ухода за объектами.",


            "services.finishes.title":
                "Покрытия и отделка",

            "services.finishes.microcement":
                "Микроцемент",

            "services.finishes.walls":
                "Декоративные стены",

            "services.finishes.wallpaper":
                "Обои",

            "services.finishes.tiles":
                "Плитка и облицовочные покрытия",

            "services.finishes.marble":
                "Реставрация мрамора",


            "services.waterproofing.title":
                "Гидроизоляция",

            "services.waterproofing.pools":
                "Гидроизоляция и облицовка бассейнов",

            "services.waterproofing.structures":
                "Гидроизоляция резервуаров и конструкций для удержания воды",

            "services.waterproofing.roofs":
                "Гидроизоляция плит, кровель и террас",

            "services.waterproofing.terraces":
                "Гидроизоляция террас и наружных плит",

            "services.waterproofing.membrane":
                "Битумная мембрана и решения для гидроизоляции",


            "services.electrical.title":
                "Электрика, установка и ремонт",

            "services.electrical.electrical":
                "Электрические установки",

            "services.electrical.maintenance":
                "Техническое обслуживание электрооборудования",

            "services.electrical.plumbing":
                "Сантехнические работы",

            "services.electrical.waterheater":
                "Установка водонагревателей",

            "services.electrical.taps":
                "Установка и замена кранов и смесителей",

            "services.electrical.repairs":
                "Общие ремонтные работы",

            "services.electrical.unblocking":
                "Прочистка засоров",


            "services.screedplaster.title":
                "Стяжка и машинная штукатурка",

            "services.screedplaster.screed":
                "Выполнение стяжки",

            "services.screedplaster.floors":
                "Выравнивание полов",

            "services.screedplaster.surfaces":
                "Подготовка поверхностей",

            "services.screedplaster.plaster":
                "Машинная штукатурка",

            "services.screedplaster.walls":
                "Выравнивание и подготовка стен",

            "services.screedplaster.finishes":
                "Подготовка поверхностей к отделке",


            "services.cleaning.title":
                "Уборка и уход за помещениями",

            "services.cleaning.postconstruction":
                "Уборка после строительных работ",

            "services.cleaning.environment":
                "Уборка и уход за помещениями",


            /* ---------- О компании ---------- */

            "about.kicker":
                "О компании",

            "about.title":
                "Опыт, превращённый в решения.",

            "about.text1":
                "SOMMA Solutions объединяет профессиональный опыт, накопленный в Португалии и Бразилии, в различных областях строительства, обслуживания и ухода за объектами.",

            "about.text2":
                "Наша цель — предоставлять профессиональные и ответственные услуги с вниманием к деталям, понимая потребности каждого клиента и находя подходящее решение для каждого проекта.",

            "about.experience":
                "лет опыта",

            "about.countries":
                "Опыт работы в Португалии и Бразилии",

            "about.solutions":
                "Комплексные решения",

            "about.brand":
                "Бренд, созданный на основе опыта, преданности делу и доверия.",


            /* ---------- Местоположение ---------- */

            "location.kicker":
                "Где мы работаем",

            "location.title":
                "Фару и весь регион Алгарве",

            "location.text":
                "Свяжитесь с нами, чтобы узнать, как мы можем помочь в вашем проекте.",


            /* ---------- Галерея ---------- */

            "gallery.kicker":
                "Портфолио",

            "gallery.title":
                "Галерея работ",

            "gallery.description":
                "Скоро мы представим здесь некоторые из наших проектов и выполненных работ.",

            "gallery.placeholder.title":
                "Наши работы",

            "gallery.placeholder.text":
                "Мы готовим подборку проектов для представления здесь.",


            /* ---------- Контакты ---------- */

            "contact.kicker":
                "Свяжитесь с нами",

            "contact.title":
                "Обсудим ваш проект?",

            "contact.description":
                "Свяжитесь с нами, чтобы получить дополнительную информацию или запросить смету.",

            "contact.instagram":
                "Ссылка будет добавлена в ближайшее время",

            "contact.facebook":
                "Ссылка будет добавлена в ближайшее время",


            /* ---------- Форма ---------- */

            "form.name":
                "Имя",

            "form.namePlaceholder":
                "Ваше имя",

            "form.email":
                "Электронная почта",

            "form.emailPlaceholder":
                "Ваш e-mail",

            "form.phone":
                "Телефон",

            "form.phonePlaceholder":
                "Ваш номер телефона",

            "form.service":
                "Необходимая услуга",

            "form.serviceSelect":
                "Выберите услугу",

            "form.electrical":
                "Электрика",

            "form.installations":
                "Установки",

            "form.repairs":
                "Ремонт",

            "form.screedPlaster":
                "Стяжка и машинная штукатурка",

            "form.other":
                "Другое",

            "form.message":
                "Сообщение",

            "form.messagePlaceholder":
                "Кратко опишите, что вам необходимо.",

            "form.submit":
                "Отправить сообщение",

            "form.note":
                "Вы также можете связаться с нами напрямую через WhatsApp.",


            /* ---------- CTA ---------- */

            "cta.kicker":
                "SOMMA Solutions",

            "cta.title":
                "Сочетание опыта, техники и преданности делу.",

            "cta.text":
                "Строительство, отделка, установки, обслуживание, ремонт и уборка для заботы о ваших пространствах.",

            "cta.button":
                "Связаться через WhatsApp",


            /* ---------- Нижний колонтитул ---------- */

            "footer.tagline":
                "Строительство · Отделка · Установки · Обслуживание · Ремонт · Уборка",

            "footer.navigation":
                "Навигация",

            "footer.social":
                "Социальные сети",

            "footer.contact":
                "Контакты",

            "footer.rights":
                "Все права защищены.",

            "footer.top":
                "Вернуться наверх ↑"

        }
    };


    /* =====================================================
       10. TRADUÇÃO DE TEXTO
    ===================================================== */

    function applyLanguage(language) {

        if (!translations[language]) {

            language = "pt";

        }

        const dictionary = translations[language];


        /* ---------- Textos ---------- */

        const elements =
            document.querySelectorAll("[data-i18n]");

        elements.forEach((element) => {

            const key = element.getAttribute("data-i18n");

            if (
                Object.prototype.hasOwnProperty.call(
                    dictionary,
                    key
                )
            ) {

                element.textContent = dictionary[key];

            }

        });


        /* ---------- Placeholders ---------- */

        const placeholderElements =
            document.querySelectorAll(
                "[data-i18n-placeholder]"
            );

        placeholderElements.forEach((element) => {

            const key =
                element.getAttribute(
                    "data-i18n-placeholder"
                );

            if (
                Object.prototype.hasOwnProperty.call(
                    dictionary,
                    key
                )
            ) {

                element.placeholder = dictionary[key];

            }

        });


        /* ---------- Idioma do documento ---------- */

        const html =
            document.documentElement;

        const htmlLanguages = {
            pt: "pt-PT",
            en: "en",
            fr: "fr",
            de: "de",
            ru: "ru"

        };

        html.lang =
            htmlLanguages[language] || "pt-PT";


        /* ---------- Botão de idioma ---------- */

        if (languageButton) {

            const languageLabels = {
                pt: "PT",
                en: "EN",
                fr: "FR",
                de: "DE",
                ru: "RU"

            };

            languageButton.textContent =
                languageLabels[language] || "PT";

        }


        /* ---------- Guardar preferência ---------- */

        try {

            localStorage.setItem(
                "somma-language",
                language
            );

        } catch (error) {

            console.warn(
                "Não foi possível guardar o idioma.",
                error
            );

        }


        closeLanguageMenu();

    }


    /* =====================================================
       11. SELEÇÃO DO IDIOMA
    ===================================================== */

    if (languageMenu) {

        const languageButtons =
            languageMenu.querySelectorAll(
                "[data-language]"
            );

        languageButtons.forEach((button) => {

            button.addEventListener("click", () => {

                const language =
                    button.getAttribute(
                        "data-language"
                    );

                applyLanguage(language);

            });

        });

    }


    /* =====================================================
         12. RECUPERAR IDIOMA GUARDADO
      ===================================================== */

    // Força Português (PT-PT) enquanto os outros idiomas estão ocultos
    applyLanguage("pt");

    /* =====================================================
       13. FORMULÁRIO DE CONTACTO
    ===================================================== */

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                const name =
                    document.querySelector("#name");

                const email =
                    document.querySelector("#email");

                const phone =
                    document.querySelector("#phone");

                const service =
                    document.querySelector("#service");

                const message =
                    document.querySelector("#message");


                const nameValue =
                    name ? name.value.trim() : "";

                const emailValue =
                    email ? email.value.trim() : "";

                const phoneValue =
                    phone ? phone.value.trim() : "";

                const serviceValue =
                    service ? service.value : "";

                const messageValue =
                    message ? message.value.trim() : "";


                if (
                    !nameValue ||
                    !emailValue ||
                    !messageValue
                ) {

                    return;

                }


                /*
                 * Neste momento o formulário ainda não possui
                 * um servidor/backend para receber os dados.
                 *
                 * Por isso, vamos encaminhar os dados para o
                 * WhatsApp da SOMMA.
                 */


                const whatsappNumber =
                    "351960123645";


                const serviceText =
                    service && service.options[
                        service.selectedIndex
                    ]
                        ? service.options[
                            service.selectedIndex
                        ].text
                        : "";


                const whatsappMessage =
                    [
                        "Olá, SOMMA Soluções!",
                        "",
                        `Nome: ${nameValue}`,
                        `E-mail: ${emailValue}`,
                        `Telefone: ${phoneValue || "Não informado"}`,
                        `Serviço: ${serviceText || "Não selecionado"}`,
                        "",
                        "Mensagem:",
                        messageValue
                    ].join("\n");


                const whatsappURL =
                    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        whatsappMessage
                    )}`;


                window.open(
                    whatsappURL,
                    "_blank",
                    "noopener,noreferrer"
                );

            }
        );

    }


    /* =====================================================
       14. FECHAR MENU AO CLICAR NO FUNDO
    ===================================================== */

    if (mainNavigation) {

        mainNavigation.addEventListener(
            "click",
            (event) => {

                if (
                    event.target === mainNavigation
                ) {

                    closeMobileMenu();

                }

            }
        );

    }


    /* =====================================================
       15. ATUALIZAÇÃO DO ARIA DO MENU
    ===================================================== */

    if (menuToggle) {

        menuToggle.setAttribute(
            "aria-expanded",
            mainNavigation &&
                mainNavigation.classList.contains(
                    "is-open"
                )
                ? "true"
                : "false"
        );

    }


    /* =====================================================
       16. ATUALIZAÇÃO DO ARIA DO IDIOMA
    ===================================================== */

    if (languageButton) {

        languageButton.setAttribute(
            "aria-expanded",
            languageSelector &&
                languageSelector.classList.contains(
                    "is-open"
                )
                ? "true"
                : "false"
        );

    }


    /* =====================================================
       17. LOG DE INICIALIZAÇÃO
    ===================================================== */

    console.log(
        "SOMMA Soluções — script.js carregado com sucesso."
    );


    /* =====================================================
       18. ANIMAÇÕES DE ENTRADA AO FAZER SCROLL
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".solution-card, " +
        ".service-category, " +
        ".about-content, " +
        ".about-brand, " +
        ".location-content, " +
        ".gallery-placeholder, " +
        ".contact-info, " +
        ".contact-form-wrapper, " +
        ".cta-content"
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal-on-scroll");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

});