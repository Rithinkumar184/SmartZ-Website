// Smooth scroll for anchor links
document.addEventListener('click', function(e) {
    const target = e.target.closest('a[href^="#"]');
    if (!target) return;
    const href = target.getAttribute('href');
    if (href === '#') return;
    const el = document.querySelector(href);
    if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

// Intersection Observer reveal-on-scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
    toggle.addEventListener('click', () => {
        const isOpen = nav.style.display === 'flex';
        nav.style.display = isOpen ? 'none' : 'flex';
    });
}

// Theme toggle with persistence
const themeToggleBtn = document.getElementById('theme-toggle');
const root = document.documentElement;
const storedTheme = localStorage.getItem('smartz_theme');
if (storedTheme === 'light') root.classList.add('light');
function updateThemeIcon() {
    const icon = themeToggleBtn?.querySelector('.theme-icon');
    if (!icon) return;
    const isLight = root.classList.contains('light');
    icon.textContent = isLight ? '🌞' : '🌙';
}
updateThemeIcon();
themeToggleBtn?.addEventListener('click', () => {
    root.classList.toggle('light');
    const mode = root.classList.contains('light') ? 'light' : 'dark';
    localStorage.setItem('smartz_theme', mode);
    updateThemeIcon();
});

// Simple i18n
const translations = {
    en: {
        'nav.categories': 'Categories',
        'nav.how': 'How it Works',
        'nav.join': 'Join Us',
        'nav.features': 'Features',
        'nav.testimonials': 'Testimonials',
        'nav.feedback': 'Feedback',
        'hero.title': 'Deliver Anything, Anytime with <span class="accent">SmartZ</span>',
        'hero.subtitle': 'From groceries and food to electronics and medicines — SmartZ brings your city to your door in minutes.',
        'hero.ctaExplore': 'Explore Categories',
        'hero.ctaPartner': 'Become a Partner',
        'hero.h1': 'Ultra-fast delivery',
        'hero.h2': 'Real-time tracking',
        'hero.h3': 'Trusted partners',
        'categories.title': 'Everything you need, in one app',
        'categories.subtitle': 'Browse across diverse categories and get them delivered seamlessly.',
        'how.title': 'How SmartZ Works',
        'how.subtitle': 'A simple flow designed for speed and reliability.',
        'how.choose': 'Choose',
        'how.track': 'Track',
        'how.receive': 'Receive',
        'join.title': 'Join the SmartZ Network',
        'join.subtitle': 'Opportunities for delivery partners, vendors, and customers.',
        'join.rolePartner': 'Delivery Partner',
        'join.roleVendor': 'Vendor',
        'join.roleCustomer': 'Customer',
        'join.apply': 'Apply Now',
        'join.partner': 'Partner with Us',
        'join.tellNeed': 'Tell Us What You Need',
        'features.title': 'Why SmartZ',
        'features.subtitle': 'Designed for performance and delight.',
        'testimonials.title': 'Loved by early users',
        'testimonials.subtitle': 'What customers and partners say about SmartZ.',
        'feedback.title': 'Tell us what you want',
        'feedback.subtitle': 'Feature requests, category suggestions, or partnership interest—your feedback shapes SmartZ.',
        'form.name': 'Name',
        'form.namePh': 'Your full name',
        'form.email': 'Email',
        'form.emailPh': 'you@example.com',
        'form.role': 'I am a',
        'form.roleSelect': 'Select role',
        'form.roleCustomer': 'Customer',
        'form.roleVendor': 'Vendor',
        'form.rolePartner': 'Delivery Partner',
        'form.roleOther': 'Other',
        'form.message': 'What would you like SmartZ to deliver or improve?',
        'form.messagePh': 'Share your thoughts...',
        'form.consent': 'I agree to be contacted about my feedback.',
        'form.submit': 'Send Feedback'
    },
    hi: {
        'nav.categories': 'श्रेणियाँ',
        'nav.how': 'यह कैसे काम करता है',
        'nav.join': 'हमसे जुड़ें',
        'nav.features': 'विशेषताएँ',
        'nav.testimonials': 'प्रशंसापत्र',
        'nav.feedback': 'फीडबैक',
        'hero.title': 'कभी भी, कुछ भी डिलीवर करें <span class="accent">SmartZ</span> के साथ',
        'hero.subtitle': 'किराने से लेकर इलेक्ट्रॉनिक्स और दवाइयों तक — SmartZ मिनटों में आपके दरवाजे तक शहर लाता है।',
        'hero.ctaExplore': 'श्रेणियाँ देखें',
        'hero.ctaPartner': 'पार्टनर बनें',
        'hero.h1': 'अतिशीघ्र डिलीवरी',
        'hero.h2': 'रीयल-टाइम ट्रैकिंग',
        'hero.h3': 'विश्वसनीय पार्टनर',
        'categories.title': 'सब कुछ, एक ही ऐप में',
        'categories.subtitle': 'विभिन्न श्रेणियाँ ब्राउज़ करें और आसानी से डिलीवर पाएं।',
        'how.title': 'SmartZ कैसे काम करता है',
        'how.subtitle': 'गति और विश्वसनीयता के लिए सरल प्रक्रिया।',
        'how.choose': 'चुनें',
        'how.track': 'ट्रैक करें',
        'how.receive': 'प्राप्त करें',
        'join.title': 'SmartZ नेटवर्क से जुड़ें',
        'join.subtitle': 'डिलीवरी पार्टनर, विक्रेता और ग्राहकों के लिए अवसर।',
        'join.rolePartner': 'डिलीवरी पार्टनर',
        'join.roleVendor': 'विक्रेता',
        'join.roleCustomer': 'ग्राहक',
        'join.apply': 'अभी आवेदन करें',
        'join.partner': 'हमारे साथ साझेदारी करें',
        'join.tellNeed': 'हमें बताएं आपको क्या चाहिए',
        'features.title': 'क्यों SmartZ',
        'features.subtitle': 'प्रदर्शन और आनंद के लिए डिज़ाइन किया गया।',
        'testimonials.title': 'प्रारंभिक उपयोगकर्ताओं द्वारा पसंद किया गया',
        'testimonials.subtitle': 'ग्राहक और पार्टनर क्या कहते हैं।',
        'feedback.title': 'हमें बताएं आपको क्या चाहिए',
        'feedback.subtitle': 'फ़ीचर अनुरोध, श्रेणी सुझाव, या साझेदारी—आपकी राय SmartZ बनाती है।',
        'form.name': 'नाम',
        'form.namePh': 'आपका पूरा नाम',
        'form.email': 'ईमेल',
        'form.emailPh': 'you@example.com',
        'form.role': 'मैं हूँ',
        'form.roleSelect': 'भूमिका चुनें',
        'form.roleCustomer': 'ग्राहक',
        'form.roleVendor': 'विक्रेता',
        'form.rolePartner': 'डिलीवरी पार्टनर',
        'form.roleOther': 'अन्य',
        'form.message': 'आप SmartZ से क्या डिलीवर/सुधार चाहते हैं?',
        'form.messagePh': 'अपनी राय साझा करें...',
        'form.consent': 'मैं सहमत हूँ कि मुझसे संपर्क किया जाए।',
        'form.submit': 'फीडबैक भेजें'
    },
    te: {
        'nav.categories': 'వర్గాలు',
        'nav.how': 'ఎలా పనిచేస్తుంది',
        'nav.join': 'మాతో చేరండి',
        'nav.features': 'ఫీచర్లు',
        'nav.testimonials': 'ప్రశంసలు',
        'nav.feedback': 'ఫీడ్బ్యాక్',
        'hero.title': 'ఏదైనా, ఎప్పుడైనా డెలివర్ చేయండి <span class="accent">SmartZ</span> తో',
        'hero.subtitle': 'దుకాణ సరుకుల నుంచి ఎలక్ట్రానిక్స్, మందులు వరకు — SmartZ మీ నగరాన్ని నిమిషాల్లో మీ ఇంటికి తెస్తుంది.',
        'hero.ctaExplore': 'వర్గాలు చూడండి',
        'hero.ctaPartner': 'పార్టనర్ అవ్వండి',
        'hero.h1': 'అతి వేగవంతమైన డెలివరీ',
        'hero.h2': 'రియల్-టైమ్ ట్రాకింగ్',
        'hero.h3': 'నమ్మకమైన భాగస్వాములు',
        'categories.title': 'మీకు కావలసింది అంతా, ఒక్క యాప్‌లో',
        'categories.subtitle': 'వివిధ వర్గాలను బ్రౌజ్ చేసి సులభంగా డెలివరీ పొందండి.',
        'how.title': 'SmartZ ఎలా పనిచేస్తుంది',
        'how.subtitle': 'వేగం మరియు విశ్వసనీయత కోసం సరళమైన ప్రక్రియ.',
        'how.choose': 'ఎంచుకోండి',
        'how.track': 'ట్రాక్ చేయండి',
        'how.receive': 'స్వీకరించండి',
        'join.title': 'SmartZ నెట్‌వర్క్‌లో చేరండి',
        'join.subtitle': 'డెలివరీ భాగస్వాములు, విక్రేతలు, కస్టమర్లకు అవకాశాలు.',
        'join.rolePartner': 'డెలివరీ భాగస్వామి',
        'join.roleVendor': 'విక్రేత',
        'join.roleCustomer': 'కస్టమర్',
        'join.apply': 'ఇప్పుడే దరఖాస్తు చేయండి',
        'join.partner': 'మాతో భాగస్వామ్యం చేయండి',
        'join.tellNeed': 'మీకు ఏమి కావాలో చెప్పండి',
        'features.title': 'ఎందుకు SmartZ',
        'features.subtitle': 'పనితీరు మరియు ఆనందానికి రూపుదిద్దుకుంది.',
        'testimonials.title': 'మొదటి వినియోగదారులచే ఆదరించబడింది',
        'testimonials.subtitle': 'కస్టమర్లు మరియు భాగస్వాములు ఏమంటున్నారు.',
        'feedback.title': 'మీకు ఏమి కావాలో చెప్పండి',
        'feedback.subtitle': 'ఫీచర్ అభ్యర్థనలు, వర్గ సూచనలు లేదా భాగస్వామ్యం—మీ అభిప్రాయం SmartZ ను రూపొందిస్తుంది.',
        'form.name': 'పేరు',
        'form.namePh': 'మీ పూర్తి పేరు',
        'form.email': 'ఈమెయిల్',
        'form.emailPh': 'you@example.com',
        'form.role': 'నేను',
        'form.roleSelect': 'భూమికను ఎంచుకోండి',
        'form.roleCustomer': 'కస్టమర్',
        'form.roleVendor': 'విక్రేత',
        'form.rolePartner': 'డెలివరీ భాగస్వామి',
        'form.roleOther': 'ఇతర',
        'form.message': 'SmartZ ఏం డెలివర్/మెరుగుపరచాలి?',
        'form.messagePh': 'మీ అభిప్రాయం పంచుకోండి...',
        'form.consent': 'నా ఫీడ్బ్యాక్ గురించి నన్ను సంప్రదించడానికి అంగీకరిస్తున్నాను.',
        'form.submit': 'ఫీడ్బ్యాక్ పంపండి'
    }
};

const langSelect = document.getElementById('lang-select');
const storedLang = localStorage.getItem('smartz_lang') || 'en';
if (langSelect) langSelect.value = storedLang;

function applyTranslations(lang) {
    const dict = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach(node => {
        const key = node.getAttribute('data-i18n');
        const value = dict[key];
        if (!value) return;
        node.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
        const key = node.getAttribute('data-i18n-placeholder');
        const value = dict[key];
        if (!value) return;
        node.setAttribute('placeholder', value);
    });
}

applyTranslations(storedLang);
langSelect?.addEventListener('change', () => {
    const lang = langSelect.value;
    localStorage.setItem('smartz_lang', lang);
    applyTranslations(lang);
});
// Feedback form logic with validation and localStorage draft
const form = document.querySelector('.feedback-form');
const statusEl = document.querySelector('.form-status');

function setStatus(message, type = 'info') {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.style.color = type === 'error' ? 'var(--danger)' : type === 'success' ? 'var(--ok)' : 'var(--muted)';
}

function saveDraft() {
    if (!form) return;
    const data = Object.fromEntries(new FormData(form));
    localStorage.setItem('smartz_feedback_draft', JSON.stringify(data));
}

function restoreDraft() {
    const raw = localStorage.getItem('smartz_feedback_draft');
    if (!raw || !form) return;
    try {
        const data = JSON.parse(raw);
        Object.entries(data).forEach(([k, v]) => {
            const input = form.elements.namedItem(k);
            if (input && 'value' in input) input.value = v;
        });
        if (data.consent && form.elements.namedItem('consent')) {
            form.elements.namedItem('consent').checked = true;
        }
    } catch {}
}

restoreDraft();

if (form) {
    form.addEventListener('input', () => {
        saveDraft();
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        setStatus('Validating...');
        const formData = new FormData(form);

        // Basic validation
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const role = String(formData.get('role') || '');
        const message = String(formData.get('message') || '').trim();
        const consent = form.querySelector('input[name="consent"]').checked;

        if (!name || !email || !role || !message || !consent) {
            setStatus('Please complete all fields and accept consent.', 'error');
            return;
        }

        // Build payload
        const payload = { name, email, role, message, submittedAt: new Date().toISOString() };

        // Append to localStorage and generate CSV download (no server)
        try {
            const storageKey = 'smartz_feedback_rows';
            const existing = localStorage.getItem(storageKey);
            const rows = existing ? JSON.parse(existing) : [];
            rows.push(payload);
            localStorage.setItem(storageKey, JSON.stringify(rows));

            const headers = ['Name','Email','Role','Message','Submitted At'];
            function escapeCSV(value) {
                const str = String(value ?? '');
                if (/[",\n]/.test(str)) {
                    return '"' + str.replace(/"/g, '""') + '"';
                }
                return str;
            }
            const csvLines = [headers.join(',')].concat(
                rows.map(r => [r.name, r.email, r.role, r.message, r.submittedAt].map(escapeCSV).join(','))
            );
            const csvContent = csvLines.join('\n');
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'SmartZ-feedback.csv';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            setStatus('Saved locally. CSV downloaded.', 'success');
            form.reset();
            localStorage.removeItem('smartz_feedback_draft');
        } catch (err) {
            console.error('SmartZ CSV save error:', err);
            setStatus('Could not save locally. Check browser storage permissions.', 'error');
        }
    });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

function toggleFeedbackForm() {
    var form = document.getElementById("feedbackForm");
    if (form.style.display === "none" || form.style.display === "") {
        form.style.display = "block";
    } else {
        form.style.display = "none";
    }
}
