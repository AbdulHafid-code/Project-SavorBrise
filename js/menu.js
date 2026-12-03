
const daftarMenu = document.getElementById("daftarMenu");
const kategoriMenu = document.getElementById("kategoriMenu");
const searchMenu = document.getElementById("searchMenu");
const formSearch = document.getElementById("formSearch");
const pagination = document.getElementById("pagination");

const menuPerHalaman = 20;
let semuaMenu = [];
let kategoriAktif = "Semua";
let halamanAktif = 1;

// Event tombol keranjang pada katalog
daftarMenu.addEventListener("click", function(event) {

    const tombol = event.target.closest(".btnCart");

    if (!tombol) return;

    event.preventDefault();
    event.stopPropagation();

    const idMenu = tombol.dataset.id;

    const menuDipilih = semuaMenu.find(menu =>
        String(menu.id) === String(idMenu)
    );

    if (menuDipilih) {
        tambahKeKeranjang(menuDipilih);
    }

});

// mengampil url
const parameterURL = new URLSearchParams(window.location.search);
kategoriAktif = parameterURL.get("kategori") || "Semua";
searchMenu.value = parameterURL.get("search") || "";
halamanAktif = Math.max(1, Number(parameterURL.get("page")) || 1);

// mengubah url
function ubahURL() {
    const params = new URLSearchParams();
    if (kategoriAktif !== "Semua") {
        params.set("kategori", kategoriAktif);
    }
    const kataKunci = searchMenu.value.trim();
    if (kataKunci !== "") {
        params.set("search", kataKunci);
    }
    if (halamanAktif > 1) {
        params.set("page", halamanAktif);
    }
    const queryURL = params.toString();
    history.pushState(
        {},
        "",
        queryURL ? `?${queryURL}` : window.location.pathname
    );
}

// mengatur kategori aktif
function aturKategoriAktif() {
    const semuaKategori = kategoriMenu.querySelectorAll(".kategoriCard");
    semuaKategori.forEach(card => {
        card.classList.toggle(
            "aktif",
            card.dataset.kategori === kategoriAktif
        );
    });
}

// menampilkan menu
function tampilkanMenu() {

    const kataKunci = searchMenu.value.toLowerCase().trim();
    // Filter menu berdasarkan pencarian dan kategori
    const hasilFilter = semuaMenu.filter(menu => {
        const cocokSearch =
            menu.nama.toLowerCase().includes(kataKunci) ||
            menu.deskripsi.toLowerCase().includes(kataKunci);
        const cocokKategori =
            kategoriAktif === "Semua" ||
            menu.kategori === kategoriAktif;
        return cocokSearch && cocokKategori;
    });

    // Jika menu tidak ditemukan
    if (hasilFilter.length === 0) {

        daftarMenu.innerHTML = `
            <div class="menuKosong">
                <h3>Menu Tidak Ditemukan</h3>
                <p>Coba gunakan kata kunci atau kategori lainnya.</p>
            </div>
        `;

        pagination.innerHTML = "";
        return;
    }

    // Menghitung jumlah halaman
    const totalHalaman = Math.ceil(
        hasilFilter.length / menuPerHalaman
    );

    // Memastikan halaman aktif tidak melebihi jumlah halaman
    halamanAktif = Math.min(halamanAktif, totalHalaman);

    // Mengambil menu sesuai halaman
    const indexAwal = (halamanAktif - 1) * menuPerHalaman;
    const indexAkhir = indexAwal + menuPerHalaman;
    const menuDitampilkan = hasilFilter.slice(
        indexAwal,
        indexAkhir
    );

    // Menampilkan card menu
    daftarMenu.innerHTML = menuDitampilkan.map(menu => `
        <div class="menuCard">
            <img src="${menu.img}" alt="${menu.nama}">
            <div class="infoMenu">
                <h3>${menu.nama}</h3>
                <p>${menu.deskripsi}</p>
                <div class="menuBottom">
                    <h4>
                        Rp ${Number(menu.harga).toLocaleString("id-ID")}
                    </h4>
                    <button
                        class="btnCart"
                        type="button"
                        data-id="${menu.id}">
                        <i class="bi bi-basket"></i>
                        <span>Keranjang</span>
                    </button>
                </div>
            </div>
            <a
                href="detail-menu.html?id=${encodeURIComponent(menu.id)}"
                class="cardLink"
                aria-label="Lihat detail ${menu.nama}">
            </a>
        </div>
    `).join("");

    // Membuat pagination
    buatPagination(totalHalaman);
}

