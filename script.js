document.addEventListener('DOMContentLoaded', function () {
    // ==========================================
    // 0. LOGIKA DIAGRAM FILOSOFI
    // ==========================================
    const nodeContents = [
        {
            badge: 'ELEMEN UTAMA',
            title: 'BIOLA',
            desc: 'Sebuah simbol tentang bagaimana keteguhan prinsip dan fokus yang terarah berpadu dengan proses pertumbuhan yang penuh seni, menunjukkan bahwa keindahan hidup lahir dari kedisiplinan,nilai-nilai dan filsafat kehidupan.'
        },
        {
            badge: 'ELEMEN KEDUA',
            title: 'LENGKUNG SVARA',
            desc: '“Svara” adalah bahasa sanskerta yang berarti bunyi dan bergabung dengan lengkungan. Bentuk yang saling bersinambungan menggabungkan segala aspek kehidupan sebagai guru pengabdian dengan mengamalkan nilai-nilai pondok untuk menciptakan sebuah karya'
        },
        {
            badge: 'ELEMEN KETIGA',
            title: 'BUNGA TERATAI',
            desc: 'Bunga teratai lahir dari kerja keras dan ketekunan yang dalam, mekar dengan anggun di atas panggung untuk menyebarkan keindahan, kedamaian, dan inspirasi bagi semua orang yang mendengarkannya.'
        },
        {
            badge: 'ELEMEN KEEMPAT',
            title: '5 SIMBOLIS',
            desc: '5 simbolis sebagai penggambaran moto dan panca jiwa Pondok Modern Darussalam Gontor dalam membentuk karakter pemimpin yang bermutu, berarti dan bermakna serta tangguh dalam menghadapi setiap masalah yang akan datang'
        }
    ];

    const nodeBtns = document.querySelectorAll('.node-btn');
    const lines = [
        document.getElementById('line-0'),
        document.getElementById('line-1'),
        document.getElementById('line-2'),
        document.getElementById('line-3')
    ];
    const titleEl = document.getElementById('filosofiTitle');
    const descEl = document.getElementById('filosofiDesc');
    const badgeEl = document.querySelector('.badge-filosofi');
    const diagramContainer = document.getElementById('diagramContainer');

    let currentIndex = 0;
    let cycleTimer = null;

    function activateNode(index) {
        currentIndex = index;

        nodeBtns.forEach((btn, i) => {
            if (i === index) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        lines.forEach((line, i) => {
            if (line) {
                if (i === index) {
                    line.classList.add('active-line');
                } else {
                    line.classList.remove('active-line');
                }
            }
        });

        if (titleEl && descEl && badgeEl && nodeContents[index]) {
            titleEl.style.opacity = '0';
            descEl.style.opacity = '0';

            setTimeout(() => {
                badgeEl.textContent = nodeContents[index].badge;
                titleEl.textContent = nodeContents[index].title;
                descEl.textContent = nodeContents[index].desc;
                titleEl.style.opacity = '1';
                descEl.style.opacity = '1';
            }, 200);
        }
    }

    function startAutoCycle() {
        stopAutoCycle();
        cycleTimer = setInterval(() => {
            currentIndex = (currentIndex + 1) % nodeContents.length;
            activateNode(currentIndex);
        }, 2500);
    }

    function stopAutoCycle() {
        if (cycleTimer) clearInterval(cycleTimer);
    }

    nodeBtns.forEach((btn, idx) => {
        btn.addEventListener('mouseenter', () => {
            stopAutoCycle();
            activateNode(idx);
        });

        btn.addEventListener('click', () => {
            stopAutoCycle();
            activateNode(idx);
        });
    });

    if (diagramContainer) {
        diagramContainer.addEventListener('mouseleave', () => {
            startAutoCycle();
        });
    }

    if (nodeBtns.length > 0) {
        startAutoCycle();
    }

    // ==========================================
    // 1. LOGIKA POP-UP DETAIL MODAL
    // ==========================================
    const tombolDetail = document.querySelectorAll(".btn-buka-detail");
    const modalEl = document.getElementById("modalDetailAcara");
    const modalElement = (modalEl && typeof bootstrap !== "undefined")
        ? bootstrap.Modal.getOrCreateInstance(modalEl)
        : null;

    function isiDaftarPersonel(elementId, dataTeks) {
        const ulElement = document.getElementById(elementId);
        if (!ulElement) return;

        ulElement.innerHTML = "";

        if (!dataTeks || dataTeks.trim() === "-" || dataTeks.trim() === "") {
            const li = document.createElement("li");
            li.textContent = "-";
            ulElement.appendChild(li);
            return;
        }

        const daftarNama = dataTeks.split(",");
        daftarNama.forEach(function (nama) {
            const bersih = nama.trim();
            if (bersih !== "") {
                const li = document.createElement("li");
                li.textContent = bersih;
                ulElement.appendChild(li);
            }
        });
    }

    function resetVideoModal() {
        const activeVideo = document.getElementById("modalVideoPlayer");
        if (activeVideo) {
            activeVideo.pause();
            activeVideo.removeAttribute("poster");
            activeVideo.removeAttribute("src");
            activeVideo.load();
        }
    }

    if (modalEl && !modalEl.dataset.videoResetBound) {
        modalEl.dataset.videoResetBound = "true";
        modalEl.addEventListener("hidden.bs.modal", resetVideoModal);
    }

    tombolDetail.forEach(function (tombol) {
        tombol.addEventListener("click", function (e) {
            e.preventDefault();
            resetVideoModal();

            const kode = this.getAttribute("data-kode") || "-";
            const kategori = (this.getAttribute("data-kategori") || "-").trim();
            const judul = this.getAttribute("data-judul") || "-";
            const durasi = this.getAttribute("data-durasi") || "-";
            const deskripsi = this.getAttribute("data-deskripsi") || "-";
            const posterUrl = (this.getAttribute("data-gambar") || "").trim();
            const videoUrl = (this.getAttribute("data-video") || "").trim();
            const kruVideo = (this.getAttribute("data-kru") || "-").trim();
            const skripTeks = (this.getAttribute("data-skrip") || "").trim();

            const elKode = document.getElementById("modalKode");
            const elKategori = document.getElementById("modalKategori");
            const elJudul = document.getElementById("modalJudul");
            const elDurasi = document.getElementById("modalDurasi");
            const elDeskripsi = document.getElementById("modalDeskripsi");

            if (elKode) elKode.textContent = kode;
            if (elKategori) elKategori.textContent = kategori;
            if (elJudul) elJudul.textContent = judul;
            if (elDurasi) elDurasi.textContent = durasi;
            if (elDeskripsi) elDeskripsi.textContent = deskripsi;

            const isVideoCategory = /video|short\s*movie|visual|film/i.test(kategori);

            const wrapGambarModal = document.getElementById("wrapGambarModal") || document.getElementById("modalGambar")?.closest(".mb-3") || null;
            const blokMusikKiri = document.getElementById("blokMusikKiri");
            const blokMusikKanan = document.getElementById("blokMusikKanan");
            const blokVideo = document.getElementById("blokVideo");
            const videoPlayer = document.getElementById("modalVideoPlayer");
            const elKruVideo = document.getElementById("modalKruVideo");
            const wrapSkripVideo = document.getElementById("wrapSkripVideo");
            const elSkrip = document.getElementById("modalSkrip");

            if (isVideoCategory) {
                if (wrapGambarModal) wrapGambarModal.style.display = "none";
                if (blokMusikKiri) blokMusikKiri.style.display = "none";
                if (blokMusikKanan) blokMusikKanan.style.display = "none";
                if (blokVideo) blokVideo.style.display = "block";

                if (elKruVideo) {
                    elKruVideo.textContent = kruVideo || "-";
                }

                if (wrapSkripVideo && elSkrip) {
                    if (skripTeks && skripTeks !== "-") {
                        elSkrip.textContent = skripTeks;
                        wrapSkripVideo.style.display = "block";
                    } else {
                        elSkrip.textContent = "-";
                        wrapSkripVideo.style.display = "none";
                    }
                }

                if (videoPlayer && videoUrl) {
                    if (posterUrl) {
                        videoPlayer.setAttribute("poster", posterUrl);
                    }
                    videoPlayer.src = videoUrl;
                    videoPlayer.load();
                }
            } else {
                if (blokVideo) blokVideo.style.display = "none";
                if (wrapSkripVideo) wrapSkripVideo.style.display = "none";
                if (wrapGambarModal) wrapGambarModal.style.display = "block";
                if (blokMusikKiri) blokMusikKiri.style.display = "block";
                if (blokMusikKanan) blokMusikKanan.style.display = "block";

                const imgEl = document.getElementById("modalGambar");
                if (imgEl) {
                    imgEl.src = posterUrl;
                }

                isiDaftarPersonel("modalVokalis", this.getAttribute("data-vokalis"));
                isiDaftarPersonel("modalGitaris", this.getAttribute("data-gitaris"));
                isiDaftarPersonel("modalDrummer", this.getAttribute("data-drummer"));
                isiDaftarPersonel("modalKeyboardis", this.getAttribute("data-keyboardis"));
                isiDaftarPersonel("modalBassist", this.getAttribute("data-bassist"));

                const elLagu = document.getElementById("modalLagu");
                const elLirik = document.getElementById("modalLirik");
                if (elLagu) elLagu.textContent = this.getAttribute("data-lagu") || "-";
                if (elLirik) elLirik.textContent = this.getAttribute("data-lirik") || "-";

                const lagu2 = this.getAttribute("data-lagu2");
                const lirik2 = this.getAttribute("data-lirik2");
                const wrapLagu2 = document.getElementById("wrapLagu2");
                const elLagu2 = document.getElementById("modalLagu2");
                const elLirik2 = document.getElementById("modalLirik2");

                if (wrapLagu2 && elLagu2 && elLirik2) {
                    if (lagu2 && lagu2.trim() !== "-" && lagu2.trim() !== "") {
                        wrapLagu2.style.display = "block";
                        elLagu2.textContent = lagu2;
                        elLirik2.textContent = (lirik2 && lirik2.trim() !== "-") ? lirik2 : "-";
                    } else {
                        wrapLagu2.style.display = "none";
                    }
                }
            }

            if (modalElement) {
                modalElement.show();
            }
        });
    });

    // ==========================================
    // 2. LOGIKA FILTER KATEGORI
    // ==========================================
    const filterButtons = document.querySelectorAll(".btn-cat");
    const cards = document.querySelectorAll(".card-categori");

    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filterButtons.forEach(b => b.classList.remove("active"));
            this.classList.add("active");

            const selectedCategory = (this.getAttribute("data-filter") || "").trim();

            cards.forEach(function (card) {
                const cardCategory = (card.getAttribute("data-category") || "").trim();
                if (selectedCategory === "semua" || selectedCategory === "all" || cardCategory === selectedCategory) {
                    card.classList.remove("hidden-card");
                } else {
                    card.classList.add("hidden-card");
                }
            });
        });
    });

    // ==========================================
    // 3. LOGIKA NAVBAR AUTO-CLOSE DI HP
    // ==========================================
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link, .navbar .btn");
    const navbarCollapse = document.getElementById("navbarNav");

    if (navbarCollapse) {
        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                if (navbarCollapse.classList.contains("show")) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            });
        });
    }

    // ==========================================
    // 4. KLIK GAMBAR DI MODAL UNTUK MEMBESAR
    // ==========================================
    const modalGambarEl = document.getElementById("modalGambar");
    const imageLightbox = document.getElementById("imageLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeLightbox = document.getElementById("closeLightbox");

    function bukaLightbox(src, captionText) {
        if (!imageLightbox || !lightboxImg || !src) return;
        lightboxImg.src = src;
        if (lightboxCaption) {
            lightboxCaption.textContent = captionText || "";
        }
        imageLightbox.classList.add("show");
        imageLightbox.setAttribute("aria-hidden", "false");
    }

    function tutupLightbox() {
        if (!imageLightbox) return;
        imageLightbox.classList.remove("show");
        imageLightbox.setAttribute("aria-hidden", "true");
    }

    if (modalGambarEl) {
        modalGambarEl.addEventListener("click", function () {
            const judulAcara = document.getElementById("modalJudul")?.textContent || "";
            bukaLightbox(this.currentSrc || this.src, judulAcara);
        });
    }

    if (closeLightbox) {
        closeLightbox.addEventListener("click", tutupLightbox);
    }

    if (imageLightbox) {
        imageLightbox.addEventListener("click", function (e) {
            if (e.target === imageLightbox) {
                tutupLightbox();
            }
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && imageLightbox?.classList.contains("show")) {
            tutupLightbox();
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const tlRows = document.querySelectorAll(".acara-tl-row");
    if (!tlRows.length) return;

    function setActiveRow(targetRow) {
        tlRows.forEach(function (row) {
            row.classList.remove("is-active");
        });
        if (targetRow) {
            targetRow.classList.add("is-active");
        }
    }

    tlRows.forEach(function (row) {
        row.addEventListener("mouseenter", function () {
            setActiveRow(this);
        });

        row.addEventListener("focusin", function () {
            setActiveRow(this);
        });

        row.addEventListener("click", function () {
            setActiveRow(this);
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const tlRows = Array.from(document.querySelectorAll(".acara-tl-row"));
    if (!tlRows.length) return;

    let hoverTimeout = null;

    function updateTimelineState(activeRow) {
        const activeIdx = tlRows.indexOf(activeRow);

        tlRows.forEach(function (row, idx) {
            row.classList.toggle("is-active", idx === activeIdx);
            row.classList.toggle("is-reached", idx <= activeIdx);
        });
    }

    // Inisialisasi baris awal yang punya .is-active
    const initialActive = tlRows.find((r) => r.classList.contains("is-active")) || tlRows[0];
    updateTimelineState(initialActive);

    tlRows.forEach(function (row) {
        row.addEventListener("mouseenter", function () {
            const target = this;
            clearTimeout(hoverTimeout);
            hoverTimeout = setTimeout(function () {
                updateTimelineState(target);
            }, 65);
        });

        row.addEventListener("mouseleave", function () {
            clearTimeout(hoverTimeout);
        });

        row.addEventListener("focusin", function () {
            clearTimeout(hoverTimeout);
            updateTimelineState(this);
        });

        row.addEventListener("click", function () {
            clearTimeout(hoverTimeout);
            updateTimelineState(this);
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const mobItems = Array.from(document.querySelectorAll(".mob-notch-item"));
    const topLinks = Array.from(document.querySelectorAll("#mainTopNav .nav-link"));
    const indicator = document.getElementById("mobNotchIndicator");
    const topNav = document.getElementById("mainTopNav");

    let isManualScrolling = false;
    let scrollUnlockTimer = null;

    function getNavOffset() {
        if (!topNav) return 80;
        const style = window.getComputedStyle(topNav);
        if (style.display === "none" || style.visibility === "hidden") return 20;
        return topNav.offsetHeight + 12;
    }

    function getElementTopDoc(el) {
        return el.getBoundingClientRect().top + window.scrollY;
    }

    function setActiveMenu(index) {
        if (index < 0 || index >= mobItems.length) return;

        mobItems.forEach((item, idx) => {
            item.classList.toggle("is-active", idx === index);
        });

        topLinks.forEach((link, idx) => {
            link.classList.toggle("active", idx === index);
        });

        if (indicator) {
            indicator.style.transform = `translateX(${index * 100}%)`;
        }
    }

    function scrollToSection(href, index) {
        setActiveMenu(index);

        if (!href || !href.startsWith("#") || href.length <= 1) return;
        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        isManualScrolling = true;
        clearTimeout(scrollUnlockTimer);

        const targetY = getElementTopDoc(targetEl) - getNavOffset();

        window.scrollTo({
            top: Math.max(0, targetY),
            behavior: "smooth",
        });

        scrollUnlockTimer = setTimeout(function () {
            isManualScrolling = false;
        }, 850);
    }

    // Inisialisasi posisi awal menu aktif
    const activeFromDom = mobItems.findIndex((item) =>
        item.classList.contains("is-active")
    );
    setActiveMenu(activeFromDom >= 0 ? activeFromDom : 0);

    // Klik item di bottom navbar mobile
    mobItems.forEach((item, idx) => {
        item.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href && href.startsWith("#") && href.length > 1) {
                e.preventDefault();
                scrollToSection(href, idx);
            } else {
                setActiveMenu(idx);
            }
        });
    });

    // Klik link di top navbar desktop
    topLinks.forEach((link, idx) => {
        link.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href && href.startsWith("#") && href.length > 1) {
                e.preventDefault();
                scrollToSection(href, idx);
            } else {
                setActiveMenu(idx);
            }
        });
    });

    // Kumpulkan section sesuai urutan menu
    const sections = mobItems.map((item) => {
        const href = item.getAttribute("href");
        return href && href.startsWith("#") && href.length > 1
            ? document.querySelector(href)
            : null;
    });

    function handleScrollSpy() {
        if (isManualScrolling) return;

        const nearBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 24;

        if (nearBottom && sections.length > 0) {
            const lastValidIdx = sections.reduceRight(
                (acc, sec, idx) => (acc === -1 && sec ? idx : acc),
                -1
            );
            if (lastValidIdx !== -1) {
                setActiveMenu(lastValidIdx);
                return;
            }
        }

        const scrollPos = window.scrollY + getNavOffset() + window.innerHeight * 0.2;
        let currentIdx = 0;

        sections.forEach((sec, idx) => {
            if (sec && getElementTopDoc(sec) <= scrollPos) {
                currentIdx = idx;
            }
        });

        setActiveMenu(currentIdx);
    }

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    window.addEventListener("resize", function () {
        const currentActive = mobItems.findIndex((item) =>
            item.classList.contains("is-active")
        );
        setActiveMenu(currentActive >= 0 ? currentActive : 0);
    });
});