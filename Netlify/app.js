/* ========================================
   SAKINA VITA — App Logic
   QR Detection, Product Theming, Cure Tracking
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const product = (params.get('product') || '').toUpperCase();
    const lot = params.get('lot') || '';
    const token = params.get('token') || '';

    if (product === 'CALM' || product === 'VITAL') {
        initProductPage(product, lot, token);
    }
    // If no product param, show product selection (default state)

    initBurgerMenu();
    initSmoothScroll();
});

/* ==========================================
   Product Page Initialization
   ========================================== */
function initProductPage(product, lot, token) {
    const body = document.body;
    const isCalm = product === 'CALM';

    // Apply theme
    body.classList.add(isCalm ? 'theme-calm' : 'theme-vital');

    // Hide product selection, show product-specific sections
    hide('product-selection');
    show('video-section');
    show('actions-section');
    show('benefits-section');
    show('cinetique-section');
    show('order-section');
    show('consult-section');
    show('testimonials-section');

    // Update hero
    const tagline = document.getElementById('tagline');
    const subtitle = document.getElementById('subtitle');
    if (isCalm) {
        tagline.textContent = 'Retrouvez la Sérénité Naturelle';
        subtitle.textContent = 'Mélange Synergique de 4 Plantes — Sommeil & Anti-Stress';
    } else {
        tagline.textContent = 'Réveillez Votre Puissance Naturelle';
        subtitle.textContent = 'Formule Vitalité Masculine — Énergie, Endurance & Équilibre';
    }

    // Update product section
    const badge = document.getElementById('badge-label');
    const productName = document.getElementById('product-name');
    const productDesc = document.getElementById('product-description');

    badge.textContent = product;
    productName.textContent = isCalm ? 'SAKINA VITA CALM' : 'SAKINA VITA VITAL';
    productDesc.textContent = isCalm
        ? 'Mélange synergique de 4 plantes : Millepertuis (45%), Mélisse (25%), Lavande (15%) et Camomille (15%). Agit sur l\'humeur, l\'anxiété et le sommeil.'
        : 'Formule premium pour la vitalité masculine. Endurance, force, libido et équilibre hormonal — soutenue par la nature.';

    // Populate content
    populateBenefits(product);
    populateCinetique(product);
    populatePricing(product);
    populateTestimonials(product);

    // Update cinétique title
    document.getElementById('cinetique-title').textContent = isCalm
        ? 'Cinétique CALM — Progression sur 6 Semaines'
        : 'Cinétique VITAL — Progression sur 45 Jours';
    document.getElementById('cinetique-subtitle').textContent = isCalm
        ? 'Les actifs naturels agissent par accumulation progressive'
        : 'Chaque ingrédient s\'active à son rythme pour un résultat optimal';

    // Update video
    document.getElementById('video-sublabel').textContent = isCalm
        ? 'Pourquoi j\'ai choisi ces 4 plantes contre le stress'
        : 'La vitalité masculine, c\'est naturel';
}

/* ==========================================
   Benefits Content
   ========================================== */
function populateBenefits(product) {
    const grid = document.getElementById('benefits-grid');
    const title = document.getElementById('benefits-title');

    const benefits = product === 'CALM' ? [
        { icon: '🌙', title: 'Sommeil Réparateur', desc: 'Aide à retrouver un sommeil profond et naturel' },
        { icon: '🧘', title: 'Anti-Stress', desc: 'Soulage la nervosité et l\'agitation quotidienne' },
        { icon: '💚', title: 'Équilibre Humeur', desc: 'Favorise un équilibre sain de l\'humeur' },
        { icon: '🍃', title: '4 Plantes Actives', desc: 'Millepertuis, Mélisse, Lavande & Camomille' },
    ] : [
        { icon: '⚡', title: 'Endurance & Force', desc: 'Retrouvez votre énergie physique naturelle' },
        { icon: '🔥', title: 'Libido & Vitalité', desc: 'Soutien naturel de la vitalité masculine' },
        { icon: '🧠', title: 'Clarté Mentale', desc: 'Concentration et clarté au quotidien' },
        { icon: '⚖️', title: 'Équilibre Hormonal', desc: 'Soutien de l\'équilibre hormonal masculin' },
    ];

    title.textContent = product === 'CALM' ? 'Bienfaits CALM' : 'Bienfaits VITAL';

    grid.innerHTML = benefits.map(b => `
        <div class="benefit-card fade-in">
            <div class="benefit-icon">${b.icon}</div>
            <h4>${b.title}</h4>
            <p>${b.desc}</p>
        </div>
    `).join('');
}

/* ==========================================
   Cinétique Produit — Effets dans le temps
   ========================================== */
