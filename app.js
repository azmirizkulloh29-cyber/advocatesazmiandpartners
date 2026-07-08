/* ==========================================================================
   APP STATE & INITIALIZATION
   ========================================================================== */
let currentLang = localStorage.getItem('azmi_law_lang') || 'id';
let currentUser = null;

// Mock Attorneys Database
const attorneys = [
    {
        id: "azmi",
        name: "Azmi Rizkulloh, S.H., LL.M.",
        role: "Managing Partner",
        roleKey: "Partner",
        specialtyEn: "Corporate & Commercial Law, Litigation & Dispute Resolution",
        specialtyId: "Hukum Korporasi & Komersial, Litigasi & Penyelesaian Sengketa",
        practices: ["corporate", "litigation", "civil"],
        image: "assets/images/azmi.png",
        educationEn: [
            "Bachelor of Laws (S.H.), Universitas Indonesia",
            "Master of Laws (LL.M.), Harvard Law School"
        ],
        educationId: [
            "Sarjana Hukum (S.H.), Universitas Indonesia",
            "Master of Laws (LL.M.), Harvard Law School"
        ],
        transactionsEn: [
            "Lead counsel for a $1.2B merger of regional state-owned telecom operations.",
            "Defended a global oil conglomerate in a $450M international commercial arbitration dispute."
        ],
        transactionsId: [
            "Penasihat hukum utama dalam merger senilai $1,2 Miliar untuk operasional telekomunikasi BUMN.",
            "Membela konglomerat minyak global dalam arbitrase komersial internasional senilai $450 Juta."
        ]
    },
    {
        id: "Salma",
        name: "Salma Inayah, S.H., M.Kn",
        role: "International Partner",
        roleKey: "Partner",
        specialtyEn: "Banking & Finance, Real Estate Law",
        specialtyId: "Perbankan & Keuangan, Hukum Real Estat",
        practices: ["banking", "realestate", "corporate"],
        image: "assets/images/Salma.jpeg",
        educationEn: [
            "Bachelor of Arts (B.A.), Oxford University",
            "Juris Doctor (J.D.), Yale Law School"
        ],
        educationId: [
            "Bachelor of Arts (B.A.), Oxford University",
            "Juris Doctor (J.D.), Yale Law School"
        ],
        transactionsEn: [
            "Structured project financing of $850M for a new regional commercial hub.",
            "Represented major European investment bank in compliance structuring for local fintech licenses."
        ],
        transactionsId: [
            "Menyusun skema pembiayaan proyek senilai $850 Juta untuk pusat komersial regional baru.",
            "Mewakili bank investasi terkemuka Eropa dalam penyusunan kepatuhan lisensi fintech lokal."
        ]
    },
    {
        id: "wira",
        name: "Wira Aditya, S.H., M.H.",
        role: "Senior Partner",
        roleKey: "Partner",
        specialtyEn: "Criminal Law (Pidana), Civil Law (Perdata), Labor Law",
        specialtyId: "Hukum Pidana, Hukum Perdata, Hukum Ketenagakerjaan",
        practices: ["criminal", "civil", "labor"],
        image: "assets/images/wira.jpeg",
        educationEn: [
            "Bachelor of Laws (S.H.), Universitas Padjadjaran",
            "Master of Laws (M.H.), Universitas Indonesia"
        ],
        educationId: [
            "Sarjana Hukum (S.H.), Universitas Padjadjaran",
            "Magister Hukum (M.H.), Universitas Indonesia"
        ],
        transactionsEn: [
            "Secured full acquittal for corporate CEO accused of anti-trust violations.",
            "Negotiated collective bargaining agreement for Indonesia's largest logistics union."
        ],
        transactionsId: [
            "Mengamankan vonis bebas murni untuk CEO perusahaan yang dituduh melanggar anti-monopoli.",
            "Menegosiasikan perjanjian kerja bersama untuk serikat pekerja logistik terbesar di Indonesia."
        ]
    },
    {
        id: "Nazra",
        name: "Nazra Rinjane S.H., M.Kn.",
        role: "Senior Associate",
        roleKey: "Associate",
        specialtyEn: "Intellectual Property, Corporate Law",
        specialtyId: "Kekayaan Intelektual, Hukum Korporasi",
        practices: ["ip", "corporate"],
        image: "assets/images/nazra.jpeg",
        educationEn: [
            "Bachelor of Laws, Saint Petersburg State University",
            "Master of Laws (LL.M.), UC Berkeley School of Law"
        ],
        educationId: [
            "Bachelor of Laws, Saint Petersburg State University",
            "Master of Laws (LL.M.), UC Berkeley School of Law"
        ],
        transactionsEn: [
            "Protected proprietary machine learning models in copyright disputes for a regional unicorn.",
            "Registered global trademarks across 18 jurisdictions for a tech manufacturing firm."
        ],
        transactionsId: [
            "Melindungi model machine learning kepemilikan dalam sengketa hak cipta unicorn regional.",
            "Mendaftarkan merek dagang global di 18 yurisdiksi untuk perusahaan manufaktur teknologi."
        ]
    },
    {
        id: "arham",
        name: "Arham Maulana, S.H., M.Kn.",
        role: "Associate",
        roleKey: "Associate",
        specialtyEn: "Civil Law (Perdata), Real Estate Law",
        specialtyId: "Hukum Perdata, Hukum Real Estat",
        practices: ["civil", "realestate"],
        image: "assets/images/arham.jpeg",
        educationEn: [
            "Bachelor of Laws (S.H.), Universitas Gadjah Mada"
        ],
        educationId: [
            "Sarjana Hukum (S.H.), Universitas Gadjah Mada"
        ],
        transactionsEn: [
            "Conducted comprehensive title due diligence for a 150-hectare industrial zone expansion.",
            "Represented commercial landlords in high-value lease arbitration proceedings."
        ],
        transactionsId: [
            "Melakukan audit kepemilikan tanah secara menyeluruh untuk ekspansi kawasan industri seluas 150 hektar.",
            "Mewakili pemilik lahan komersial dalam arbitrase perselisihan sewa bernilai tinggi."
        ]
    },
    {
        id: "akmal",
        name: "Akmal Rijal, S.H., M.H.",
        role: "Associate",
        roleKey: "Associate",
        specialtyEn: "Labor & Employment, Civil Law",
        specialtyId: "Hukum Ketenagakerjaan, Hukum Perdata",
        practices: ["labor", "civil"],
        image: "assets/images/akmal.jpeg",
        educationEn: [
            "Bachelor of Laws (S.H.), Universitas Airlangga"
        ],
        educationId: [
            "Sarjana Hukum (S.H.), Universitas Airlangga"
        ],
        transactionsEn: [
            "Managed corporate reorganization employment audits for over 10,000 staff members.",
            "Drafted comprehensive executive employment structures for multiple multinational businesses."
        ],
        transactionsId: [
            "Mengelola audit ketenagakerjaan reorganisasi perusahaan untuk lebih dari 10.000 karyawan.",
            "Menyusun struktur ketenagakerjaan eksekutif yang komprehensif untuk berbagai perusahaan multinasional."
        ]
    },
    {
        id: "anggota7",
        name: "Alyasa Ibna, S.H., M.M.",
        role: "Associate",
        roleKey: "Associate",
        specialtyEn: "Corporate Law, Civil Law",
        specialtyId: "Hukum Korporasi, Hukum Perdata",
        practices: ["corporate", "civil"],
        image: "assets/images/alyasa.jpeg",
        educationEn: [
            "Bachelor of Laws (S.H.), Universitas Indonesia"
        ],
        educationId: [
            "Sarjana Hukum (S.H.), Universitas Indonesia"
        ],
        transactionsEn: [
            "Placeholder pengalaman 1.",
            "Placeholder pengalaman 2."
        ],
        transactionsId: [
            "Placeholder pengalaman 1.",
            "Placeholder pengalaman 2."
        ]
    }
];

