// ============================================================================
// DATA STRUCTURES
// ============================================================================

// Site Silo Structure
const SILO_DATA = {
    'silo-conversion': {
        title: 'Conversion Tracking',
        parentPage: 'Conversion Tracking Services',
        description: 'Complete audit, implementation, and troubleshooting of browser-level events, event listeners, and tracking triggers across your stack.',
        features: [
            'Standardized event schema mapping',
            'Lead, Form, and Call tracking integrations',
            'Cross-domain checkout solutions',
            'Custom event trigger configurations'
        ],
        childPages: [
            { name: 'GA4 Conversion Tracking', desc: 'Fix discrepancies and set up standard key events for GA4 reporting.', money: true },
            { name: 'Google Tag Manager Setup', desc: 'Enterprise GTM containers with clean dataLayer variables.', money: false },
            { name: 'Lead Tracking Setup', desc: 'Attribute B2B forms and inbound email inquiries back to the ad click.', money: false },
            { name: 'Form Tracking Setup', desc: 'Track multi-step forms without double-counting submissions.', money: false },
            { name: 'Call Tracking Setup', desc: 'Dynamic number insertion (DNI) linked to Google Ads campaigns.', money: false },
            { name: 'Conversion Tracking Audit', desc: 'Validate that your tags trigger on the correct page actions.', money: true },
            { name: 'Conversion Tracking Troubleshooting', desc: 'Find and fix broken triggers, console errors, or overlapping pixels.', money: true },
            { name: 'Cross Domain Tracking', desc: 'Pass cookie identities across multiple web domains seamlessly.', money: false },
            { name: 'Funnel Tracking Setup', desc: 'Visual step-by-step conversion funnel reports.', money: false },
            { name: 'Custom Event Tracking', desc: 'Track button clicks, scroll depth, and video engagement.', money: false }
        ]
    },
    'silo-ecommerce': {
        title: 'Ecommerce Tracking',
        parentPage: 'Ecommerce Tracking Services',
        description: 'Revenue attribution infrastructure built specifically for ecommerce platforms to trace the entire purchase funnel and feed clean transaction values back to ad channels.',
        features: [
            'Shopify & WooCommerce native & custom dataLayers',
            'Purchase value validation pipelines',
            'Product list and checkout step tracking',
            'Attribution modeling consulting'
        ],
        childPages: [
            { name: 'GA4 Ecommerce Tracking', desc: 'Full purchase, add_to_cart, view_item pipeline alignment.', money: true },
            { name: 'Shopify Conversion Tracking', desc: 'Custom integrations that bypass standard checkout blockages.', money: true },
            { name: 'WooCommerce Tracking', desc: 'Hook database hooks into analytics for flawless product tracking.', money: false },
            { name: 'Revenue Attribution Setup', desc: 'Determine the exact touchpoints that drove the checkout value.', money: false },
            { name: 'Checkout Funnel Tracking', desc: 'Isolate which step of checkout drops the most buyers.', money: false },
            { name: 'Purchase Tracking Fix', desc: 'Audit script checks to ensure 100% of checkouts record revenue.', money: true },
            { name: 'Ecommerce Analytics Audit', desc: 'Expose revenue gaps between Shopify dashboard and analytics.', money: true },
            { name: 'Product Performance Tracking', desc: 'Attribute checkouts to specific product SKUs and variants.', money: false },
            { name: 'Enhanced Ecommerce Setup', desc: 'Set up advanced lists, promotions, and refund events.', money: false },
            { name: 'Ecommerce Reporting Dashboard', desc: 'Actionable executive-level dashboards built in Looker Studio.', money: false }
        ]
    },
    'silo-serverside': {
        title: 'Server Side Tracking',
        parentPage: 'Server Side Tracking Services',
        description: 'Bypass browser blockages, ad blockers, and Apple ITP cookie limitations by moving your tracking script execution from the browser to a secure cloud server container.',
        features: [
            'Cloud GTM container setup on GCP/Stape',
            'First-party subdomain proxying',
            'Extended cookie lifetimes (up to 180 days)',
            'GDPR/CCPA privacy compliance proxies'
        ],
        childPages: [
            { name: 'GTM Server Side Tracking', desc: 'Complete server-side container orchestration and proxying.', money: true },
            { name: 'First Party Data Tracking', desc: 'Collect parameters on server endpoints to preserve cookie lifetime.', money: false },
            { name: 'Server Side GA4', desc: 'Send GA4 events server-to-server to avoid script blocks.', money: false },
            { name: 'Server Side Meta CAPI', desc: 'Increase event match quality score by feeding server keys.', money: true },
            { name: 'Server Side Google Ads', desc: 'Feed offline conversions and conversion values directly.', money: false },
            { name: 'Tracking After Cookie Restrictions', desc: 'Prepare your shop for the total depreciation of third-party cookies.', money: false },
            { name: 'Safari ITP Tracking Solutions', desc: 'Set HTTP headers directly from your domain to override ITP.', money: false },
            { name: 'Privacy Friendly Analytics Setup', desc: 'Anonymize customer PII on the server before sending to platforms.', money: false },
            { name: 'Data Quality Improvement', desc: 'Clean, filter, and validate payload contents prior to endpoint delivery.', money: false },
            { name: 'Server Side Tracking Audit', desc: 'Inspect GTM server-side nodes for container response times and errors.', money: false }
        ]
    },
    'silo-meta': {
        title: 'Meta & Ad Tracking',
        parentPage: 'Meta & Ad Tracking Services',
        description: 'Deploy API connections to transfer consumer purchase signals directly from your backend/CRM to Meta and Google, boosting match rates and bidding performance.',
        features: [
            'Meta Conversions API (CAPI) direct bridge',
            'Enhanced Conversions for Google Ads',
            'Lead parameter encryption (SHA-256)',
            'Deduplication key mapping (Event ID + Name)'
        ],
        childPages: [
            { name: 'Facebook Conversions API Setup', desc: 'Hybrid browser-server pipeline with 95%+ event match quality.', money: true },
            { name: 'Meta Pixel Audit', desc: 'Find duplicate events, redundant loads, or page-view leaks.', money: false },
            { name: 'Meta Event Deduplication', desc: 'Ensure duplicate events are correctly filtered by Meta algorithms.', money: false },
            { name: 'Google Ads Conversion Tracking', desc: 'High-accuracy tracking linking GCLIDs to sales conversions.', money: true },
            { name: 'Enhanced Conversions Setup', desc: 'Pass hashed customer details to Google Ads for conversion recovery.', money: true },
            { name: 'Offline Conversion Tracking', desc: 'Upload off-site sales and return cycles back to campaigns.', money: false },
            { name: 'Call Conversion Tracking', desc: 'Link mobile click-to-call options back to Google Ads bids.', money: false },
            { name: 'CRM Conversion Tracking', desc: 'Bridge Salesforce or HubSpot state changes to Google/Meta.', money: false },
            { name: 'Lead Attribution Setup', desc: 'Identify which keyword generated the high-value commercial lead.', money: false },
            { name: 'Ad Tracking Audit', desc: 'Review pixel health metrics across Meta, TikTok, and Google Ads.', money: false }
        ]
    },
    'silo-consulting': {
        title: 'Analytics Consulting',
        parentPage: 'Analytics Consulting',
        description: 'Strategic tracking designs and data quality controls. We lay out the plans, train your growth team, and build custom tracking systems tailored for scale.',
        features: [
            'Branded tracking frameworks alignment',
            'Measurement frameworks blueprints',
            'Executive-level KPIs alignment',
            'Data governance & quality compliance checks'
        ],
        childPages: [
            { name: 'GA4 Audit', desc: 'Analyze data streams, custom dimensions, and trigger health.', money: true },
            { name: 'GTM Audit', desc: 'Clean up bloated tags, duplicate triggers, and slow scripts.', money: false },
            { name: 'Analytics Strategy', desc: 'Map marketing outcomes to data assets and analytical layers.', money: false },
            { name: 'Data Quality Audit', desc: 'Run automated checks looking for purchase anomalies.', money: false },
            { name: 'Tracking Plan Development', desc: 'Comprehensive data schematics for development teams.', money: false },
            { name: 'Measurement Framework', desc: 'Align metrics to business goals across the entire acquisition funnel.', money: false },
            { name: 'KPI Dashboard Setup', desc: 'Sleek Looker Studio reports showcasing blended CAC, MER, and ROAS.', money: false },
            { name: 'Marketing Attribution Consulting', desc: 'Determine incremental sales lift and organic coefficients.', money: false },
            { name: 'Analytics Training', desc: 'Empower your in-house marketing managers to read reports accurately.', money: false },
            { name: 'Executive Reporting', desc: 'Consolidate multiple brand channels into automated PDF boards.', money: false }
        ]
    }
};