function populateCinetique(product) {
    const timeline = document.getElementById('cinetique-timeline');
    const intro = document.getElementById('cinetique-intro');

    if (product === 'CALM') {
        intro.innerHTML = '<p>CALM agit par <strong>accumulation progressive</strong>. Les actifs naturels se cumulent pour des résultats durables sur <strong>6 semaines</strong> (2-3 sachets).</p>';

        const phases = [
            {
                phase: 'J+1 — Début',
                title: 'Première Relaxation',
                icon: '🌱',
                ingredient: 'Mélisse & Lavande',
                effects: [
                    'Lavande — Relaxation nerveuse initiale',
                    'Mélisse — Première détente du système nerveux',
                    'Sensation de calme dès la première prise'
                ]
            },
            {
                phase: 'Semaine 2',
                title: 'Humeur Améliorée',
                icon: '🌿',
                ingredient: 'Mélisse',
                effects: [
                    'Mélisse — Réduction de l\'agitation mentale',
                    'Nervosité réduite au quotidien',
                    'Amélioration notable de l\'humeur générale'
                ]
            },
            {
                phase: 'Semaine 4',
                title: 'Sommeil Régulier',
                icon: '🍃',
                ingredient: 'Millepertuis',
                effects: [
                    'Millepertuis — Amélioration de l\'humeur (début plein effet)',
                    'Sommeil régulier et réparateur',
                    'Anxiété diminuée significativement'
                ]
            },
            {
                phase: '6 Semaines — Plein Effet',
                title: 'Équilibre Complet',
                icon: '✨',
                ingredient: 'Formule complète',
                effects: [
                    'Plein effet : équilibre mental et résilience',
                    'Résilience maximale face au stress',
                    'Résultats durables — sérénité installée'
                ]
            }
        ];

        timeline.innerHTML = phases.map(p => `
            <div class="cinetique-phase fade-in">
                <div class="phase-header">
                    <span class="phase-icon">${p.icon}</span>
                    <div>
                        <div class="phase-label">${p.phase}</div>
                        <div class="phase-title">${p.title}</div>
                    </div>
                </div>
                <div class="phase-ingredient">${p.ingredient}</div>
                <ul class="phase-effects">
                    ${p.effects.map(e => `<li>${e}</li>`).join('')}
                </ul>
            </div>
        `).join('');

    } else {
        intro.innerHTML = '<p>VITAL agit par <strong>accumulation progressive</strong>. Chaque ingrédient s\'active à son rythme pour un résultat optimal en <strong>45 jours</strong> (1 boîte complète).</p>';

        const phases = [
            {
                phase: 'J+1 — Action Continue',
                title: 'Cofacteur Enzymes',
                icon: '🔋',
                ingredient: 'Zinc',
                effects: [
                    'Zinc — Cofacteur enzymatique actif dès la 1ère prise',
                    'Action continue sur le métabolisme',
                    'Soutien immédiat de l\'énergie cellulaire'
                ]
            },
            {
                phase: 'J+3 à J+7',
                title: 'Chaleur Interne',
                icon: '🔥',
                ingredient: 'Gingembre',
                effects: [
                    'Gingembre — Chaleur interne, circulation, énergie',
                    'Amélioration de la circulation sanguine',
                    'Premiers regains d\'énergie perceptibles'
                ]
            },
            {
                phase: 'J+7 à J+14',
                title: 'Libido Améliorée',
                icon: '⚡',
                ingredient: 'Maca',
                effects: [
                    'Maca — Libido, humeur positive, vitalité générale',
                    'Amélioration de l\'humeur et du bien-être',
                    'Vitalité générale en progression'
                ]
            },
            {
                phase: 'J+10 à J+21',
                title: 'Testostérone Libre',
                icon: '💪',
                ingredient: 'Tongkat Ali',
                effects: [
                    'Tongkat Ali — Testostérone libre +37%, endurance',
                    'Endurance musculaire renforcée',
                    'Performance physique en hausse notable'
                ]
            },
            {
                phase: 'J+21 à J+42',
                title: 'Récupération & Force',
                icon: '🛡️',
                ingredient: 'Ashwagandha',
                effects: [
                    'Ashwagandha — Cortisol -27%, force, récupération',
                    'Stress réduit — sommeil optimal',
                    'Résultats durables sur l\'équilibre hormonal'
                ]
            },
            {
                phase: 'J+45 — Plein Effet',
                title: 'Résultats Durables',
                icon: '🏆',
                ingredient: 'COMPLET',
                effects: [
                    'Plein effet de tous les actifs combinés',
                    'Résultats durables ancrés dans l\'organisme',
                    'Vitalité optimale — corps et esprit en harmonie'
                ]
            }
        ];

        timeline.innerHTML = phases.map(p => `
            <div class="cinetique-phase fade-in">
                <div class="phase-header">
                    <span class="phase-icon">${p.icon}</span>
                    <div>
                        <div class="phase-label">${p.phase}</div>
                        <div class="phase-title">${p.title}</div>
                    </div>
                </div>
                <div class="phase-ingredient">${p.ingredient}</div>
                <ul class="phase-effects">
                    ${p.effects.map(e => `<li>${e}</li>`).join('')}
                </ul>
            </div>
        `).join('');
    }
}

