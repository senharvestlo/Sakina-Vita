/* ========================================
   SAKINA VITA — App Logic v4
   Gélules · prix 2026 · précautions
   ======================================== */

const WA_NUMBER = '221710596486';      // contact général / consultation Dr. Lo
const WA_ORDER  = '221776340064';      // commandes (WhatsApp) — le paiement en ligne viendra plus tard

/* Auto-init — script is at bottom of body so DOM is ready */
(function init() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
        return;
    }
    initBurgerMenu();
    const params = new URLSearchParams(window.location.search);
    const product = (params.get('product') || '').toUpperCase();
    if (product === 'CALM' || product === 'VITAL') {
        initProductPage(product);
    }
    initSmoothScroll();
})();

/* ========== BURGER MENU (Side Panel) ========== */
function initBurgerMenu() {
    const btn = document.getElementById('burger-btn');
    const menu = document.getElementById('burger-menu');
    const close = document.getElementById('burger-close');
    const overlay = document.getElementById('burger-overlay');

    function openMenu() { menu.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function closeMenu() { menu.classList.remove('open'); document.body.style.overflow = ''; }

    if (btn) btn.addEventListener('click', openMenu);
    if (close) close.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    // Highlight current page link
    const params = new URLSearchParams(window.location.search);
    const product = (params.get('product') || '').toUpperCase();
    document.querySelectorAll('.burger-link').forEach(link => link.classList.remove('burger-link-active'));
    if (product === 'CALM') {
        const el = document.getElementById('nav-calm'); if (el) el.classList.add('burger-link-active');
    } else if (product === 'VITAL') {
        const el = document.getElementById('nav-vital'); if (el) el.classList.add('burger-link-active');
    } else {
        const firstLink = document.querySelector('.burger-link');
        if (firstLink) firstLink.classList.add('burger-link-active');
    }
}

/* ========== PRODUCT PAGE ========== */
function initProductPage(product) {
    const isCalm = product === 'CALM';
    document.body.classList.add(isCalm ? 'theme-calm' : 'theme-vital', 'product-page');

    // Hide home sections, show product sections
    hide('product-selection');
    show('video-section');
    show('actions-section');
    show('benefits-section');
    show('cinetique-section');
    show('order-section');
    show('consult-section');
    // Témoignages masqués : aucun avis client réel avant la première vente
    // show('testimonials-section');

    // Hero
    document.getElementById('tagline').textContent = isCalm
        ? 'Retrouvez la Sérénité Naturelle'
        : 'Réveillez Votre Puissance Naturelle';
    document.getElementById('subtitle').textContent = isCalm
        ? 'Mélange Synergique de 4 Plantes — Sommeil & Anti-Stress'
        : 'Formule 5 Actifs Premium — Énergie, Endurance & Équilibre';

    // Swap hero logo
    const heroLogo = document.getElementById('hero-logo');
    if (heroLogo) heroLogo.src = isCalm ? 'logo/Calm.png' : 'logo/Vital.png';

    // Product section
    document.getElementById('badge-label').textContent = product;
    document.getElementById('product-name').textContent = isCalm ? 'CALM' : 'VITAL';
    document.getElementById('product-description').textContent = isCalm
        ? 'Gélules : mélange synergique de 4 plantes — Millepertuis (45%), Mélisse (25%), Lavande (15%) et Camomille (15%). Aide à favoriser l\'équilibre de l\'humeur, la détente et le sommeil.'
        : 'Gélules de vitalité masculine : Ashwagandha, Maca, Tongkat Ali 200:1, Gingembre et Zinc. 5 traditions médicinales, 1 formule puissante.';

    // Video
    document.getElementById('video-sublabel').textContent = isCalm
        ? 'Pourquoi j\'ai choisi ces 4 plantes contre le stress'
        : 'La vitalité masculine, c\'est naturel';

    // Cinetique titles
    document.getElementById('cinetique-title').textContent = isCalm
        ? 'Cinétique CALM — Progression sur 6 Semaines'
        : 'Cinétique VITAL — Progression sur 50 Jours';
    document.getElementById('cinetique-subtitle').textContent = isCalm
        ? 'Les actifs naturels agissent par accumulation progressive'
        : 'Chaque ingrédient s\'active à son rythme pour un résultat optimal';

    populateBenefits(product);
    populateCinetique(product);
    populatePricing(product);
    populatePrecautions(product);
    populateTestimonials(product);
    renderOrderBar(product);
}

/* ========== BENEFITS ========== */
function populateBenefits(product) {
    const grid = document.getElementById('benefits-grid');
    document.getElementById('benefits-title').textContent = product === 'CALM' ? 'Bienfaits CALM' : 'Bienfaits VITAL';

    const benefits = product === 'CALM' ? [
        { icon: '🌙', title: 'Sommeil Réparateur', desc: 'Aide à l\'endormissement et à un sommeil de qualité' },
        { icon: '🧘', title: 'Anti-Stress', desc: 'Réduit la nervosité et les manifestations physiques du stress' },
        { icon: '💚', title: 'Équilibre Humeur', desc: 'Aide à favoriser un équilibre sain de l\'humeur' },
        { icon: '🍃', title: '4 Plantes Actives', desc: 'Millepertuis, Mélisse, Lavande & Camomille en synergie' },
    ] : [
        { icon: '⚡', title: 'Endurance & Force', desc: 'Ashwagandha : -27% cortisol, améliore VO2max et récupération' },
        { icon: '🔥', title: 'Libido & Vitalité', desc: 'Maca & Tongkat Ali : +37% testostérone libre, libido naturelle' },
        { icon: '🧠', title: 'Clarté Mentale', desc: 'Réduction du stress et amélioration de la concentration' },
        { icon: '⚖️', title: '5 Actifs Synergiques', desc: 'Ashwagandha, Maca, Tongkat Ali, Gingembre, Zinc' },
    ];

    grid.innerHTML = benefits.map(b => `
        <div class="benefit-card fade-in">
            <div class="benefit-icon">${b.icon}</div>
            <h4>${b.title}</h4>
            <p>${b.desc}</p>
        </div>
    `).join('');
}

/* ========== CINETIQUE PRODUIT — Visual Timeline ========== */
function populateCinetique(product) {
    const timeline = document.getElementById('cinetique-timeline');
    const intro = document.getElementById('cinetique-intro');

    if (product === 'CALM') {
        intro.innerHTML = '<p>CALM agit par <strong>accumulation progressive</strong>. Les 4 plantes se cumulent pour des résultats durables sur <strong>6 semaines</strong> de cure.</p>';

        const phases = [
            {
                phase: 'Jour 1', title: 'Première Relaxation', icon: '🌱', pct: '15%', pctClass: 'pct-low',
                color: 'color-lavender', ingredient: 'Lavande & Mélisse', nodeNum: '1',
                effects: [
                    'Lavande — Apaisement du système nerveux dès la 1ère prise',
                    'Mélisse — Réduction de l\'agitation mentale',
                    'Sensation de calme immédiate'
                ]
            },
            {
                phase: 'Jour 3-7', title: 'Synergie Calmante', icon: '🌿', pct: '30%', pctClass: 'pct-low',
                color: 'color-mint', ingredient: 'Lavande + Mélisse + Camomille', nodeNum: '2',
                effects: [
                    'Détente musculaire, réduction des palpitations',
                    'Camomille — Amélioration de l\'endormissement',
                    'Premiers effets sur la digestion nerveuse'
                ]
            },
            {
                phase: 'Semaine 2-3', title: 'Humeur Améliorée', icon: '🍃', pct: '55%', pctClass: 'pct-mid',
                color: 'color-amber', ingredient: 'Millepertuis (45%)', nodeNum: '3',
                effects: [
                    'Millepertuis — Modulation de la sérotonine',
                    'Humeur améliorée, nervosité réduite',
                    'Qualité du sommeil en progression notable'
                ]
            },
            {
                phase: 'Semaine 4', title: 'Sommeil Régulier', icon: '🌙', pct: '80%', pctClass: 'pct-high',
                color: 'color-blue', ingredient: 'Formule complète active', nodeNum: '4',
                effects: [
                    'Millepertuis en plein effet — anxiété diminuée',
                    'Sommeil régulier et réparateur installé',
                    'Tolérance digestive optimale'
                ]
            },
            {
                phase: 'Semaine 6', title: 'Équilibre Complet', icon: '✨', pct: '100%', pctClass: 'pct-full',
                color: 'color-teal', ingredient: 'Formule complète', nodeNum: '✓', isFinal: true,
                effects: [
                    'Résilience maximale au stress',
                    'Sommeil profond — sérénité installée',
                    'Résultats durables — renouveler pour maintenir'
                ]
            }
        ];

        renderCinetique(timeline, phases);

    } else {
        intro.innerHTML = '<p>VITAL agit par <strong>accumulation progressive</strong>. Chaque ingrédient s\'active à son rythme pour un résultat optimal en <strong>50 jours</strong> (1 bouteille).</p>';

        const phases = [
            {
                phase: 'Jour 1', title: 'Cofacteur Enzymes', icon: '🔋', pct: '10%', pctClass: 'pct-low',
                color: 'color-gold', ingredient: 'Zinc', nodeNum: '1',
                effects: [
                    'Zinc — Cofacteur de 300+ enzymes, actif immédiatement',
                    'Soutien du métabolisme cellulaire',
                    'Énergie cellulaire améliorée'
                ]
            },
            {
                phase: 'Jour 3-7', title: 'Chaleur Interne', icon: '🔥', pct: '25%', pctClass: 'pct-low',
                color: 'color-fire', ingredient: 'Gingembre', nodeNum: '2',
                effects: [
                    'Gingembre — Chaleur interne, circulation activée',
                    'Amélioration de la circulation vers organes cibles',
                    'Premiers regains d\'énergie perceptibles'
                ]
            },
            {
                phase: 'Jour 7-14', title: 'Libido Améliorée', icon: '⚡', pct: '45%', pctClass: 'pct-mid',
                color: 'color-bolt', ingredient: 'Maca', nodeNum: '3',
                effects: [
                    'Maca — Libido et humeur positive',
                    'Vitalité générale en progression',
                    'Énergie mitochondriale renforcée'
                ]
            },
            {
                phase: 'Jour 10-21', title: 'Testostérone Libre', icon: '💪', pct: '70%', pctClass: 'pct-high',
                color: 'color-muscle', ingredient: 'Tongkat Ali 200:1', nodeNum: '4',
                effects: [
                    'Tongkat Ali — Testostérone libre +37%',
                    'Endurance musculaire renforcée',
                    'Performance physique en hausse'
                ]
            },
            {
                phase: 'Jour 21-42', title: 'Récupération & Force', icon: '🛡️', pct: '85%', pctClass: 'pct-high',
                color: 'color-shield', ingredient: 'Ashwagandha', nodeNum: '5',
                effects: [
                    'Ashwagandha — Cortisol -27%, force accrue',
                    'Stress réduit, sommeil optimal',
                    'Équilibre hormonal en consolidation'
                ]
            },
            {
                phase: 'Jour 50', title: 'Résultats Durables', icon: '🏆', pct: '100%', pctClass: 'pct-full',
                color: 'color-trophy', ingredient: 'SYNERGIE COMPLÈTE', nodeNum: '✓', isFinal: true,
                effects: [
                    'Plein effet — tous les actifs combinés',
                    'Vitalité optimale corps et esprit',
                    'Résultats ancrés — renouveler pour maintenir'
                ]
            }
        ];

        renderCinetique(timeline, phases);
    }
}

function renderCinetique(timeline, phases) {
    timeline.innerHTML = phases.map(p => `
        <div class="cinetique-phase ${p.color} ${p.isFinal ? 'phase-final' : ''} fade-in">
            <div class="phase-node">${p.nodeNum}</div>
            <div class="phase-pct ${p.pctClass}">${p.pct}</div>
            <div class="phase-top">
                <div class="phase-icon-circle">${p.icon}</div>
                <div class="phase-info">
                    <div class="phase-label"><span class="phase-label-text">${p.phase}</span></div>
                    <div class="phase-title">${p.title}</div>
                </div>
            </div>
            <div class="phase-body">
                <div class="phase-ingredient"><span class="phase-ingredient-dot"></span>${p.ingredient}</div>
                <ul class="phase-effects">
                    ${p.effects.map(e => `<li>${e}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');
}

/* ========== PRICING (no subscription) ========== */
const PRICES = { CALM: 15000, VITAL: 20000, DUO: 32500 };
const DUO_FULL = PRICES.CALM + PRICES.VITAL;
const fcfa = n => n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ');

function populatePricing(product) {
    const container = document.getElementById('pricing-cards');
    const isCalm = product === 'CALM';
    const price = fcfa(PRICES[product]);

    container.innerHTML = `
        <div class="price-card recommended">
            <div class="price-name">${isCalm ? 'CALM — Bouteille de 200 gélules' : 'VITAL — Bouteille de 200 gélules'}</div>
            <div class="price-desc">${isCalm ? '4 gélules/jour · 50 jours · 4 plantes synergiques' : '4 gélules/jour · 50 jours · 5 actifs premium'}</div>
            <div><span class="price-amount">${price} FCFA</span></div>
            <div class="price-period">${isCalm ? 'Cure recommandée : 6 semaines minimum' : 'Cure : 50 jours (1 bouteille)'}</div>
            <button class="cta-button" onclick="orderViaWhatsApp('${product}')">Commander via WhatsApp</button>
        </div>
        <div class="price-card">
            <div class="price-name">Pack Duo CALM + VITAL</div>
            <div class="price-desc">Sérénité + Vitalité complètes</div>
            <div><span class="price-amount">${fcfa(PRICES.DUO)} FCFA</span><span class="price-original">${fcfa(DUO_FULL)} FCFA</span></div>
            <div class="price-period">Économisez ${fcfa(DUO_FULL - PRICES.DUO)} FCFA</div>
            <button class="cta-button" onclick="orderViaWhatsApp('DUO')">Commander le Pack</button>
        </div>
    `;
}

/* ========== PRÉCAUTIONS (mentions de sécurité) ========== */
function populatePrecautions(product) {
    const note = document.getElementById('cinetique-note');
    if (!note) return;
    const html = product === 'CALM'
        ? '<p>⚠️ <strong>Précautions CALM :</strong> Ne pas utiliser si vous prenez des médicaments suivants : agents anticancéreux, anticoagulants, antidépresseurs (ISRS), contraceptifs oraux, cyclosporine, digoxine, médicaments anti-VIH. Consultez votre médecin avant usage si vous prenez d\'autres médicaments. Éviter l\'exposition prolongée au soleil (UV). Déconseillé pendant la grossesse et l\'allaitement. Éviter la prise au coucher. Complément alimentaire — ne se substitue pas à un traitement médical.</p>'
        : '<p>⚠️ <strong>Précautions VITAL :</strong> Réservé aux adultes (18 ans et +). Déconseillé pendant la grossesse et l\'allaitement. Consultez un professionnel de santé en cas de maladie systémique sévère, d\'hypertrophie bénigne de la prostate, d\'antécédents hépatiques, ou si vous prenez des antidépresseurs, anticoagulants, antidiabétiques ou anticonvulsivants. Alcool et sédatifs déconseillés. Éviter la prise le soir. Complément alimentaire — ne se substitue pas à un traitement médical.</p>';
    note.insertAdjacentHTML('beforeend', html);
}

/* ========== ORDER VIA WHATSAPP ========== */
function waOrderUrl(product, bulk) {
    const label = { CALM: 'SAKINA VITA CALM', VITAL: 'SAKINA VITA VITAL', DUO: 'le Pack Duo SAKINA VITA (CALM + VITAL)' }[product] || 'SAKINA VITA';
    const price = PRICES[product] ? ` (${fcfa(PRICES[product])} FCFA l\'unité)` : '';
    const msg = bulk
        ? `Bonjour, je souhaite une commande en gros / pour revente de ${label}. Quantité souhaitée : `
        : `Bonjour, je souhaite commander ${label}${price}. Quantité : `;
    return `https://wa.me/${WA_ORDER}?text=${encodeURIComponent(msg)}`;
}

function orderViaWhatsApp(product) {
    window.open(waOrderUrl(product, false), '_blank');
}

/* Barre fixe « Commander maintenant » (pages produit, accessible depuis le QR code) */
function renderOrderBar(product) {
    if (document.getElementById('order-bar')) return;
    const isCalm = product === 'CALM';
    const bar = document.createElement('div');
    bar.id = 'order-bar';
    bar.className = 'order-bar';
    bar.innerHTML = `
        <div class="order-bar-info">
            <strong>SAKINA VITA ${isCalm ? 'CALM' : 'VITAL'}</strong>
            <span>${fcfa(PRICES[product])} FCFA · 200 gélules</span>
        </div>
        <a class="order-bar-btn" href="${waOrderUrl(product, false)}" target="_blank" rel="noopener">Commander maintenant</a>`;
    document.body.appendChild(bar);

    const bulk = document.createElement('p');
    bulk.className = 'bulk-note';
    bulk.innerHTML = `Commande en gros, pharmacie ou revendeur ? <a href="${waOrderUrl(product, true)}" target="_blank" rel="noopener">Écrivez-nous sur WhatsApp</a>`;
    document.querySelector('#order-section .payment-methods')?.insertAdjacentElement('beforebegin', bulk);
}

/* ========== TESTIMONIALS ========== */
function populateTestimonials(product) {
    const container = document.getElementById('testimonial-slider');
    const testimonials = product === 'CALM' ? [
        { stars: 5, text: 'Après 2 semaines, je dors enfin comme avant. Mon rituel du soir avec CALM est devenu sacré.', author: 'Aminata D.', detail: 'Dakar' },
        { stars: 5, text: 'Le stress du travail me rongeait. CALM m\'a aidé à retrouver un calme intérieur que je croyais perdu.', author: 'Moussa S.', detail: 'Thiès' },
    ] : [
        { stars: 5, text: 'Je me sens revigoré dès le matin. VITAL a changé mes routines sportives et mon énergie au quotidien.', author: 'Ibrahima K.', detail: 'Dakar' },
        { stars: 5, text: 'Un produit qui tient ses promesses. Dr. Lo sait de quoi il parle. Je recommande à tous mes amis.', author: 'Ousmane B.', detail: 'Saint-Louis' },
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

/* ========== SMOOTH SCROLL ========== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const targetId = link.getAttribute('href').substring(1);
            const sectionMap = {
                'cinetique': 'cinetique-section',
                'commander': 'order-section',
                'consulter': 'consult-section',
            };
            const sectionId = sectionMap[targetId];
            if (sectionId) {
                e.preventDefault();
                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/* ========== UTILS ========== */
function show(id) { document.getElementById(id)?.classList.remove('hidden'); }
function hide(id) { document.getElementById(id)?.classList.add('hidden'); }