// Mock Document Drawer (Client Portal)
const clientDocuments = [
    { name: "Shareholders_Agreement_Final.pdf", date: "2026-06-12", size: "4.8 MB" },
    { name: "Mediation_Minutes_Signed.pdf", date: "2026-06-04", size: "1.2 MB" },
    { name: "Property_Due_Diligence_Report.pdf", date: "2026-05-20", size: "15.4 MB" },
    { name: "NDA_Azmi_AstraGlobal.pdf", date: "2026-05-18", size: "850 KB" }
];

document.addEventListener("DOMContentLoaded", () => {
    initLanguage();
    initRouter();
    initScrollHeader();
    initMobileMenu();
    initStatsObserver();
    initLawyersDirectory();
    initContactForm();
    initPortal();
    initFloatingWidgets();
    lucide.createIcons(); // Initialize icons
});

/* ==========================================================================
   ROUTER (HASH ROUTER)
   ========================================================================== */
function initRouter() {
    const handleRoute = () => {
        let hash = window.location.hash || '#home';

        // Remove trailing slash if any
        if (hash.endsWith('/')) hash = hash.slice(0, -1);

        // Map drop-down practice area clicks back to #practice-areas
        let targetViewId = hash.substring(1);
        const subPracticeRoutes = ['corporate-law', 'litigation-law', 'ip-law', 'banking-law', 'labor-law', 'realestate-law', 'civil-law', 'criminal-law'];

        if (subPracticeRoutes.includes(targetViewId)) {
            targetViewId = 'practice-areas';
        }

        const activeView = document.getElementById(targetViewId);

        if (activeView) {
            // Hide all views
            document.querySelectorAll('.page-view').forEach(view => {
                view.classList.remove('active');
            });

            // Show target view
            activeView.classList.add('active');

            // Close mobile menu if open
            document.querySelector('.nav-menu').classList.remove('active');
            document.querySelector('.menu-toggle').classList.remove('active');

            // Update active menu link
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
                const link = item.querySelector('.nav-link');
                if (link && link.getAttribute('data-route') === hash) {
                    item.classList.add('active');
                }
            });

            // Special sub-practice anchor handling
            if (subPracticeRoutes.includes(hash.substring(1))) {
                const subAreaId = hash.substring(1);
                setTimeout(() => {
                    const block = document.getElementById(subAreaId);
                    if (block) {
                        block.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }, 400);
            } else {
                window.scrollTo(0, 0);
            }

            // If home page is active, check stats counter
            if (targetViewId === 'home') {
                triggerStatsCounter();
            }
        }
    };

    window.addEventListener('hashchange', handleRoute);
    handleRoute(); // Call once on load

    // Add navigation click listeners
    document.querySelectorAll('.nav-link, .footer-links a, .hero-actions a').forEach(link => {
        link.addEventListener('click', (e) => {
            const route = link.getAttribute('data-route') || link.getAttribute('href');
            if (route && route.startsWith('#')) {
                e.preventDefault();
                window.location.hash = route;
            }
        });
    });
}