// membuat pagination
function buatPagination(totalHalaman) {
    let tombol = "";
    // Jika hanya ada 1 halaman, tampilkan 1 tombol saja
    if (totalHalaman <= 1) {
        pagination.innerHTML = `
            <button type="button" class="aktif">1</button>
        `;
        return;
    }

    // Tombol sebelumnya
    tombol += `
        <button
            type="button"
            data-halaman="${halamanAktif - 1}"
            ${halamanAktif === 1 ? "disabled" : ""}>
            <i class="bi bi-chevron-left"></i>
        </button>
    `;

    // Menentukan maksimal 3 nomor halaman
    let halamanAwal = Math.max(1, halamanAktif - 1);
    let halamanAkhir = Math.min(totalHalaman, halamanAwal + 2);

    // Jika mendekati halaman terakhir
    halamanAwal = Math.max(1, halamanAkhir - 2);

    // Menampilkan maksimal 3 nomor
    for (let i = halamanAwal; i <= halamanAkhir; i++) {
        tombol += `
            <button
                type="button"
                data-halaman="${i}"
                class="${halamanAktif === i ? "aktif" : ""}">
                ${i}
            </button>
        `;
    }

    // Tombol selanjutnya
    tombol += `
        <button
            type="button"
            data-halaman="${halamanAktif + 1}"
            ${halamanAktif === totalHalaman ? "disabled" : ""}>
            <i class="bi bi-chevron-right"></i>
        </button>
    `;
    pagination.innerHTML = tombol;
}

// klik tombol pagination
pagination.addEventListener("click", function(event) {
    const tombol = event.target.closest("button");
    if (!tombol || tombol.disabled) return;
    halamanAktif = Number(tombol.dataset.halaman);
    ubahURL();
    tampilkanMenu();
    daftarMenu.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// fitur searc
searchMenu.addEventListener("input", function() {
    halamanAktif = 1;
    tampilkanMenu();
});

// Ketika form pencarian disubmit
formSearch.addEventListener("submit", function(event) {
    event.preventDefault();
    halamanAktif = 1;
    ubahURL();
    tampilkanMenu();
});

// filter kategori
kategoriMenu.addEventListener("click", function(event) {
    const card = event.target.closest(".kategoriCard");
    if (!card) return;
    kategoriAktif = card.dataset.kategori;
    halamanAktif = 1;
    aturKategoriAktif();
    ubahURL();
    tampilkanMenu();
});


// ===================================
// MEMBACA KEMBALI URL
// KETIKA BACK / FORWARD
// ===================================

window.addEventListener("popstate", function() {
    const params = new URLSearchParams(window.location.search);
    kategoriAktif = params.get("kategori") || "Semua";
    searchMenu.value = params.get("search") || "";
    halamanAktif = Math.max(
        1,
        Number(params.get("page")) || 1
    );
    aturKategoriAktif();
    tampilkanMenu();
});


// ===================================
// MENGAMBIL DATA DARI JSON
// ===================================

fetch("../js/menu.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Gagal mengambil data menu.");
        }
        return response.json();
    })
    .then(data => {
        semuaMenu = data;
        // Pastikan kategori dari URL tersedia
        const kategoriTersedia = Array.from(
            kategoriMenu.querySelectorAll(".kategoriCard")
        ).map(card => card.dataset.kategori);
        if (!kategoriTersedia.includes(kategoriAktif)) {
            kategoriAktif = "Semua";
        }
        aturKategoriAktif();
        tampilkanMenu();
    })
    .catch(error => {
        console.error("Terjadi kesalahan:", error);
        daftarMenu.innerHTML = `
            <div class="menuKosong">
                <h3>Gagal Memuat Menu</h3>
                <p>Silakan coba muat ulang halaman.</p>
            </div>
        `;
    });
