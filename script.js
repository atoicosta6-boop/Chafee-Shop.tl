// ===== SCRIPT PRINCIPAL – Chafee Shop ho Tradusaun =====
(function() {
    'use strict';

    // ===== TRADUSAUN =====
    const translations = {
        'pt': {
            // Navbar
            'nav-home': 'Home',
            'nav-about': 'Sobre Nós',
            'nav-menu': 'Menu & Ordena',
            'nav-farmers': 'Produtór Lokál',
            'nav-cart': 'Karréta',
            
            // Hero
            'hero-title': 'Kafe Tradisional <span class="highlight">Timor-Leste</span>',
            'hero-subtitle': 'Hakerek ba protesuun kafe Timor-Leste nian, aprende kultura no suporta produtór lokál',
            'hero-btn-order': 'Ordena Agora',
            'hero-btn-farmers': 'Konese Produtór',
            'hero-motivation-title': 'Ita nia Motivasaun',
            'hero-motivation-text': 'Chafee Shop kria hodi suporta produtór kafe lokál iha Timor-Leste. Husi ordena kafe iha ami nia loja, ita bele ajuda hasa\'e produsaun agrikultura Timor-Leste nian, fornese rendimentu ba família sira, no preserva kultura kafee Timor nian.',
            
            // Features
            'features-title': 'Diferénsia Chafee Shop',
            'feature1-title': 'Kafe Orgániku',
            'feature1-text': 'Kafee prodús ho métodu tradisionál, la utiliza pesticida sintétiku, no fó prioridade ba sustentabilidade.',
            'feature2-title': 'Komérsiu Justu',
            'feature2-text': 'Ita servisu direta ho produtór lokál, garantia sira simu presiu ne\'ebé justu ba sira nia produtu.',
            'feature3-title': 'Pagamentu Fácil',
            'feature3-text': 'Ordena no selu ho QR Code deit, sistema ne\'ebé modernu no seguru ba kliente sira.',
            'feature4-title': 'Entrega Rápidu',
            'feature4-text': 'Entrega iha Dili laran durante oras 2, no ba distritu sira durante loron 1-2.',
            
            // Products
            'popular-title': 'Kafe Popular',
            'view-all': 'Haree menu kompletu',
            'product1-title': 'Kafe Arabica',
            'product2-title': 'Kafe Robusta',
            'product3-title': 'Kafe Timor Spesial',
            'product4-title': 'Letefoho Arabica',
            'product5-title': 'Maubisse Robusta',
            'product6-title': 'Liquiçá Honey',
            'product1-desc': 'Husi Ermera, sabor suave ho aroma florál.',
            'product2-desc': 'Husi Aileu, forte ho kafeína aas.',
            'product3-desc': 'Premium blend husi produtór lokál.',
            'product4-desc': 'Husi Ermera, prodús iha altitude 1500m.',
            'product5-desc': 'Kafe tradisionál ho prosesa natural.',
            'product6-desc': 'Prosesa ho métodu honey, sabor úniku.',
            'btn-cart': 'Tau iha karréta',
            
            // QR Section
            'qr-title': 'Ordena & Selu ho <span class="highlight">QR Code</span>',
            'qr-text': 'Scan QR Code ho ita nia smartphone atu ordena no selu. Sistema modernu no fácil!',
            'qr-step1': 'Hili kafe husi menu',
            'qr-step2': 'Tau iha karréta ordena',
            'qr-step3': 'Scan QR Code atu selu',
            'qr-step4': 'Simu konfirmasaun ordena',
            'qr-btn': 'Testa Sistema QR',
            'qr-caption': 'Scan me atu hare menu online',
            
            // Footer
            'footer-about': 'Kafe Tradisional Timor-Leste. Servisu direta ho produtór lokál atu hasa\'e agrikultura nasaun nian.',
            'footer-quicklinks': 'Ligasaun Rápidu',
            'footer-contact': 'Kontaktu Ami',
            'footer-newsletter': 'Newsletter',
            'footer-newsletter-text': 'Asina ba ami nia newsletter atu hetan informasaun foun kona-ba kafe no promosaun.',
            'footer-subscribe': 'Asina',
            'footer-rights': 'Direitu hotu-hotu preserva. Website dedikadu ba produtór agrikultura Timor-Leste.',
            'footer-term': 'Termu no Kondisaun',
            
            // About Page
            'about-title': 'Sobre <span class="highlight">Chafee Shop</span>',
            'about-subtitle': 'Konese ami nia istória, misaun no valor sira',
            'about-story-title': 'Ami nia Istória',
            'about-story-p1': 'Chafee Shop hahú iha tinan 2015 ho idea ki\'ik: atu ajuda produtór kafe lokál iha Timor-Leste atu hetan merkadu ne\'ebé justu no sustentável. Fundadór sira, grupu jovem timoroan ne\'ebé preokupa ho futuru agrikultura kafe nian, hahú ho kompra ki\'ik husi família produtór sira iha Ermera no Aileu.',
            'about-story-p2': 'Ho tempu, ami expande rede ba distritu sira seluk hanesan Liquiçá, Manufahi no Bobonaro. Agora ami servisu direta ho produtór na\'in-300 resin, ajuda sira hadi\'a kualidade kafe, prosesa ho padraun internasionál, no promove kultura kafee Timor-Leste ba mundu.',
            'about-story-p3': 'Chafee Shop la\'ós de\'it negósiu, maibé movimentu atu hasa\'e dignidade agrikultor lokál no preserva patrimóniu kafee nasaun nian.',
            'about-mission-title': 'Ami nia Misaun',
            'about-mission-text': 'Fornese plataforma ne\'ebé fasil ba konsumidor atu hetan kafe timoroan auténtiku, hodi garante produtór lokál simu presiu justu no suporta dezenvolvimentu komunidade agrikultura.',
            'about-vision-title': 'Ami nia Vizaun',
            'about-vision-text': 'Hasa\'e kafe Timor-Leste nu\'udar kafe premium iha merkadu internasionál, ne\'ebé rekonhesidu ho nia kualidade únika no istória riku husi produtór lokál.',
            'about-values-title': 'Valor Sira ne\'ebé Ami Kaer Metin',
            'value1-title': 'Integridade',
            'value1-text': 'Transparénsia iha presu no prátika negósiu.',
            'value2-title': 'Sustentabilidade',
            'value2-text': 'Proteje ambiente no prátika agrikultura ne\'ebé saudável.',
            'value3-title': 'Komunidade',
            'value3-text': 'Fortalece ligasaun entre produtór no konsumidor.',
            'value4-title': 'Kualidade',
            'value4-text': 'Standard aas ba kafe no servisu.',
            
            // Farmers Page
            'farmers-title': 'Produtór <span class="highlight">Lokál</span>',
            'farmers-subtitle': 'Konese sira ne\'ebé prodús kafe delísiosu ba ita',
            'farmers-intro': 'Chafee Shop servisu direta ho liu produtór 300 iha Timor-Leste. Sira mak ema ne\'ebé ho laran tomak kuda, kuidadu, no prosesa kafe ho qualidade aas. Husi ordena kafe iha ami, ita ajuda sustenta família sira no dezenvolve ekonomia lokál.',
            'farmer1-name': 'João da Costa',
            'farmer1-loc': 'Ermera, Letefoho',
            'farmer1-story': 'João prodús kafe arabika iha rai ho altitude 1500m. Nia utiliza métodu orgániku no transmite koñesimentu ba jerasaun foun.',
            'farmer1-prod': 'Produtu: Arabika',
            'farmer2-name': 'Maria Fernandes',
            'farmer2-loc': 'Aileu, Maubisse',
            'farmer2-story': 'Maria lidera grupu feto produtór kafe iha Aileu. Sira prodús robusta ho prosesa tradisionál ne\'ebé úniku.',
            'farmer2-prod': 'Produtu: Robusta',
            'farmer3-name': 'Carlos dos Santos',
            'farmer3-loc': 'Liquiçá, Bazartete',
            'farmer3-story': 'Carlos espesialista iha prosesa honey, ne\'ebé fó sabor manas no distinsaun ba kafe Liquiçá.',
            'farmer3-prod': 'Produtu: Honey Process',
            'farmer4-name': 'Ana Pereira',
            'farmer4-loc': 'Bobonaro, Maliana',
            'farmer4-story': 'Ana inova ho kafe orgániku sertifikadu, no aktiva iha asosiasaun produtór feto.',
            'farmer4-prod': 'Produtu: Orgániku',
            'farmer5-name': 'Pedro Alves',
            'farmer5-loc': 'Manufahi, Same',
            'farmer5-story': 'Pedro esperténsia tinan 30 iha kafe. Nia koñese variedade lokál no métudu prosesa tradisional.',
            'farmer5-prod': 'Produtu: Robusta, Arabika',
            'farmer6-name': 'Luisa Soares',
            'farmer6-loc': 'Covalima, Fatululik',
            'farmer6-story': 'Luisa esforsu atu reintroduz variedade kafe tradisionál ne\'ebé gasta ona, ho apoiu husi Chafee Shop.',
            'farmer6-prod': 'Produtu: Espesial',
            'support-title': 'Suporta Produtór Lokál',
            'support-text': 'Kada xícara kafe ne\'ebé ita hemu konta ba futuru produtór sira. Obrigado ba ita nia apoiu.',
            
            // Order Page
            'order-title': 'Menu <span class="highlight">Kafe</span>',
            'order-subtitle': 'Hili kafe favoritu no tau iha karréta',
            'filter-all': 'Hotu-hotu',
            'filter-arabica': 'Arabica',
            'filter-robusta': 'Robusta',
            'filter-special': 'Especial',
            'qr-checkout-title': 'Selu ho <span class="highlight">QR Code</span>',
            'qr-checkout-text': 'Bainhira ita hotu hili, klik "Checkout" iha karréta atu hetan QR Code pagamentu.',
            
            // Login Modal
            'login-title': 'Admin Login',
            'login-username': 'Username',
            'login-password': 'Password',
            'login-btn': 'Login',
            'login-cancel': 'Kansela',
            
            // Cart
            'cart-title': 'Karréta Ordena',
            'cart-empty': 'Karréta ordena vaziu.',
            'cart-total': 'Total: $',
            'cart-checkout': 'Checkout ho QR',
            'cart-clear': 'Hamoos karréta'
        },
        
        'en': {
            // Navbar
            'nav-home': 'Home',
            'nav-about': 'About Us',
            'nav-menu': 'Menu & Order',
            'nav-farmers': 'Local Farmers',
            'nav-cart': 'Cart',
            
            // Hero
            'hero-title': 'Traditional <span class="highlight">Timor-Leste</span> Coffee',
            'hero-subtitle': 'Support Timor-Leste coffee farmers, learn culture, and help local producers',
            'hero-btn-order': 'Order Now',
            'hero-btn-farmers': 'Meet Farmers',
            'hero-motivation-title': 'Our Motivation',
            'hero-motivation-text': 'Chafee Shop was created to support local coffee farmers in Timor-Leste. By ordering coffee from our shop, you help increase Timor-Leste\'s agricultural production, provide income for families, and preserve Timorese coffee culture.',
            
            // Features
            'features-title': 'Chafee Shop Difference',
            'feature1-title': 'Organic Coffee',
            'feature1-text': 'Coffee produced using traditional methods, no synthetic pesticides, prioritizing sustainability.',
            'feature2-title': 'Fair Trade',
            'feature2-text': 'We work directly with local farmers, ensuring they receive fair prices for their products.',
            'feature3-title': 'Easy Payment',
            'feature3-text': 'Order and pay with QR Code only, a modern and secure system for customers.',
            'feature4-title': 'Fast Delivery',
            'feature4-text': 'Delivery within Dili in 2 hours, to districts in 1-2 days.',
            
            // Products
            'popular-title': 'Popular Coffee',
            'view-all': 'View full menu',
            'product1-title': 'Arabica Coffee',
            'product2-title': 'Robusta Coffee',
            'product3-title': 'Special Timor Coffee',
            'product4-title': 'Letefoho Arabica',
            'product5-title': 'Maubisse Robusta',
            'product6-title': 'Liquiçá Honey',
            'product1-desc': 'From Ermera, smooth flavor with floral aroma.',
            'product2-desc': 'From Aileu, strong with high caffeine.',
            'product3-desc': 'Premium blend from local farmers.',
            'product4-desc': 'From Ermera, produced at 1500m altitude.',
            'product5-desc': 'Traditional coffee with natural processing.',
            'product6-desc': 'Honey process, unique flavor.',
            'btn-cart': 'Add to cart',
            
            // QR Section
            'qr-title': 'Order & Pay with <span class="highlight">QR Code</span>',
            'qr-text': 'Scan QR Code with your smartphone to order and pay. Modern and easy system!',
            'qr-step1': 'Choose coffee from menu',
            'qr-step2': 'Add to cart',
            'qr-step3': 'Scan QR Code to pay',
            'qr-step4': 'Receive order confirmation',
            'qr-btn': 'Try QR System',
            'qr-caption': 'Scan me to view online menu',
            
            // Footer
            'footer-about': 'Traditional Timor-Leste Coffee. Working directly with local farmers to develop national agriculture.',
            'footer-quicklinks': 'Quick Links',
            'footer-contact': 'Contact Us',
            'footer-newsletter': 'Newsletter',
            'footer-newsletter-text': 'Subscribe to our newsletter to get updates about coffee and promotions.',
            'footer-subscribe': 'Subscribe',
            'footer-rights': 'All rights reserved. Website dedicated to Timor-Leste agricultural farmers.',
            'footer-term': 'Terms & Conditions',
            
            // About Page
            'about-title': 'About <span class="highlight">Chafee Shop</span>',
            'about-subtitle': 'Know our story, mission and values',
            'about-story-title': 'Our Story',
            'about-story-p1': 'Chafee Shop started in 2015 with a small idea: to help local coffee farmers in Timor-Leste access a fair and sustainable market. The founders, a group of young Timorese concerned about the future of coffee agriculture, started with small purchases from farming families in Ermera and Aileu.',
            'about-story-p2': 'Over time, we expanded our network to other districts such as Liquiçá, Manufahi and Bobonaro. Now we work directly with more than 300 farmers, helping them improve coffee quality, process to international standards, and promote Timorese coffee culture to the world.',
            'about-story-p3': 'Chafee Shop is not just a business, but a movement to raise the dignity of local farmers and preserve the nation\'s coffee heritage.',
            'about-mission-title': 'Our Mission',
            'about-mission-text': 'Provide an easy platform for consumers to get authentic Timorese coffee, while ensuring local farmers receive fair prices and supporting agricultural community development.',
            'about-vision-title': 'Our Vision',
            'about-vision-text': 'Elevate Timor-Leste coffee as a premium product in the international market, recognized for its unique quality and rich history from local farmers.',
            'about-values-title': 'Values We Hold',
            'value1-title': 'Integrity',
            'value1-text': 'Transparency in pricing and business practices.',
            'value2-title': 'Sustainability',
            'value2-text': 'Protect the environment and healthy agricultural practices.',
            'value3-title': 'Community',
            'value3-text': 'Strengthen connections between farmers and consumers.',
            'value4-title': 'Quality',
            'value4-text': 'High standards for coffee and service.',
            
            // Farmers Page
            'farmers-title': 'Local <span class="highlight">Farmers</span>',
            'farmers-subtitle': 'Meet the people who produce delicious coffee for you',
            'farmers-intro': 'Chafee Shop works directly with over 300 farmers in Timor-Leste. They are the people who wholeheartedly plant, care for, and process coffee with high quality. By ordering coffee from us, you help sustain families and develop the local economy.',
            'farmer1-name': 'João da Costa',
            'farmer1-loc': 'Ermera, Letefoho',
            'farmer1-story': 'João produces Arabica coffee at 1500m altitude. He uses organic methods and passes knowledge to new generations.',
            'farmer1-prod': 'Product: Arabica',
            'farmer2-name': 'Maria Fernandes',
            'farmer2-loc': 'Aileu, Maubisse',
            'farmer2-story': 'Maria leads a women\'s coffee producer group in Aileu. They produce Robusta with unique traditional processing.',
            'farmer2-prod': 'Product: Robusta',
            'farmer3-name': 'Carlos dos Santos',
            'farmer3-loc': 'Liquiçá, Bazartete',
            'farmer3-story': 'Carlos specializes in honey process, giving a sweet and distinctive flavor to Liquiçá coffee.',
            'farmer3-prod': 'Product: Honey Process',
            'farmer4-name': 'Ana Pereira',
            'farmer4-loc': 'Bobonaro, Maliana',
            'farmer4-story': 'Ana innovates with certified organic coffee, and is active in women farmer associations.',
            'farmer4-prod': 'Product: Organic',
            'farmer5-name': 'Pedro Alves',
            'farmer5-loc': 'Manufahi, Same',
            'farmer5-story': 'Pedro has 30 years of coffee experience. He knows local varieties and traditional processing methods.',
            'farmer5-prod': 'Product: Robusta, Arabica',
            'farmer6-name': 'Luisa Soares',
            'farmer6-loc': 'Covalima, Fatululik',
            'farmer6-story': 'Luisa works to reintroduce traditional coffee varieties that were lost, with support from Chafee Shop.',
            'farmer6-prod': 'Product: Special',
            'support-title': 'Support Local Farmers',
            'support-text': 'Every cup of coffee you drink counts for the future of farmers. Thank you for your support.',
            
            // Order Page
            'order-title': 'Coffee <span class="highlight">Menu</span>',
            'order-subtitle': 'Choose your favorite coffee and add to cart',
            'filter-all': 'All',
            'filter-arabica': 'Arabica',
            'filter-robusta': 'Robusta',
            'filter-special': 'Special',
            'qr-checkout-title': 'Pay with <span class="highlight">QR Code</span>',
            'qr-checkout-text': 'Once you\'ve chosen, click "Checkout" in the cart to get payment QR Code.',
            
            // Login Modal
            'login-title': 'Admin Login',
            'login-username': 'Username',
            'login-password': 'Password',
            'login-btn': 'Login',
            'login-cancel': 'Cancel',
            
            // Cart
            'cart-title': 'Shopping Cart',
            'cart-empty': 'Your cart is empty.',
            'cart-total': 'Total: $',
            'cart-checkout': 'Checkout with QR',
            'cart-clear': 'Clear cart'
        }
    };

    // ===== VARIÁVEIS GLOBAIS =====
    let currentLanguage = localStorage.getItem('chafee_lang') || 'pt';
    const langToggle = document.getElementById('language-btn');

    // ===== FUNSAUN ATU APLIKA TRADUSAUN =====
    function applyTranslations() {
        const t = translations[currentLanguage];
        if (!t) return;

        // Atualiza elementu hotu-hotu ne'ebé iha data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                // Se elementu iha HTML (ex: span highlight), uza innerHTML, se lae uza textContent
                if (el.children.length > 0 || key.includes('title') || key.includes('qr-title') || key.includes('order-title') || key.includes('about-title') || key.includes('farmers-title')) {
                    el.innerHTML = t[key];
                } else {
                    el.textContent = t[key];
                }
            }
        });

        // Atualiza placeholder iha input (ex: login modal)
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (t[key]) {
                el.placeholder = t[key];
            }
        });

        // Atualiza botão língua aktivu
        if (langToggle) {
            if (currentLanguage === 'en') {
                langToggle.textContent = 'EN/PT';
                langToggle.classList.add('active');
            } else {
                langToggle.textContent = 'PT/TET';
                langToggle.classList.remove('active');
            }
        }

        // Atualiza títulu pájina
        const pageTitle = document.querySelector('title');
        if (pageTitle) {
            if (currentLanguage === 'en') {
                pageTitle.textContent = pageTitle.textContent.replace('Chafee Shop', 'Chafee Shop - English');
            } else {
                pageTitle.textContent = pageTitle.textContent.replace(' - English', '');
            }
        }
    }

    // ===== FUNSAUN ATU MUDA LÍNGUA =====
    function toggleLanguage() {
        currentLanguage = currentLanguage === 'pt' ? 'en' : 'pt';
        localStorage.setItem('chafee_lang', currentLanguage);
        applyTranslations();
    }

    // ===== EVENTU KLIK IHA BOTÃO LÍNGUA =====
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }

    // ===== APLIKA TRADUSAUN BA KARREGAMENTU INISIÁL =====
    applyTranslations();

    // ===== (KODIGU SELUK HUSI SCRIPT ANTIGU CONTINUA) =====
    // Elementos
    const navbar = document.getElementById('navbar');
    const cartToggle = document.getElementById('cart-toggle');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const cartCountSpan = document.getElementById('cart-count');
    const addButtons = document.querySelectorAll('.btn-add-to-cart');
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const newsletterForm = document.getElementById('newsletter-form');
    const checkoutBtn = document.getElementById('checkout-btn');
    const clearCart = document.getElementById('clear-cart');
    
    let cartCount = 0;

    // Navbar scroll effect
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });
    }

    // Cart toggle
    if (cartToggle && cartSidebar && closeCart) {
        cartToggle.addEventListener('click', (e) => {
            e.preventDefault();
            cartSidebar.classList.toggle('open');
        });
        
        closeCart.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
        });

        document.addEventListener('click', (e) => {
            if (!cartSidebar.contains(e.target) && !cartToggle.contains(e.target)) {
                cartSidebar.classList.remove('open');
            }
        });
    }

    // Add to cart
    if (addButtons.length > 0) {
        addButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                cartCount++;
                if (cartCountSpan) {
                    cartCountSpan.textContent = cartCount;
                }
                
                const originalText = this.innerHTML;
                const t = translations[currentLanguage];
                const successMsg = currentLanguage === 'en' ? 'Added!' : 'Aumenta tiha';
                this.innerHTML = `<i class="fas fa-check"></i> ${successMsg}`;
                this.style.backgroundColor = '#4CAF50';
                this.style.color = 'white';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.backgroundColor = '';
                    this.style.color = '';
                }, 1000);
            });
        });
    }

    // Scroll reveal
    function checkScroll() {
        const triggerBottom = window.innerHeight * 0.85;
        animatedElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < triggerBottom) {
                el.classList.add('visible');
            }
        });
    }

    checkScroll();
    
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                checkScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Mobile menu
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            if (navMenu.style.display === 'block') {
                navMenu.style.display = 'none';
            } else {
                navMenu.style.display = 'block';
            }
        });
    }

    // Newsletter form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            const msg = currentLanguage === 'en' ? 'Thank you! Your email ' + email + ' has been registered.' : 'Obrigado! Ita nia email ' + email + ' rejista tiha ona.';
            alert(msg);
            newsletterForm.reset();
        });
    }

    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const msg = currentLanguage === 'en' ? 'Please scan QR Code to pay. (Simulation)' : 'Favor scan QR Code atu selu. (Simulasaun)';
            alert(msg);
        });
    }

    // Clear cart button
    if (clearCart) {
        clearCart.addEventListener('click', () => {
            cartCount = 0;
            if (cartCountSpan) {
                cartCountSpan.textContent = cartCount;
            }
            const msg = currentLanguage === 'en' ? 'Cart cleared.' : 'Karréta ordena hamoos tiha.';
            alert(msg);
        });
    }

    // QR Code generation
    if (document.getElementById('homepage-qrcode') && typeof QRCode !== 'undefined') {
        new QRCode(document.getElementById('homepage-qrcode'), {
            text: 'https://chafeeshop.tl/menu',
            width: 150,
            height: 150,
            colorDark: '#6b4f3c',
            colorLight: '#f9f5f0',
            correctLevel: QRCode.CorrectLevel.H
        });
    }
    
    if (document.getElementById('order-qrcode') && typeof QRCode !== 'undefined') {
        new QRCode(document.getElementById('order-qrcode'), {
            text: 'https://chafeeshop.tl/checkout',
            width: 150,
            height: 150,
            colorDark: '#6b4f3c',
            colorLight: '#f9f5f0',
            correctLevel: QRCode.CorrectLevel.H
        });
    }

    // Filter functionality (order page)
    const filterBtns = document.querySelectorAll('.filter-btn');
    const products = document.querySelectorAll('.product-card');
    
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const category = btn.dataset.category;
                products.forEach(product => {
                    if (category === 'all' || product.dataset.category === category) {
                        product.style.display = 'block';
                    } else {
                        product.style.display = 'none';
                    }
                });
            });
        });
    }

    // ===== LOGIN MODAL =====
    const loginBtn = document.getElementById('login-btn');
    const modalOverlay = document.getElementById('loginModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const closeModalAction = document.querySelector('.btn-close-modal');
    const loginSubmit = document.getElementById('login-submit');
    const usernameInput = document.getElementById('login-username');
    const passwordInput = document.getElementById('login-password');

    const ADMIN_USERNAME = 'admin';
    const ADMIN_PASSWORD = 'admin123';

    if (loginBtn && modalOverlay) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modalOverlay.style.display = 'flex';
        });
    }

    function closeLoginModal() {
        if (modalOverlay) modalOverlay.style.display = 'none';
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeLoginModal);
    if (closeModalAction) closeModalAction.addEventListener('click', closeLoginModal);

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeLoginModal();
        });
    }

    if (loginSubmit) {
        loginSubmit.addEventListener('click', () => {
            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
                const msg = currentLanguage === 'en' ? 'Login successful! Welcome admin.' : 'Login susessu! Benvindu admin.';
                alert(msg);
                closeLoginModal();
            } else {
                const msg = currentLanguage === 'en' ? 'Incorrect username or password. Try again.' : 'Username ou password la loos. Tenta fali.';
                alert(msg);
            }

            usernameInput.value = '';
            passwordInput.value = '';
        });
    }

})();