/* ==========================================
   Pricing Cards
   ========================================== */
function populatePricing(product) {
    const container = document.getElementById('pricing-cards');
    const isCalm = product === 'CALM';

    const unitPrice = isCalm ? '12 000' : '15 000';
    const duoPrice = '25 000';
    const duoOriginal = '27 000';

    container.innerHTML = `
        <div class="price-card recommended">
            <div class="price-name">${isCalm ? 'CALM' : 'VITAL'} — Boîte unitaire</div>
            <div class="price-desc">1 boîte complète</div>
            <div>
                <span class="price-amount">${unitPrice} FCFA</span>
            </div>
            <div class="price-period">Achat unique — sans engagement</div>
            <button class="cta-button" onclick="orderViaWhatsApp('${product}', 'single')">
                Commander maintenant
            </button>
        </div>

        <div class="price-card">
            <div class="price-name">Pack Duo CALM + VITAL</div>
            <div class="price-desc">Sérénité + Vitalité complètes</div>
            <div>
                <span class="price-amount">${duoPrice} FCFA</span>
                <span class="price-original">${duoOriginal} FCFA</span>
            </div>
            <div class="price-period">Économisez 2 000 FCFA</div>
            <button class="cta-button" onclick="orderViaWhatsApp('DUO', 'duo')">
                Commander le Pack
            </button>
        </div>
    `;
}

/* ==========================================
   Testimonials
   ========================================== */
function populateTestimonials(product) {
    const container = document.getElementById('testimonial-slider');

    const testimonials = product === 'CALM' ? [
        {
            stars: 5,
            text: 'Après 2 semaines, je dors enfin comme avant. Mon rituel du soir avec CALM est devenu sacré.',
            author: 'Aminata D.',
            detail: 'Dakar — Cure complétée'
        },
        {
            stars: 5,
            text: 'Le stress du travail me rongeait. CALM m\'a aidé à retrouver un calme intérieur que je croyais perdu.',
            author: 'Moussa S.',
            detail: 'Thiès — En cours de cure'
        },
    ] : [
        {
            stars: 5,
            text: 'Je me sens revigoré dès le matin. VITAL a changé mes routines sportives et mon énergie au quotidien.',
            author: 'Ibrahima K.',
            detail: 'Dakar — 3 cures complétées'
        },
        {
            stars: 5,
            text: 'Un produit qui tient ses promesses. Dr. Lo sait de quoi il parle. Je recommande à tous mes amis.',
            author: 'Ousmane B.',
            detail: 'Saint-Louis — Cure complétée'
        },
    ];

    container.innerHTML = testimonials.map(t => `
        <div class="testimonial-card fade-in">
            <div class="testimonial-stars">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</div>
            <p class="testimonial-text">"${t.text}"</p>
            <p class="testimonial-author">${t.author}</p>
            <p class="testimonial-detail">${t.detail}</p>
        </div>
    `).join('');
}

/* ==========================================
   Order via WhatsApp
   ========================================== */
function orderViaWhatsApp(product, type) {
    const messages = {
        single: `Bonjour Mouhamed, je souhaite commander une boîte SAKINA VITA ${product}. Merci !`,
        duo: `Bonjour Mouhamed, je souhaite commander le Pack Duo CALM + VITAL. Merci !`,
    };

    const msg = encodeURIComponent(messages[type] || messages.single);
    window.open(`https://wa.me/+221710596486?text=${msg}`, '_blank');
}

/* ==========================================
   Burger Menu
   ========================================== */
function initBurgerMenu() {
    const btn = document.getElementById('burger-btn');
    const menu = document.getElementById('burger-menu');
    const close = document.getElementById('burger-close');
    const overlay = document.getElementById('burger-overlay');

    function openMenu() {
        menu.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        menu.classList.remove('open');
        document.body.style.overflow = '';
    }

    btn.addEventListener('click', openMenu);
    close.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);

    // Highlight current page link
    const params = new URLSearchParams(window.location.search);
    const product = (params.get('product') || '').toUpperCase();
    document.querySelectorAll('.burger-link').forEach(link => link.classList.remove('burger-link-active'));
    if (product === 'CALM') {
        document.getElementById('nav-calm').classList.add('burger-link-active');
    } else if (product === 'VITAL') {
        document.getElementById('nav-vital').classList.add('burger-link-active');
    } else {
        document.querySelector('.burger-link').classList.add('burger-link-active');
    }
}

/* ==========================================
   Smooth Scroll for Anchor Links
   ========================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').substring(1);
            const sectionMap = {
                'cinetique': 'cinetique-section',
                'commander': 'order-section',
                'consulter': 'consult-section',
            };
            const sectionId = sectionMap[targetId];
            if (sectionId) {
                e.preventDefault();
                const section = document.getElementById(sectionId);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
}

/* ==========================================
   Utility Functions
   ========================================== */
function show(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
}

function hide(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
}
