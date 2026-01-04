// JavaScript untuk PPSI Website - FINAL WITH PAGE TRANSITIONS

document.addEventListener('DOMContentLoaded', function() {
    initPageTransitions();
    initNavbar();
    initActiveMenu();     // <--- TAMBAHKAN INI (Fungsi Menu Aktif)
    initScrollAnimations();
    initMobileMenu();
    initButtonEffects();
    initSeksiBidang();
    initDewanKehormatan();
    initSmoothScroll();
    initBackToTop();
});

// --- FUNGSI BARU: Highlight Menu Aktif Otomatis ---
// GANTI FUNGSI initActiveMenu DENGAN INI:

function initActiveMenu() {
    // 1. Ambil nama file halaman yang sedang dibuka
    let currentPath = window.location.pathname;
    let currentPage = currentPath.split("/").pop();

    // Jika kosong (root), anggap index.html
    if (currentPage === "" || currentPage === "/") {
        currentPage = "index.html";
    }

    // 2. Ambil link hanya dari container yang punya ID 'desktop-menu'
    const menuContainer = document.getElementById('desktop-menu');
    if (!menuContainer) return; // Stop jika tidak ada menu

    const links = menuContainer.querySelectorAll('a');

    links.forEach(link => {
        // Ambil href dan bersihkan dari ./ atau folder
        const rawHref = link.getAttribute('href');
        const linkPage = rawHref.split("/").pop();

        // 3. Bandingkan Nama File
        if (linkPage === currentPage) {
            // Jika COCOK: Tambah class aktif
            link.classList.add('nav-active');
            
            // Hapus class warna bawaan agar hijau kita menang
            link.classList.remove('text-gray-300', 'text-white', 'hover:text-ppsi-accent');
        } 
    });
}

// 1. Page Transitions (EFEK HALUS PINDAH PAGE)
function initPageTransitions() {
    // A. Saat Halaman Muncul (Fade In)
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100); // Delay dikit biar smooth

    // B. Saat Link Diklik (Fade Out dulu, baru pindah)
    document.querySelectorAll('a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = this.href;
            const targetOrigin = new URL(target, window.location.href).origin;
            const currentOrigin = window.location.origin;

            // Hanya jalankan jika link internal (satu website) dan bukan anchor (#)
            if (targetOrigin === currentOrigin && !target.includes('#') && this.target !== '_blank') {
                e.preventDefault(); // Tahan dulu perpindahannya
                
                // Matikan opacity (Fade Out)
                document.body.classList.remove('loaded');

                // Tunggu animasi CSS selesai (600ms), baru pindah
                setTimeout(() => {
                    window.location = target;
                }, 600); 
            }
        });
    });
}

// 2. Navbar Scroll Effect
function initNavbar() {
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// 3. Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.bg-gray-800\\/50, section > div, img');
    animatedElements.forEach((el, index) => {
        el.classList.add(index % 2 === 0 ? 'fade-in-left' : 'fade-in-right');
        observer.observe(el);
    });
}