/* ==========================================================================
   LANGUAGE SWITCHER
   ========================================================================== */
function initLanguage() {
    // Set UI switcher buttons active states
    const updateLangSwitcherUI = () => {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };

    // Global Translate Function
    window.translateUI = () => {
        updateLangSwitcherUI();

        // Translate text contents
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang] && translations[currentLang][key] !== undefined) {
                el.textContent = translations[currentLang][key];
            }
        });

        // Translate inputs placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[currentLang] && translations[currentLang][key] !== undefined) {
                el.placeholder = translations[currentLang][key];
            }
        });

        // Re-render components that are dynamically generated
        renderLawyers();
    };

    // Click handler
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentLang = btn.getAttribute('data-lang');
            localStorage.setItem('azmi_law_lang', currentLang);
            window.translateUI();
        });
    });

    window.translateUI(); // Execute translation on start
}

/* ==========================================================================
   SCROLLING HEADER
   ========================================================================== */
function initScrollHeader() {
    const header = document.querySelector('.header-wrapper');
    const backToTop = document.querySelector('.back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
}

/* ==========================================================================
   MOBILE MENU TOGGLE
   ========================================================================== */
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.nav-menu');

    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
        toggle.classList.toggle('active');
    });
}

/* ==========================================================================
   STATS COUNTER ANIMATION
   ========================================================================== */
let statsAnimated = false;

function initStatsObserver() {
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                triggerStatsCounter();
            }
        });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
}

function triggerStatsCounter() {
    const elements = document.querySelectorAll('.stat-number');
    if (statsAnimated || elements.length === 0) return;

    statsAnimated = true;
    elements.forEach(el => {
        const target = parseFloat(el.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        const duration = 2000; // ms
        const startTime = performance.now();

        const updateCount = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);

            // Easing function: easeOutQuad
            const easedProgress = progress * (2 - progress);
            const currentValue = easedProgress * target;

            if (isDecimal) {
                el.textContent = currentValue.toFixed(1);
            } else {
                el.textContent = Math.floor(currentValue);
            }

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                // Ensure exact final number is set
                el.textContent = target;
            }
        };

        requestAnimationFrame(updateCount);
    });
}

/* ==========================================================================
   LAWYERS DIRECTORY & MODAL
   ========================================================================== */
let lawyerFilter = 'all';
let lawyerSearchQuery = '';

