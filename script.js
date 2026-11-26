const observerOptions = {
    threshold: 0.15 // Elemen akan muncul jika sudah terlihat 15% di layar
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Jika ingin efeknya berulang setiap di-scroll, hapus baris di bawah ini:
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

// Fungsi untuk mendaftarkan semua elemen ber-class 'reveal'
const setupReveal = () => {
    const reveals = document.querySelectorAll('.reveal, .reveal-left');
    reveals.forEach(el => observer.observe(el));
};

// Jalankan saat halaman siap
window.addEventListener('DOMContentLoaded', setupReveal);


// Testimoni Setting
const slider = document.querySelector('.testimonial-slider');
let isDown = false;
let startX;
let scrollLeft;

// Fungsi untuk membuat loop (teleportasi scroll)
const infiniteScroll = () => {
    // Jika sudah mentok kanan
    if (slider.scrollLeft >= slider.scrollWidth - slider.offsetWidth) {
        slider.scrollLeft = 1; // Balik ke awal banget
    } 
    // Jika mentok kiri
    else if (slider.scrollLeft <= 0) {
        slider.scrollLeft = slider.scrollWidth - slider.offsetWidth - 1; // Lempar ke akhir
    }
};

slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('grabbing'); // Ganti 'active' jadi 'grabbing' biar gak bentrok sama reveal
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
    isDown = false;
});

slider.addEventListener('mouseup', () => {
    isDown = false;
});

slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; 
    slider.scrollLeft = scrollLeft - walk;
    
    infiniteScroll(); // Cek posisi tiap kali digeser
});

// Tambahkan ini agar saat di-swipe manual di HP juga tetap loop
slider.addEventListener('scroll', infiniteScroll);


// PAKET setting
function openTab(evt, tabName) {
    var i, tabcontent, tablinks;

    // Sembunyikan semua konten tab
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
        tabcontent[i].classList.remove("active");
    }

    // Hilangkan class active dari semua tombol tab
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // Tampilkan tab yang dipilih & tambah class active pada tombolnya
    document.getElementById(tabName).style.display = "block";
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.className += " active";
}

// Bagian Tentang Kami > Visi Misi
function openVisiTab(evt, tabName) {
    const panes = document.querySelectorAll(".tab-pane-visi");
    const btns = document.querySelectorAll(".pill-btn");

    panes.forEach(p => p.classList.remove("active"));
    btns.forEach(b => b.classList.remove("active"));

    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// Bagian Paket Umroh 
function openLightbox(imgSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = imgSrc;
    lightbox.style.display = 'flex';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