// 4. Mobile Menu Logic
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    
    if (hamburger) {
        // 1. Buat Container Menu
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        
        // 2. Isi HTML Menu (HANYA LINK SAJA, TANPA LOGO)
        // Kita hapus bagian gambar logo disini agar tidak ganda
        mobileMenu.innerHTML = `
          <nav class="flex flex-col w-full text-left" style="margin-top: 80px;">
                
                <a href="index.html" class="text-gray-300 hover:text-ppsi-accent hover:bg-gray-900 transition font-normal block text-sm border-b border-gray-800 py-3 pl-6">
                    Beranda
                </a>

                <a href="halberita.html" class="text-gray-300 hover:text-ppsi-accent hover:bg-gray-900 transition font-normal block text-sm border-b border-gray-800 py-3 pl-6">
                    Berita
                </a>

                <a href="paguron.html" class="text-gray-300 hover:text-ppsi-accent hover:bg-gray-900 transition font-normal block text-sm border-b border-gray-800 py-3 pl-6">
                    Data Paguron
                </a>

                <a href="komunitas.html" class="text-gray-300 hover:text-ppsi-accent hover:bg-gray-900 transition font-normal block text-sm border-b border-gray-800 py-3 pl-6">
                    Komunitas
                </a>

                <a href="sejarah.html" class="text-gray-300 hover:text-ppsi-accent hover:bg-gray-900 transition font-normal block text-sm border-b border-gray-800 py-3 pl-6">
                    Tentang
                </a>

            </nav>
        `;
        document.body.appendChild(mobileMenu);

        // 3. Buat Overlay (Layar Gelap)
        const overlay = document.createElement('div');
        overlay.className = 'mobile-menu-overlay';
        document.body.appendChild(overlay);

        // 4. Fungsi Buka/Tutup
        function toggleMenu() {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            
            // Kunci scroll body saat menu terbuka
            if (mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        }

        // 5. Event Listeners
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });
        
        overlay.addEventListener('click', toggleMenu);
        
        // Tutup menu saat link diklik
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    }
}

// 5. Button Effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('a[class*="bg-ppsi-accent"]');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => btn.style.transform = 'translateY(-2px)');
        btn.addEventListener('mouseleave', () => btn.style.transform = 'translateY(0)');
    });
}

// 6. Fitur Expand/Collapse Seksi Bidang
function initSeksiBidang() {
    const seksiCards = document.querySelectorAll('.seksi-card');
    seksiCards.forEach(card => {
        const header = card.querySelector('.seksi-header');
        const content = card.querySelector('.seksi-content');
        const arrow = card.querySelector('.seksi-arrow');
        if(!header || !content || !arrow) return;

        content.style.maxHeight = '0';
        content.classList.add('hidden');
        
        header.addEventListener('click', function(e) {
            e.stopPropagation();
            const isExpanded = card.classList.contains('expanded');
            if (isExpanded) {
                content.style.maxHeight = '0';
                content.style.opacity = '0';
                setTimeout(() => { content.classList.add('hidden'); }, 500);
                arrow.style.transform = 'rotate(0deg)';
                card.classList.remove('expanded');
            } else {
                content.classList.remove('hidden');
                void content.offsetWidth; 
                const height = content.scrollHeight;
                content.style.maxHeight = height + 'px';
                content.style.opacity = '1';
                arrow.style.transform = 'rotate(180deg)';
                card.classList.add('expanded');
            }
        });
    });
}

// 7. Fitur Expand/Collapse Dewan Kehormatan
function initDewanKehormatan() {
    const dewanCards = document.querySelectorAll('.dewan-card');
    dewanCards.forEach(card => {
        const header = card.querySelector('.dewan-header');
        const content = card.querySelector('.dewan-content');
        const arrow = card.querySelector('.dewan-arrow');
        if(!header || !content || !arrow) return;

        content.style.maxHeight = '0';
        content.classList.add('hidden');
        
        header.addEventListener('click', function(e) {
            e.stopPropagation();
            const isExpanded = card.classList.contains('expanded');
            if (isExpanded) {
                content.style.maxHeight = '0';
                content.style.opacity = '0';
                setTimeout(() => { content.classList.add('hidden'); }, 500);
                arrow.style.transform = 'rotate(0deg)';
                card.classList.remove('expanded');
            } else {
                content.classList.remove('hidden');
                void content.offsetWidth;
                const height = content.scrollHeight;
                content.style.maxHeight = height + 'px';
                content.style.opacity = '1';
                arrow.style.transform = 'rotate(180deg)';
                card.classList.add('expanded');
            }
        });
    });
}

// 8. Smooth Scroll (Untuk link Anchor #)
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault(); // Disini prevent default cuma buat anchor, bukan pindah page
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
}

// 9. Back to Top Button
function initBackToTop() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    button.className = 'back-to-top';
    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.classList.add('visible');
        } else {
            button.classList.remove('visible');
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}