function initLawyersDirectory() {
    const grid = document.querySelector('.team-grid');
    if (!grid) return;

    // Search trigger
    document.querySelector('.search-input').addEventListener('input', (e) => {
        lawyerSearchQuery = e.target.value.toLowerCase();
        renderLawyers();
    });

    // Filter tags triggers
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            lawyerFilter = btn.getAttribute('data-filter');
            renderLawyers();
        });
    });

    // Modal Close
    document.querySelector('.modal-close').addEventListener('click', () => {
        document.querySelector('.modal-overlay').classList.remove('active');
    });

    document.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target === document.querySelector('.modal-overlay')) {
            document.querySelector('.modal-overlay').classList.remove('active');
        }
    });

    renderLawyers();
}

function renderLawyers() {
    const grid = document.querySelector('.team-grid');
    if (!grid) return;

    grid.innerHTML = '';

    const filtered = attorneys.filter(attorney => {
        // Filter by role tag
        if (lawyerFilter !== 'all') {
            if (lawyerFilter === 'partners' && attorney.roleKey !== 'Partner') return false;
            if (lawyerFilter === 'associates' && attorney.roleKey !== 'Associate') return false;
        }

        // Search text matching
        if (lawyerSearchQuery) {
            const matchesName = attorney.name.toLowerCase().includes(lawyerSearchQuery);
            const specialty = currentLang === 'en' ? attorney.specialtyEn : attorney.specialtyId;
            const matchesSpecialty = specialty.toLowerCase().includes(lawyerSearchQuery);
            return matchesName || matchesSpecialty;
        }

        return true;
    });

    if (filtered.length === 0) {
        const noResult = document.createElement('div');
        noResult.style.gridColumn = 'span 4';
        noResult.style.textAlign = 'center';
        noResult.style.padding = '40px';
        noResult.style.color = 'var(--color-navy-slate)';
        noResult.textContent = currentLang === 'en' ? "No legal experts found matching your criteria." : "Tidak ditemukan ahli hukum yang sesuai dengan kriteria Anda.";
        grid.appendChild(noResult);
        return;
    }

    filtered.forEach(attorney => {
        const card = document.createElement('div');
        card.className = 'lawyer-card';
        card.innerHTML = `
            <div class="lawyer-photo">
                <img src="${attorney.image}" alt="${attorney.name}">
            </div>
            <div class="lawyer-info">
                <span class="lawyer-role">${attorney.role}</span>
                <h3 class="lawyer-name">${attorney.name}</h3>
                <p class="lawyer-specialty">${currentLang === 'en' ? attorney.specialtyEn : attorney.specialtyId}</p>
            </div>
        `;
        card.addEventListener('click', () => openLawyerModal(attorney));
        grid.appendChild(card);
    });
}

function openLawyerModal(attorney) {
    const modal = document.querySelector('.modal-overlay');

    document.getElementById('modal-attorney-name').textContent = attorney.name;
    document.getElementById('modal-attorney-role').textContent = attorney.role;
    document.getElementById('modal-attorney-image').src = attorney.image;

    // Setup Practice details
    const specialtyText = currentLang === 'en' ? attorney.specialtyEn : attorney.specialtyId;
    document.getElementById('modal-attorney-spec').textContent = specialtyText;

    // Render education list
    const eduList = document.getElementById('modal-attorney-edu');
    eduList.innerHTML = '';
    const edus = currentLang === 'en' ? attorney.educationEn : attorney.educationId;
    edus.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        eduList.appendChild(li);
    });

    // Render transactions list
    const transList = document.getElementById('modal-attorney-trans');
    transList.innerHTML = '';
    const trans = currentLang === 'en' ? attorney.transactionsEn : attorney.transactionsId;
    trans.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        transList.appendChild(li);
    });

    modal.classList.add('active');
}