// Business Problems Filter Mapping
const BUSINESS_PROBLEMS = [
    { id: 'prob-fb-diff', label: 'Meta Ads show different purchases than Shopify', targetSilo: 'silo-meta', targetChild: 'Facebook Conversions API Setup' },
    { id: 'prob-ga4-miss', label: 'GA4 misses 20%+ of checkouts', targetSilo: 'silo-ecommerce', targetChild: 'GA4 Ecommerce Tracking' },
    { id: 'prob-itp-safari', label: 'Safari cookie expires in 24 hours', targetSilo: 'silo-serverside', targetChild: 'Safari ITP Tracking Solutions' },
    { id: 'prob-gads-double', label: 'Google Ads double-counts conversions', targetSilo: 'silo-meta', targetChild: 'Enhanced Conversions Setup' },
    { id: 'prob-report-untrusted', label: 'Marketing reports conflict with backend revenue', targetSilo: 'silo-consulting', targetChild: 'GA4 Audit' }
];

// AEO Query Responses Database
const AEO_DATABASE = {
    'capi-what': {
        query: 'What is Facebook Conversions API?',
        answer: `The **Facebook Conversions API (CAPI)** is a server-side tracking tool that allows advertisers to send web events directly from their server to Meta's servers. 
        <br><br>
        Unlike the standard Meta Pixel, which runs client-side in the user's web browser and can be blocked by ad blockers, VPNs, or Apple's ITP browser settings, **CAPI feeds events directly from your database backend**. 
        <br><br>
        This server-to-server integration ensures that:
        <ul>
            <li><strong>Deduplication:</strong> Browser pixel events and server API events are matched using a shared event ID, preventing double-counting.</li>
            <li><strong>Match Quality:</strong> Hashed customer data (email, phone, IP) can be passed safely to boost Meta's Event Match Quality Score.</li>
            <li><strong>Algorithmic Stability:</strong> Feeds clean purchase signals to Meta's bidding algorithms, recovering up to 23% missing signals and lowering ad costs.</li>
        </ul>`,
        citations: [
            { label: 'Revenue Tracking Framework™', anchor: '#frameworks' },
            { label: 'Shopify Case Study: 23% Recovered Data', anchor: '#frameworks' }
        ]
    },
    'ga4-why-not': {
        query: 'Why is GA4 not tracking conversions?',
        answer: `If your GA4 properties are showing missing checkouts or conversion values, the problem typically stems from one of four implementation errors:
        <br><br>
        1. **Browser Blocks & Ad Blockers:** Standard Google Tag Manager scripts are blocked by popular ad blockers (like Brave or uBlock Origin), causing standard GA4 tags to never execute.
        2. **Missing Checkout dataLayer Events:** Shopify or WooCommerce checkouts must dynamically push ecommerce event arrays (like transaction_id, value, items) onto the window.dataLayer object. If checkout page reloads fail to trigger this, GA4 reports zero values.
        3. **Cross-Domain Session Breaks:** If customers redirect from your shop domain to a payment processor (like PayPal, Shopify Checkout, or Stripe) and back without proper cross-domain parameters, GA4 breaks the session and assigns the sale to "Referrals / paypal.com" instead of "Organic" or "Paid Ads".
        4. **Consent Mode Restraints:** If user consent triggers block tags before approval, and GA4's behavioral modeling is not configured, conversions go unrecorded.`,
        citations: [
            { label: 'Attribution Accuracy Audit™', anchor: '#frameworks' },
            { label: 'GA4 Audit Consulting Infrastructure', anchor: '#silos' }
        ]
    },
    'server-what': {
        query: 'What is server side tracking?',
        answer: `**Server-side tracking** shifts the execution of marketing scripts (GA4, Meta CAPI, Google Ads) from the user's local web browser to a cloud-hosted server container (typically hosted on Google Cloud Platform or Stape.io).
        <br><br>
        In browser tracking, your site downloads tags (e.g. gtag.js, fbevents.js) which run locally and send data directly to Google or Meta. In server-side tracking, your site sends a **single data stream** to your own custom server endpoint (e.g., tracking.yourbrand.com). The cloud server then formats and routes that data to the various marketing platforms.
        <br><br>
        <strong>Key advantages:</strong> Faster page loads, extended first-party cookie lifespan (circumventing Safari ITP), and complete control over what customer data (PII) is shared or anonymized before leaving your infrastructure.`,
        citations: [
            { label: 'Revenue Tracking Framework™', anchor: '#frameworks' },
            { label: 'GTM Server Side Setup Page', anchor: '#silos' }
        ]
    },
    'server-worth': {
        query: 'Is server side tracking worth it?',
        answer: `Yes, server-side tracking is highly worth it for stores spending over **$10,000 per month on digital ads**. 
        <br><br>
        Without server-side integrations, Apple's Intelligent Tracking Prevention (ITP) caps the lifetime of browser-set cookies to **7 days (or 24 hours)**. This means if a customer clicks an ad, browses your site, and returns 8 days later to buy, the purchase is recorded as "Direct/Organic," completely breaking your ad channel attribution.
        <br><br>
        By routing data through a first-party subdomain server (e.g., server.yourbrand.com), you can set cookies via HTTP headers, extending cookie lifetimes to **180 days**. Additionally, you bypass ad blockers, recovering roughly 15-25% of purchase events. The recovery of ad bidding signals alone typically results in a **15% to 30% ROAS increase** within 30 days.`,
        citations: [
            { label: 'Ad Leakage & ROAS Calculator', anchor: '#calculator' },
            { label: 'Ecommerce Measurement Framework™', anchor: '#frameworks' }
        ]
    },
    'case-data': {
        query: 'How we recovered 23% missing purchase data',
        answer: `In our latest benchmark report on 50+ Shopify stores, we outlined how browser-level ad blocking and cookie restrictions caused checkouts to drop off analytics screens.
        <br><br>
        By implementing our **Revenue Tracking Framework™** using GTM Server Side:
        <ul>
            <li>We matched browser clicks directly to Shopify's webhook database to catch purchases where browsers blocked standard pixels.</li>
            <li>We enriched the Meta Conversions API stream with redundant transaction IDs and hashed customer emails, lifting Event Match Quality to 8.9/10.</li>
            <li>We recovered **23% in unreported transactions**, immediately feed-back optimization data to Meta, reducing our client's blended CAC by 14% and showing an attribution boost of 31%.</li>
        </ul>`,
        citations: [
            { label: 'Shopify Case Study Spot', anchor: '#frameworks' },
            { label: 'Attribution Accuracy Audit™', anchor: '#frameworks' }
        ]
    }
};

