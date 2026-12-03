
const detailImg = document.getElementById("detailImg");
const detailNama = document.getElementById("detailNama");
const detailDeskripsi = document.getElementById("detailDeskripsi");
const detailStok = document.getElementById("detailStok");
const detailHarga = document.getElementById("detailHarga");
const detailKategori = document.getElementById("detailKategori");
const menuLainnya = document.getElementById("menuLainnya");
const btnTambahKeranjang = document.getElementById("btnTambahKeranjang");

// Mengambil ID menu dari URL
const parameterURL = new URLSearchParams(window.location.search);
const idMenu = parameterURL.get("id");

// Mengambil data menu dari JSON
fetch("../js/menu.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Gagal mengambil data menu.");
        }

        return response.json();
    })
    .then(data => {

        // Mencari menu berdasarkan ID
        const menuDipilih = data.find(menu =>
            String(menu.id) === String(idMenu)
        );

        // Jika menu tidak ditemukan
        if (!menuDipilih) {
            detailNama.textContent = "Menu Tidak Ditemukan";
            detailDeskripsi.textContent =
                "Maaf, menu yang kamu cari tidak tersedia.";
            return;
        }

        // Menampilkan detail menu
        tampilkanDetail(menuDipilih);

        // Event tombol keranjang
        btnTambahKeranjang.addEventListener("click", function() {
            tambahKeKeranjang(menuDipilih);
        });

        // Menampilkan menu lainnya
        tampilkanMenuLainnya(data, menuDipilih.id);
    })
    .catch(error => {
        console.error("Terjadi kesalahan:", error);

        detailNama.textContent = "Gagal Memuat Menu";
        detailDeskripsi.textContent =
            "Silakan coba muat ulang halaman.";
    });


// ===================================
// MENAMPILKAN DETAIL MENU
// ===================================

function tampilkanDetail(menu) {

    detailImg.src = menu.img;
    detailImg.alt = menu.nama;

    detailNama.textContent = menu.nama;
    detailDeskripsi.textContent = menu.deskripsi;

    detailStok.textContent = menu.stok ?? "-";

    detailHarga.textContent =
        "Rp " + Number(menu.harga).toLocaleString("id-ID");

    detailKategori.textContent = menu.kategori;

    document.title = menu.nama + " - SavorBrise.";
}


// ===================================
// MENAMPILKAN MENU LAINNYA
// ===================================

function tampilkanMenuLainnya(data, idTerpilih) {

    const menuLain = data
        .filter(menu => String(menu.id) !== String(idTerpilih))
        .slice(0, 4);

    menuLainnya.innerHTML = menuLain.map(menu => `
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
}


// ===================================
// EVENT MENU LAINNYA
// ===================================

menuLainnya.addEventListener("click", function(event) {

    const tombol = event.target.closest(".btnCart");

    if (!tombol) return;

    event.preventDefault();
    event.stopPropagation();

    const idMenu = tombol.dataset.id;

    fetch("../js/menu.json")
        .then(response => response.json())
        .then(data => {

            const menuDipilih = data.find(menu =>
                String(menu.id) === String(idMenu)
            );

            if (menuDipilih) {
                tambahKeKeranjang(menuDipilih);
            }

        })
        .catch(error => {
            console.error("Gagal menambahkan keranjang:", error);
        });

});