/* ==========================================================================
   ENCRYPTED CONSULTATION FORM
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('consultation-request-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show simulated loading/encryption phase
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;

        let steps = [
            currentLang === 'en' ? "Initializing local handshake..." : "Menginisialisasi jabat tangan lokal...",
            currentLang === 'en' ? "Generating AES-256 session key..." : "Membuat kunci sesi AES-256...",
            currentLang === 'en' ? "Encrypting packet payload..." : "Mengenkripsi muatan paket...",
            currentLang === 'en' ? "Transmitting via secure tunnel..." : "Mengirim melalui terowongan aman..."
        ];

        let index = 0;
        const interval = setInterval(() => {
            if (index < steps.length) {
                submitBtn.innerHTML = `<i class="lucide-lock" style="animation: spin 1s infinite linear;"></i> <span>${steps[index]}</span>`;
                index++;
            } else {
                clearInterval(interval);
                // Complete simulation
                const txId = 'TX-' + Math.random().toString(36).substr(2, 9).toUpperCase();
                const key = 'KEY-0x' + Math.random().toString(16).substr(2, 8).toUpperCase();

                let successMessage = currentLang === 'en'
                    ? `Consultation Request Secured!\n\nTransaction ID: ${txId}\nEncryption Key: ${key}\n\nOur Senior Partners will contact you within 2 business hours.`
                    : `Permintaan Konsultasi Diamankan!\n\nID Transaksi: ${txId}\nKunci Enkripsi: ${key}\n\nPartner Senior kami akan menghubungi Anda dalam waktu 2 jam kerja.`;

                alert(successMessage);
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        }, 800);
    });
}

/* ==========================================================================
   CLIENT PORTAL & SECURE CHAT
   ========================================================================== */
function initPortal() {
    const loginForm = document.getElementById('portal-login-form');
    const loginView = document.querySelector('.portal-login-card');
    const dashboard = document.querySelector('.portal-dashboard');

    if (!loginForm) return;

    // Simulated login credentials (client@azmi.com / password123)
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('portal-email').value;
        const password = document.getElementById('portal-password').value;

        if (email === 'client@azmi.com' && password === 'password123') {
            currentUser = { name: "Astra Global Holdings", email: "client@azmi.com" };

            // Toggle view visibility
            loginView.style.display = 'none';
            dashboard.classList.add('active');

            // Update Welcome Client Label
            document.getElementById('portal-client-name').textContent = currentUser.name;

            renderPortalDocuments();
            initPortalChat();
        } else {
            alert(currentLang === 'en'
                ? "Invalid secure credentials. Please enter 'client@azmi.com' and 'password123' for demo."
                : "Kredensial tidak valid. Silakan masukkan 'client@azmi.com' dan 'password123' untuk demo.");
        }
    });

    // Logout
    document.querySelector('.logout-btn').addEventListener('click', () => {
        currentUser = null;
        dashboard.classList.remove('active');
        loginView.style.display = 'block';
        loginForm.reset();
    });
}

function renderPortalDocuments() {
    const tbody = document.getElementById('portal-doc-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';
    clientDocuments.forEach(doc => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="doc-name"><i class="lucide-file-text"></i> ${doc.name}</td>
            <td>${doc.date}</td>
            <td>${doc.size}</td>
            <td><a href="#" class="download-link" onclick="event.preventDefault(); alert('Simulated Download: ${doc.name}');"><i class="lucide-download"></i></a></td>
        `;
        tbody.appendChild(tr);
    });
}

function initPortalChat() {
    const chatWindow = document.getElementById('portal-chat-window');
    const chatInput = document.getElementById('portal-chat-input');
    const sendBtn = document.getElementById('portal-chat-send');

    if (!chatWindow) return;

    // Reset window
    chatWindow.innerHTML = `
        <div class="chat-bubble attorney">
            <span>Hello, Astra Global team. I have uploaded the final mediation drafts. Please review and advise before tomorrow morning.</span>
            <span class="chat-time">10:30 AM</span>
        </div>
    `;

    const sendMessage = () => {
        const msgText = chatInput.value.trim();
        if (!msgText) return;

        // Render client message
        const clientBubble = document.createElement('div');
        clientBubble.className = 'chat-bubble client';
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        clientBubble.innerHTML = `
            <span>${msgText}</span>
            <span class="chat-time">${now}</span>
        `;
        chatWindow.appendChild(clientBubble);
        chatInput.value = '';
        chatWindow.scrollTop = chatWindow.scrollHeight;

        // Auto lawyer reply simulation after 1.5 seconds
        setTimeout(() => {
            const replyBubble = document.createElement('div');
            replyBubble.className = 'chat-bubble attorney';

            let replyText = currentLang === 'en'
                ? "Understood. The litigation partners are reviewing these inputs. I will update the file drawer shortly."
                : "Dimengerti. Tim partner litigasi kami sedang meninjau masukan ini. Saya akan memperbarui berkas di laci dokumen segera.";

            replyBubble.innerHTML = `
                <span>${replyText}</span>
                <span class="chat-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            `;
            chatWindow.appendChild(replyBubble);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }, 1500);
    };

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

/* ==========================================================================
   FLOATING WIDGETS
   ========================================================================== */
function initFloatingWidgets() {
    const backToTop = document.querySelector('.back-to-top');
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