// Quiz Diagnostic Steps
const QUIZ_STEPS = [
    {
        question: "1. What is your primary ecommerce platform?",
        options: [
            { text: "Shopify / Shopify Plus", scoreDelta: 10, note: "Shopify's standard app integration works but suffers from standard ITP lifespan restrictions." },
            { text: "WooCommerce / WordPress", scoreDelta: 15, note: "WooCommerce often breaks dataLayer formatting when plugins update." },
            { text: "Custom / Headless (Next.js, Magento, etc.)", scoreDelta: 20, note: "Headless builds lack default pixel parameters, requiring structured API endpoints." },
            { text: "Other / B2B Lead Generation", scoreDelta: 5, note: "Lead forms rarely link conversion values back to search bids without CRM pipelines." }
        ]
    },
    {
        question: "2. How is your Meta/Facebook Pixel currently configured?",
        options: [
            { text: "Standard browser pixel only", scoreDelta: 25, note: "Critical vulnerability. Ad blockers block up to 25% of browser actions." },
            { text: "Shopify partner Conversions API integration", scoreDelta: 10, note: "Decent setup, but misses server parameters, limiting Match Quality scores to 5-6/10." },
            { text: "Custom GTM Server-Side container", scoreDelta: 0, note: "Excellent. Server container is running, but event deduplication requires regular checks." },
            { text: "Unsure / Hardcoded scripts", scoreDelta: 20, note: "Likely double-counting checkouts or missing purchase values entirely." }
        ]
    },
    {
        question: "3. What discrepancy do you notice between backend store orders and ad managers?",
        options: [
            { text: "Minimal discrepancy (under 5%)", scoreDelta: 0, note: "Healthy match rates." },
            { text: "Moderate discrepancy (5% to 15%)", scoreDelta: 10, note: "ITP and browser restrictions are beginning to erode match signals." },
            { text: "Heavy discrepancy (15% to 30%+)", scoreDelta: 25, note: "High leakage. Your pixel bidding algorithms are working with massive blind spots." },
            { text: "We do not reconcile orders to pixel metrics", scoreDelta: 20, note: "Critical gap. You are likely misallocating thousands in monthly ad budgets." }
        ]
    },
    {
        question: "4. Are you prepared for the complete block of third-party cookies?",
        options: [
            { text: "Yes, we use first-party subdomain server tracking", scoreDelta: 0, note: "Future-proof architecture." },
            { text: "No, we still rely on browser-level pixel tracking", scoreDelta: 20, note: "High risk. Safari is already blocking, and other browsers are scaling restrictions." },
            { text: "Unsure of what cookie restrictions mean for our attribution", scoreDelta: 15, note: "Urgent check required. Cookieless search engines cannot track multi-touch pathways." }
        ]
    }
];

// Case Studies Database
const CASE_STUDIES = {
    meta: {
        title: "Shopify Tracking Fix Restores 23% Missing Purchase Data",
        problem: "A Shopify Store spending $120,000/mo on Meta Ads observed a growing 23% discrepancy between Shopify purchases and Facebook Pixel purchase reports. Ad costs (CPA) rose due to Meta's algorithm losing purchase optimization cues.",
        solution: "We deployed the <strong>Revenue Tracking Framework™</strong> on GTM Server Side via Google Cloud Platform. Setup included direct API integration, customer parameter enrichment (hashed email, phone, IP), and Meta Event Deduplication.",
        badges: [
            { num: "+23%", lbl: "Purchase Data Recovered" },
            { num: "+31%", lbl: "Attribution Accuracy Boost" },
            { num: "-14%", lbl: "Reduction in Cost Per Acquisition" }
        ],
        graph: {
            title: "Purchase Data Stream Comparison",
            stream1: { label: "Actual Store Purchases", val: "1,420 Purchases", width: "100%" },
            stream2: { label: "Old Pixel Tracking (Browser)", val: "1,093 (23% Leaked)", width: "77%" },
            stream3: { label: "Server-Side Tracking (AttributionFlow)", val: "1,397 (98.4% Match)", width: "98.4%" }
        }
    },
    google: {
        title: "Google Ads Enhanced Conversions Restores Search ROAS by 22%",
        problem: "A WooCommerce client spending $85,000/mo on Google Shopping & Search experienced search attribution breakdown due to Safari ITP cookie compression (expiring click identifiers within 24 hours), causing Google Smart Bidding to overspend on non-performing keywords.",
        solution: "We implemented custom GTM Server-Side cookies mapped to a first-party subdomain, routing GA4 and Google Ads Enhanced Conversions directly through the secure proxy. This extended tracking cookie lifetimes from 24 hours to 180 days.",
        badges: [
            { num: "+19%", lbl: "Google Click Match Recovery" },
            { num: "+22%", lbl: "Smart Bidding ROAS Increase" },
            { num: "-18%", lbl: "Decrease in Cost Per Lead" }
        ],
        graph: {
            title: "Google Click Attribution Comparison",
            stream1: { label: "True Customer Purchases", val: "912 Purchases", width: "100%" },
            stream2: { label: "Standard Google Pixel (Cookie Expired)", val: "738 (19% Unattributed)", width: "81%" },
            stream3: { label: "Enhanced Conversions (HTTP Proxy)", val: "898 (98.4% Match)", width: "98.4%" }
        }
    },
    crm: {
        title: "Lead Gen HubSpot Sync Reduces CPA by 28%",
        problem: "A high-ticket service agency spending $50k/mo on ads could not tie sales conversions back to ad sources because sales happened offline via phone calls inside CRM pipelines. Facebook & Google Ads optimized only for form submissions, driving unqualified junk leads.",
        solution: "We configured GTM Server-Side nodes to capture user click identifiers (gclid/fbclid) and bridge HubSpot pipeline stages. When a lead transitioned to 'Closed Won' inside CRM, a secure offline server API pinged Facebook & Google with hashed user info.",
        badges: [
            { num: "+94%", lbl: "CRM Offline Data Match Rate" },
            { num: "+45%", lbl: "High-Value Lead Acquisition" },
            { num: "-28%", lbl: "Cost Per Closed-Won Customer" }
        ],
        graph: {
            title: "Offline Closed Sales Matching",
            stream1: { label: "Closed CRM Deals", val: "142 Closed Deals", width: "100%" },
            stream2: { label: "Standard Ad Manager (No Offline Sync)", val: "48 (66% Dark Data)", width: "34%" },
            stream3: { label: "HubSpot Server API (Full Sync)", val: "138 (97.1% Linked)", width: "97.1%" }
        }
    }
};

// ============================================================================
// APP LOGIC
// ============================================================================
class AttributionApp {
    constructor() {
        this.quizCurrentStep = 0;
        this.quizScore = 100;
        this.quizNotes = [];
        this.selectedProblemId = null;
        this.activeSiloId = 'silo-ecommerce';

        this.init();
    }

    init() {
        // Run Lucide icon replacer
        lucide.createIcons();

        // Setup DOM Elements & Event Listeners
        this.setupNavigation();
        this.setupProblemTags();
        this.setupSiloTabs();
        this.setupCalculator();
        this.setupAEOSimulator();
        this.setupQuiz();

        // Initial rendering calls
        this.renderSilo(this.activeSiloId);
        this.updateCalculatorResults();
        this.setupContactForm();
        this.setupModelSimulator();
        this.setupHashingSimulator();
        this.setupFloatingAlerts();
        this.setupCaseStudies();
    }

    // --- NAVIGATION LOGIC ---
    setupNavigation() {
        const header = document.querySelector('.main-header');
        const mobileToggle = document.getElementById('btn-mobile-toggle');
        const navMenu = document.getElementById('main-nav');
        const navLinks = document.querySelectorAll('.nav-link');

        // Scroll listener for sticky header styling
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.padding = '0.4rem 0';
                header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
            } else {
                header.style.padding = '0.75rem 0';
                header.style.boxShadow = 'none';
            }
        });

        // Mobile Nav Toggle
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const isOpen = navMenu.classList.contains('open');
            mobileToggle.querySelector('i').setAttribute('data-lucide', isOpen ? 'x' : 'menu');
            lucide.createIcons();
        });

        // Highlight Nav Link on Scroll
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section');
            let current = 'home';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (window.scrollY >= sectionTop - 120) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        // Close mobile nav on click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.querySelector('i').setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    // --- AUTOFILL NOTIFICATION BADGE ---
    showAutofillBadge(text) {
        const badge = document.getElementById('form-autofill-badge');
        if (badge) {
            badge.querySelector('span').textContent = text;
            badge.classList.add('active');
            
            // Add a temporary highlight glow to the contact form card
            const formWrapper = document.getElementById('contact-form-wrapper');
            if (formWrapper) {
                formWrapper.classList.add('form-highlight-glow');
                setTimeout(() => {
                    formWrapper.classList.remove('form-highlight-glow');
                }, 2000);
            }
        }
    }

    // --- PROBLEM QUICK FILTER ---
    setupProblemTags() {
        const container = document.getElementById('problem-tags-container');
        BUSINESS_PROBLEMS.forEach(prob => {
            const btn = document.createElement('button');
            btn.className = 'problem-tag';
            btn.id = prob.id;
            btn.textContent = prob.label;
            btn.addEventListener('click', () => this.handleProblemFilter(prob));
            container.appendChild(btn);
        });
    }

    handleProblemFilter(prob) {
        // Toggle problem tag styling
        document.querySelectorAll('.problem-tag').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById(prob.id);
        
        if (this.selectedProblemId === prob.id) {
            this.selectedProblemId = null;
            this.showSilo(this.activeSiloId); // revert to current active silo
        } else {
            this.selectedProblemId = prob.id;
            activeBtn.classList.add('active');
            
            // Navigate and render the target silo
            this.showSilo(prob.targetSilo, prob.targetChild);
        }
    }

    // --- SILO TABS & RENDERING ---
    setupSiloTabs() {
        const container = document.getElementById('silo-tabs-container');
        Object.keys(SILO_DATA).forEach((key, index) => {
            const tab = document.createElement('button');
            tab.className = `silo-tab ${index === 1 ? 'active' : ''}`; // Ecommerce default
            tab.setAttribute('data-silo-id', key);
            tab.textContent = SILO_DATA[key].title;
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.problem-tag').forEach(btn => btn.classList.remove('active'));
                this.selectedProblemId = null; // Clear problem filters
                
                document.querySelectorAll('.silo-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                this.activeSiloId = key;
                this.renderSilo(key);
            });
            container.appendChild(tab);
        });
    }

    showSilo(siloId, highlightChild = null) {
        this.activeSiloId = siloId;
        
        // Update tabs active state
        document.querySelectorAll('.silo-tab').forEach(tab => {
            if (tab.getAttribute('data-silo-id') === siloId) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        this.renderSilo(siloId, highlightChild);

        // Smooth scroll to silos section
        document.getElementById('silos').scrollIntoView({ behavior: 'smooth' });
    }

    renderSilo(siloId, highlightChild = null) {
        const silo = SILO_DATA[siloId];
        const display = document.getElementById('silo-content-view');
        if (!silo || !display) return;

        // Build list elements
        const listHtml = silo.features.map(f => `<li><i data-lucide="check-circle-2"></i> ${f}</li>`).join('');

        // Build child page cards
        const childrenHtml = silo.childPages.map(page => {
            const isHighlighted = highlightChild && page.name.toLowerCase() === highlightChild.toLowerCase();
            const highlightClass = isHighlighted ? 'style="border-color: var(--color-secondary); background: rgba(6, 182, 212, 0.08);"' : '';
            return `
                <div class="child-page-card" ${highlightClass}>
                    <h4>
                        ${page.name}
                        ${page.money ? '<span class="tag-popular">Popular</span>' : ''}
                    </h4>
                    <p>${page.desc}</p>
                </div>
            `;
        }).join('');

        display.innerHTML = `
            <div class="silo-details-layout">
                <div class="silo-meta-pane">
                    <span class="badge badge-accent">${silo.parentPage}</span>
                    <h3>${silo.title}</h3>
                    <p class="silo-description">${silo.description}</p>
                    <ul class="silo-features-list">
                        ${listHtml}
                    </ul>
                </div>
                <div class="silo-children-grid">
                    ${childrenHtml}
                </div>
            </div>
        `;

        lucide.createIcons();
    }

    // --- ROAS & LEAKAGE CALCULATOR ---
    setupCalculator() {
        const elements = [
            { input: 'input-adspend', range: 'range-adspend' },
            { input: 'input-roas', range: 'range-roas' },
            { input: 'input-leakage', range: 'range-leakage' }
        ];

        elements.forEach(pair => {
            const inp = document.getElementById(pair.input);
            const rng = document.getElementById(pair.range);

            if (inp && rng) {
                inp.addEventListener('input', () => {
                    rng.value = inp.value;
                    this.updateCalculatorResults();
                });

                rng.addEventListener('input', () => {
                    inp.value = rng.value;
                    this.updateCalculatorResults();
                });
            }
        });

        // Click integration: Connects Calculator to Contact Form Autofill
        const calcCta = document.getElementById('btn-calc-cta');
        if (calcCta) {
            calcCta.addEventListener('click', (e) => {
                e.preventDefault();
                
                const adSpend = document.getElementById('input-adspend').value;
                const blendedROAS = document.getElementById('input-roas').value;
                const leakagePct = document.getElementById('input-leakage').value;
                
                const reportedRev = adSpend * blendedROAS;
                const matchRateFraction = 1 - (leakagePct / 100);
                const trueRevenue = matchRateFraction > 0 ? (reportedRev / matchRateFraction) : reportedRev;
                const unreportedRevenue = Math.max(0, trueRevenue - reportedRev);
                
                // Pre-formatted message matching metrics
                const prefilledMessage = `We ran the calculator and estimated a data leakage of ${leakagePct}% on our current setup.
Monthly ad spend: $${parseInt(adSpend).toLocaleString()}
Reported ROAS: ${blendedROAS}x
Estimated unreported revenue: $${Math.round(unreportedRevenue).toLocaleString()}/mo.

We want to recover this lost purchase attribution.`;
                
                // Pre-select ad spend range dropdown
                const spendSelect = document.getElementById('contact-spend');
                if (spendSelect) {
                    const spendNum = parseFloat(adSpend);
                    if (spendNum >= 100000) {
                        spendSelect.value = 'over-100k';
                    } else if (spendNum >= 50000) {
                        spendSelect.value = '50k-100k';
                    } else if (spendNum >= 10000) {
                        spendSelect.value = '10k-50k';
                    } else {
                        spendSelect.value = 'under-10k';
                    }
                }
                
                // Autofill message textarea
                const messageTextarea = document.getElementById('contact-message');
                if (messageTextarea) {
                    messageTextarea.value = prefilledMessage;
                }

                // Show autofill alert badge
                this.showAutofillBadge(`⚡ Auto-filled: $${Math.round(unreportedRevenue).toLocaleString()}/mo ad leakage detected`);
                
                // Smooth scroll to contact form
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
                
                // Wait for smooth scroll animation to finish, then focus on Name field
                const nameInput = document.getElementById('contact-name');
                if (nameInput) {
                    setTimeout(() => nameInput.focus(), 850);
                }
            });
        }
    }

    updateCalculatorResults() {
        const adSpend = parseFloat(document.getElementById('input-adspend').value) || 0;
        const blendedROAS = parseFloat(document.getElementById('input-roas').value) || 0;
        const leakagePct = parseFloat(document.getElementById('input-leakage').value) || 0;

        // Equations:
        // Reported Revenue = Spend * BlendedROAS
        // True Revenue = Reported Revenue / (1 - (Leakage/100))
        // Unreported Revenue = True Revenue - Reported Revenue
        // Recovered ROAS = True Revenue / Spend
        
        const reportedRev = adSpend * blendedROAS;
        const matchRateFraction = 1 - (leakagePct / 100);
        
        const trueRevenue = matchRateFraction > 0 ? (reportedRev / matchRateFraction) : reportedRev;
        const unreportedRevenue = Math.max(0, trueRevenue - reportedRev);
        const recoveredROAS = adSpend > 0 ? (trueRevenue / adSpend) : 0;

        // Update DOM displays
        document.getElementById('res-unreported-rev').textContent = `$${Math.round(unreportedRevenue).toLocaleString()}`;
        document.getElementById('res-recovered-roas').textContent = `${recoveredROAS.toFixed(2)}x`;
        document.getElementById('res-lost-pct').textContent = `${Math.round(leakagePct)}%`;

        // Update match rate bar fill
        const browserFill = document.getElementById('fill-browser-match');
        const matchRatePct = 100 - leakagePct;
        browserFill.style.width = `${matchRatePct}%`;
        browserFill.textContent = `${matchRatePct}% Match`;
    }

    // --- AEO/GEO SIMULATOR ---
    setupAEOSimulator() {
        const container = document.getElementById('aeo-prompts-container');
        if (!container) return;

        Object.keys(AEO_DATABASE).forEach((key, index) => {
            const btn = document.createElement('button');
            btn.className = `aeo-prompt-btn ${index === 0 ? 'active' : ''}`;
            btn.textContent = AEO_DATABASE[key].query;
            btn.addEventListener('click', () => {
                document.querySelectorAll('.aeo-prompt-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.renderAEOResponse(key);
            });
            container.appendChild(btn);
        });

        // Load first response initially
        this.renderAEOResponse(Object.keys(AEO_DATABASE)[0]);
    }

    renderAEOResponse(key) {
        const data = AEO_DATABASE[key];
        const outputArea = document.getElementById('aeo-output-area');
        if (!data || !outputArea) return;

        // Build citations list
        const citationChips = data.citations.map(c => `
            <a href="${c.anchor}" class="citation-chip">
                <i data-lucide="file-text" style="width:12px;height:12px;"></i>
                ${c.label}
            </a>
        `).join('');

        outputArea.innerHTML = `
            <div class="ai-sim-response">
                <div class="ai-query-input">
                    <i data-lucide="arrow-right-circle" style="color:var(--color-secondary);width:16px;height:16px;margin-right:8px;vertical-align:middle;"></i>
                    Query: "${data.query}"
                </div>
                <div class="ai-response-content">
                    ${data.answer}
                </div>
                <div class="ai-citations-area">
                    <div class="citation-header">Recommended Solutions & Frameworks:</div>
                    <div class="citation-links">
                        ${citationChips}
                    </div>
                </div>
            </div>
        `;

        lucide.createIcons();
    }

    // --- RAPID AUDIT DIAGNOSTIC QUIZ ---
    setupQuiz() {
        const prevBtn = document.getElementById('btn-quiz-prev');
        const nextBtn = document.getElementById('btn-quiz-next');

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => this.navigateQuiz(-1));
            nextBtn.addEventListener('click', () => this.navigateQuiz(1));
        }

        this.renderQuizStep();
    }

    // --- CONTACT FORM SUBMISSION ---
    setupContactForm() {
        const form = document.getElementById('contact-form');
        const successBox = document.getElementById('contact-success');

        if (form && successBox) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const nameVal = document.getElementById('contact-name').value;
                const emailVal = document.getElementById('contact-email').value;
                const websiteVal = document.getElementById('contact-website').value;
                
                // Extract domain name
                let domain = websiteVal;
                try {
                    const url = new URL(websiteVal);
                    domain = url.hostname.replace('www.', '');
                } catch(err) {
                    domain = websiteVal.replace(/https?:\/\/(www\.)?/, '').split('/')[0];
                }

                // Personalize with first name
                const firstName = nameVal.trim().split(' ')[0];

                // Set labels in success box with safeguards
                const nameLabel = document.getElementById('success-user-name');
                if (nameLabel) nameLabel.textContent = firstName;
                
                const siteLabel = document.getElementById('success-user-site');
                if (siteLabel) siteLabel.textContent = domain;
                
                const emailLabel = document.getElementById('success-user-email');
                if (emailLabel) emailLabel.textContent = emailVal;

                // Populate Calendly link with prefilled parameters
                const calendlyBtn = document.getElementById('success-calendly-btn');
                if (calendlyBtn) {
                    const encodedName = encodeURIComponent(nameVal);
                    const encodedEmail = encodeURIComponent(emailVal);
                    calendlyBtn.href = `https://calendly.com/shakil-sarker/web-analytics?name=${encodedName}&email=${encodedEmail}`;
                }

                // --- OPTION A: GoHighLevel (GHL) Webhook Lead Capture Integration ---
                // To activate, paste your GoHighLevel Workflow Webhook URL inside the quotes below.
                const ghlWebhookUrl = ''; 
                
                // --- OPTION B (FREE): FormSubmit.co (Sends lead details to your email for FREE) ---
                // To activate, paste your email address inside the quotes below.
                // No registration needed; FormSubmit will send you a confirmation link on the first lead!
                const emailReceiptAddress = 'sakil.khan882.sk@gmail.com'; 

                // Extract custom calculation metrics to auto-populate CRM custom fields
                const monthlyAdSpend = document.getElementById('input-adspend')?.value || 'N/A';
                const estimatedLeakage = document.getElementById('calc-leakage-value')?.textContent || 'N/A';
                const estimatedLeakageVal = document.getElementById('input-leakage')?.value || 'N/A';
                const lostRevenue = document.getElementById('calc-lost-revenue')?.textContent || 'N/A';
                const trueRoas = document.getElementById('calc-true-roas')?.textContent || 'N/A';
                const currentRoas = document.getElementById('input-roas')?.value || 'N/A';
                const adSpendRange = document.getElementById('contact-spend')?.value || 'N/A';
                const userMessage = document.getElementById('contact-message')?.value || '';
                
                // Fetch Diagnostic Wizard Score if completed
                const diagnosticScore = document.getElementById('wizard-health-score')?.textContent || 'Not Scanned';
                const diagnosticIssues = document.getElementById('wizard-issues-count')?.textContent || 'N/A';

                if (ghlWebhookUrl) {
                    fetch(ghlWebhookUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            name: nameVal,
                            email: emailVal,
                            website: websiteVal,
                            domain: domain,
                            adSpendRange: adSpendRange,
                            message: userMessage,
                            metrics: {
                                monthlyAdSpend: `$${monthlyAdSpend}`,
                                leakagePercentage: `${estimatedLeakageVal}%`,
                                leakageValueText: estimatedLeakage,
                                monthlyLostRevenue: lostRevenue,
                                reportedRoas: currentRoas,
                                expectedTrueRoas: trueRoas
                            },
                            diagnostic: {
                                trackingHealthScore: diagnosticScore,
                                activeIssuesFound: diagnosticIssues
                            },
                            source: 'Ecommerce Attribution Agency Landing Page Audit Request'
                        })
                    })
                    .then(response => console.log('Lead pushed to GoHighLevel CRM:', response.status))
                    .catch(error => console.error('Error sending lead to GoHighLevel:', error));
                }

                if (emailReceiptAddress) {
                    fetch(`https://formsubmit.co/ajax/${emailReceiptAddress}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            Name: nameVal,
                            Email: emailVal,
                            Website: websiteVal,
                            Domain: domain,
                            "Monthly Ad Spend Range": adSpendRange,
                            Message: userMessage,
                            "Calculator - Monthly Ad Spend": `$${monthlyAdSpend}`,
                            "Calculator - Leakage %": `${estimatedLeakageVal}%`,
                            "Calculator - Leakage Value": estimatedLeakage,
                            "Calculator - Monthly Lost Revenue": lostRevenue,
                            "Calculator - Expected True ROAS": trueRoas,
                            "Diagnostic - Tracking Health Score": diagnosticScore,
                            "Diagnostic - Active Issues Found": diagnosticIssues,
                            "_subject": `New Attribution Audit Lead: ${domain}`
                        })
                    })
                    .then(response => console.log('Lead sent via FormSubmit.co:', response.status))
                    .catch(error => console.error('Error sending lead via FormSubmit.co:', error));
                }

                // Toggle visibility states
                form.classList.add('hidden-display');
                successBox.classList.remove('hidden');
                
                // Scroll into view
                successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                lucide.createIcons();
            });
        }
    }

    renderQuizStep() {
        const container = document.getElementById('quiz-step-content');
        if (!container) return;

        // If completed all steps, show results
        if (this.quizCurrentStep >= QUIZ_STEPS.length) {
            this.renderQuizResults();
            return;
        }

        const step = QUIZ_STEPS[this.quizCurrentStep];
        
        // Build option buttons
        const optionsHtml = step.options.map((opt, i) => `
            <button class="quiz-option" data-option-index="${i}">
                ${opt.text}
            </button>
        `).join('');

        container.innerHTML = `
            <h3>${step.question}</h3>
            <div class="quiz-options">
                ${optionsHtml}
            </div>
        `;

        // Update progress bar
        const progressPct = ((this.quizCurrentStep + 1) / QUIZ_STEPS.length) * 100;
        document.getElementById('quiz-progress-bar').style.width = `${progressPct}%`;

        // Highlight selected option if exists
        const savedChoice = this.quizNotes[this.quizCurrentStep];
        if (savedChoice !== undefined) {
            const activeOption = container.querySelector(`[data-option-index="${savedChoice}"]`);
            if (activeOption) activeOption.classList.add('selected');
        }

        // Attach option click listeners
        const optionBtns = container.querySelectorAll('.quiz-option');
        optionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                optionBtns.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                
                const optIndex = parseInt(btn.getAttribute('data-option-index'));
                this.quizNotes[this.quizCurrentStep] = optIndex;
            });
        });

        // Navigation visibility toggles
        const prevBtn = document.getElementById('btn-quiz-prev');
        const nextBtn = document.getElementById('btn-quiz-next');
        
        if (this.quizCurrentStep === 0) {
            prevBtn.classList.add('hidden');
        } else {
            prevBtn.classList.remove('hidden');
        }

        if (this.quizCurrentStep === QUIZ_STEPS.length - 1) {
            nextBtn.textContent = "Finish Audit";
        } else {
            nextBtn.textContent = "Next Question";
        }
    }

    navigateQuiz(direction) {
        // Ensure user has selected an option before moving forward
        if (direction === 1 && this.quizNotes[this.quizCurrentStep] === undefined) {
            alert("Please select an option to proceed.");
            return;
        }

        this.quizCurrentStep += direction;
        this.renderQuizStep();
    }

    renderQuizResults() {
        const container = document.getElementById('quiz-step-content');
        const prevBtn = document.getElementById('btn-quiz-prev');
        const nextBtn = document.getElementById('btn-quiz-next');

        prevBtn.classList.add('hidden');
        nextBtn.classList.add('hidden');
        document.getElementById('quiz-progress-bar').style.width = `100%`;

        // Calculate score: Start with 100 and subtract deductions
        let finalScore = 100;
        const recommendations = [];

        this.quizNotes.forEach((optionIndex, stepIndex) => {
            const choice = QUIZ_STEPS[stepIndex].options[optionIndex];
            finalScore -= choice.scoreDelta;
            recommendations.push(choice.note);
        });

        // Ensure bounds
        finalScore = Math.max(15, finalScore);

        let ratingClass = 'danger-text';
        let ratingTitle = 'Critical Vulnerability';
        let scoreBorderColor = 'var(--color-danger)';
        if (finalScore >= 80) {
            ratingClass = 'success-text';
            ratingTitle = 'Highly Optimized';
            scoreBorderColor = 'var(--color-success)';
        } else if (finalScore >= 50) {
            ratingClass = 'warning-text';
            ratingTitle = 'Action Recommended';
            scoreBorderColor = 'var(--color-warning)';
        }

        // Build recommendations list
        const recommendationsHtml = recommendations.map(rec => `
            <li style="display:flex;align-items:start;gap:0.75rem;margin-bottom:0.75rem;font-size:0.9rem;text-align:left;color:var(--text-muted)">
                <i data-lucide="alert-triangle" style="color:var(--color-danger);width:16px;height:16px;margin-top:2px;flex-shrink:0;"></i>
                <span>${rec}</span>
            </li>
        `).join('');

        container.innerHTML = `
            <div class="quiz-report-card">
                <div class="score-radial" style="border-color:${scoreBorderColor}">
                    <span class="score-num">${finalScore}</span>
                    <span class="score-lbl">Health Score</span>
                </div>
                <div class="report-lead ${ratingClass}">${ratingTitle}</div>
                <p class="report-body">
                    Your attribution pipeline is currently leaking conversion signals. This prevents Meta and Google Ads algorithms from correctly identifying and bidding for high-value shoppers.
                </p>
                <div style="background:rgba(255,255,255,0.02);border:1px solid var(--border-color);border-radius:8px;padding:1.5rem;margin-bottom:2rem;">
                    <h4 style="margin-bottom:1rem;font-size:1rem;color:#ffffff;text-align:left;">Identified Issues & Actions:</h4>
                    <ul style="padding:0;margin:0;">
                        ${recommendationsHtml}
                    </ul>
                </div>
                <div style="display:flex;justify-content:center;align-items:center;gap:1rem;flex-wrap:wrap;">
                    <button class="btn btn-secondary" id="btn-quiz-cta">Fix My Attribution Score <i data-lucide="arrow-right"></i></button>
                    <button class="btn btn-outline btn-sm" id="btn-quiz-reset">Restart Quiz</button>
                </div>
            </div>
        `;

        lucide.createIcons();

        // Lead-capture bridge: Pre-fill contact form on Quiz CTA click
        document.getElementById('btn-quiz-cta').addEventListener('click', () => {
            const issuesText = recommendations.map(r => `- ${r.split('.')[0]}`).join('\n');
            const prefilledMessage = `We completed the diagnostic quiz and received a Health Score of ${finalScore}/100.
Vulnerabilities detected:
${issuesText}

We would like to book our strategy call to fix this attribution leak.`;

            // Fill message textarea
            const messageTextarea = document.getElementById('contact-message');
            if (messageTextarea) {
                messageTextarea.value = prefilledMessage;
            }

            // Show autofill alert badge
            this.showAutofillBadge(`⚡ Auto-filled: Diagnostic tracking score ${finalScore}/100 loaded`);

            // Scroll to contact form
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }

            // Focus on Name field
            const nameInput = document.getElementById('contact-name');
            if (nameInput) {
                setTimeout(() => nameInput.focus(), 850);
            }
        });

        // Reset Quiz listener
        document.getElementById('btn-quiz-reset').addEventListener('click', () => {
            this.quizCurrentStep = 0;
            this.quizScore = 100;
            this.quizNotes = [];
            this.renderQuizStep();
        });
    }

    // --- ATTRIBUTION MODEL SIMULATOR ---
    setupModelSimulator() {
        const buttons = document.querySelectorAll('.sim-model-btn');
        if (!buttons.length) return;

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const model = btn.getAttribute('data-model');
                this.updateModelSimulatorValues(model);
            });
        });

        // Set default last-click metrics on load
        this.updateModelSimulatorValues('last-click');
    }

    updateModelSimulatorValues(model) {
        const values = {
            'last-click': {
                fb: { pct: 0, val: 0 },
                google: { pct: 100, val: 1000 },
                email: { pct: 0, val: 0 }
            },
            'first-click': {
                fb: { pct: 100, val: 1000 },
                google: { pct: 0, val: 0 },
                email: { pct: 0, val: 0 }
            },
            'fractional': {
                fb: { pct: 50, val: 500 },
                google: { pct: 30, val: 300 },
                email: { pct: 20, val: 200 }
            }
        };

        const explanations = {
            'last-click': '<strong>Last-Click Attribution</strong> awards 100% of the conversion credit to the very last touchpoint (Google Search). While simple, it completely hides the impact of the Facebook Ad that originally introduced your brand, leading you to wastefully turn off key awareness campaigns.',
            'first-click': '<strong>First-Click Attribution</strong> awards 100% of the conversion credit to the first touchpoint (Facebook Ads). However, this ignores the middle nurturing campaigns and search ads that did the actual closing work, resulting in misallocated budgets.',
            'fractional': 'Our <strong>Full-Funnel Data Infrastructure</strong> ensures 100% of customer touchpoints are recorded (Facebook Ads discovery, Email nurturing, and Google Search conversion). By feeding clean, deduplicated data back into your ad algorithms and attribution tools, you get a true, leak-free view of your ROAS.'
        };

        const config = values[model];
        const channels = ['fb', 'google', 'email'];

        // Update card metrics
        channels.forEach(chan => {
            const card = document.getElementById(`sim-chan-${chan}`);
            if (card) {
                const fill = card.querySelector('.channel-bar-fill');
                const pctLabel = document.getElementById(`sim-pct-${chan}`);
                const creditLabel = document.getElementById(`sim-val-${chan}`);

                if (fill && pctLabel && creditLabel) {
                    fill.style.width = `${config[chan].pct}%`;
                    pctLabel.textContent = `${config[chan].pct}%`;
                    creditLabel.textContent = `$${config[chan].val.toFixed(2)}`;
                }
            }
        });

        // Update dynamic explanation text
        const explanationEl = document.getElementById('sim-explanation-text');
        if (explanationEl) {
            explanationEl.innerHTML = explanations[model];
        }

        // Toggle active styling on timeline nodes based on credit allotment
        document.querySelectorAll('.journey-node').forEach(node => node.classList.remove('active'));
        if (model === 'first-click') {
            document.getElementById('journey-node-fb')?.classList.add('active');
        } else if (model === 'last-click') {
            document.getElementById('journey-node-google')?.classList.add('active');
        } else if (model === 'fractional') {
            document.querySelectorAll('.journey-node').forEach(node => node.classList.add('active'));
        }
    }

    // --- SHA-256 HASHING CRYPTO HELPER ---
    async sha256(message) {
        const msgBuffer = new TextEncoder().encode(message.trim().toLowerCase());
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    // --- CAPI HASHING SIMULATOR ---
    setupHashingSimulator() {
        const btn = document.getElementById('btn-hash-run');
        const output = document.getElementById('hash-terminal-output');

        // Simple JSON syntax highlighter helper
        const highlightJson = (jsonStr) => {
            // Escape HTML entities to prevent XSS
            let safeJson = jsonStr.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            // Regex match keys, strings, numbers, booleans, and nulls
            return safeJson.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g, (match) => {
                let cls = 'json-number';
                if (/^"/.test(match)) {
                    if (/:$/.test(match)) {
                        cls = 'json-key';
                    } else {
                        cls = 'json-string';
                    }
                } else if (/true|false/.test(match)) {
                    cls = 'json-boolean';
                } else if (/null/.test(match)) {
                    cls = 'json-null';
                }
                return `<span class="${cls}">${match}</span>`;
            });
        };

        if (btn && output) {
            btn.addEventListener('click', async () => {
                const emailInput = document.getElementById('input-hash-email');
                if (!emailInput || !emailInput.value) {
                    alert("Please enter a valid email to simulate hashing.");
                    return;
                }

                btn.textContent = "Hashing...";
                btn.disabled = true;

                try {
                    const hashedEmail = await this.sha256(emailInput.value);
                    const timestamp = Math.floor(Date.now() / 1000);

                    const payload = {
                        "event_name": "Purchase",
                        "event_time": timestamp,
                        "user_data": {
                            "em": hashedEmail,
                            "client_ip_address": "192.168.1.185",
                            "client_user_agent": navigator.userAgent
                        },
                        "custom_data": {
                            "currency": "USD",
                            "value": 159.00,
                            "content_type": "product",
                            "contents": [
                                { "id": "SKU-9982", "quantity": 1, "item_price": 159.00 }
                            ]
                        },
                        "event_source_url": window.location.href,
                        "action_source": "website"
                    };

                    const formattedJson = JSON.stringify(payload, null, 2);
                    output.innerHTML = highlightJson(formattedJson);
                } catch (err) {
                    output.innerHTML = `<span class="json-comment">// Hashing failed: ${err.message}</span>`;
                }

                btn.textContent = "Simulate Hashing";
                btn.disabled = false;
            });
        }
    }

    // --- FLOATING MICRO-TESTIMONIALS LOOP ---
    setupFloatingAlerts() {
        const alerts = [
            { title: "Attribution Scan Completed", text: "Shopify store spending $45k/mo recovered 19% missing checkouts." },
            { title: "Match Quality Resolved", text: "Meta Conversions API matched keys optimized, lifting ROAS by 27%." },
            { title: "Cookie Lifespan Extended", text: "WooCommerce domain proxy set, raising Safari session lifespan to 180 days." },
            { title: "Signal Discrepancy Repaired", text: "GA4 checkout values synced with database backend, matching store receipts 99.4%." },
            { title: "Enhanced Conversions Active", text: "Google Ads account recovered 14% missing leads, decreasing Cost-Per-Acquisition." }
        ];

        const bubble = document.getElementById('roas-alert-bubble');
        if (!bubble) return;

        let currentIndex = 0;

        // Slide in initial alert
        setTimeout(() => {
            bubble.classList.add('active');
        }, 3000);

        setInterval(() => {
            bubble.classList.remove('active');

            setTimeout(() => {
                currentIndex = (currentIndex + 1) % alerts.length;
                const activeAlert = alerts[currentIndex];

                bubble.querySelector('.alert-title').textContent = activeAlert.title;
                bubble.querySelector('.alert-text').textContent = activeAlert.text;

                bubble.classList.add('active');
            }, 800); // Wait for slide-out animation to finish
        }, 15000);
    }

    // --- CASE STUDIES SWITCHER ---
    setupCaseStudies() {
        const buttons = document.querySelectorAll('.case-tab-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.renderCaseStudy(btn.getAttribute('data-case'));
            });
        });
    }

    renderCaseStudy(key) {
        const data = CASE_STUDIES[key];
        if (!data) return;

        // Title and copy
        document.getElementById('case-title').textContent = data.title;
        document.getElementById('case-problem').innerHTML = data.problem;
        document.getElementById('case-solution').innerHTML = data.solution;

        // Badges
        document.getElementById('case-badge1-num').textContent = data.badges[0].num;
        document.getElementById('case-badge1-lbl').textContent = data.badges[0].lbl;
        document.getElementById('case-badge2-num').textContent = data.badges[1].num;
        document.getElementById('case-badge2-lbl').textContent = data.badges[1].lbl;
        document.getElementById('case-badge3-num').textContent = data.badges[2].num;
        document.getElementById('case-badge3-lbl').textContent = data.badges[2].lbl;

        // Graph
        document.getElementById('case-graph-title').textContent = data.graph.title;

        document.getElementById('case-stream1-label').textContent = data.graph.stream1.label;
        document.getElementById('case-stream1-val').textContent = data.graph.stream1.val;
        document.getElementById('case-stream1-bar').style.width = data.graph.stream1.width;

        document.getElementById('case-stream2-label').textContent = data.graph.stream2.label;
        document.getElementById('case-stream2-val').textContent = data.graph.stream2.val;
        document.getElementById('case-stream2-bar').style.width = data.graph.stream2.width;

        document.getElementById('case-stream3-label').textContent = data.graph.stream3.label;
        document.getElementById('case-stream3-val').textContent = data.graph.stream3.val;
        document.getElementById('case-stream3-bar').style.width = data.graph.stream3.width;
    }
}

// Instantiate App
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new AttributionApp();
    
    // Bind to window for HTML click calls (like footer links)
    window.app = app;

    // Helper to route based on URL hash
    const handleHashRouting = () => {
        const hash = window.location.hash;
        if (hash && hash.startsWith('#silo-')) {
            const siloId = hash.substring(1);
            if (SILO_DATA[siloId]) {
                // Short timeout to let layout calculations stabilize before scrolling
                setTimeout(() => {
                    app.showSilo(siloId);
                }, 150);
            }
        }
    };

    // Run on initial load
    handleHashRouting();

    // Listen for changes while on the page
    window.addEventListener('hashchange', handleHashRouting);
});
