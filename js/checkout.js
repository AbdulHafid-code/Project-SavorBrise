
const daftarPesanan = document.getElementById("daftarPesanan");
const totalSubtotal = document.getElementById("totalSubtotal");
const formCheckout = document.getElementById("formCheckout");


// ===================================
// MENAMPILKAN ISI KERANJANG
// ===================================

function tampilkanKeranjang() {

    const keranjang = ambilKeranjang();

    // Jika keranjang kosong
    if (keranjang.length === 0) {

        daftarPesanan.innerHTML = `
            <div class="keranjangKosong">
                <i class="bi bi-basket"></i>
                <h3>Keranjang Masih Kosong</h3>
                <p>Silakan pilih menu terlebih dahulu.</p>
                <a href="Menu.html">Lihat Menu</a>
            </div>
        `;

        totalSubtotal.textContent = formatRupiah(0);
        return;
    }

    // Menampilkan setiap menu
    daftarPesanan.innerHTML = keranjang.map(menu => `
        <div class="itemPesanan" data-id="${menu.id}">

            <div class="gambarPesanan">
                <img src="${menu.img}" alt="${menu.nama}">
            </div>

            <div class="detailPesanan">

                <h3>${menu.nama}</h3>

                <p class="hargaSatuan">
                    ${formatRupiah(menu.harga)}
                </p>

                <div class="jumlahPesanan">

                    <button
                        type="button"
                        class="btnKurang"
                        data-id="${menu.id}">
                        <i class="bi bi-dash"></i>
                    </button>

                    <span>${menu.jumlah}</span>

                    <button
                        type="button"
                        class="btnTambah"
                        data-id="${menu.id}">
                        <i class="bi bi-plus"></i>
                    </button>

                </div>

            </div>

            <div class="aksiPesanan">

                <strong>
                    ${formatRupiah(menu.harga * menu.jumlah)}
                </strong>

                <button
                    type="button"
                    class="btnHapus"
                    data-id="${menu.id}"
                    title="Hapus pesanan">
                    <i class="bi bi-trash3"></i>
                </button>

            </div>

        </div>
    `).join("");

    // Menghitung subtotal
    totalSubtotal.textContent =
        formatRupiah(hitungTotalKeranjang());

}


// ===================================
// EVENT TOMBOL JUMLAH DAN HAPUS
// ===================================

daftarPesanan.addEventListener("click", function(event) {

    const tombol = event.target.closest("button");

    if (!tombol) return;

    const id = tombol.dataset.id;

    // Menambah jumlah
    if (tombol.classList.contains("btnTambah")) {

        const keranjang = ambilKeranjang();

        const menu = keranjang.find(item =>
            String(item.id) === String(id)
        );

        if (menu) {
            ubahJumlahKeranjang(id, menu.jumlah + 1);
        }

    }

    // Mengurangi jumlah
    else if (tombol.classList.contains("btnKurang")) {

        const keranjang = ambilKeranjang();

        const menu = keranjang.find(item =>
            String(item.id) === String(id)
        );

        if (menu) {
            ubahJumlahKeranjang(id, menu.jumlah - 1);
        }

    }

    // Menghapus menu
    else if (tombol.classList.contains("btnHapus")) {

        hapusDariKeranjang(id);

    }

    // Perbarui tampilan
    tampilkanKeranjang();

});


// ===================================
// CHECKOUT WHATSAPP
// ===================================

formCheckout.addEventListener("submit", function(event) {

    event.preventDefault();

    const keranjang = ambilKeranjang();

    // Validasi keranjang
    if (keranjang.length === 0) {

        alert("Keranjang masih kosong!");
        return;

    }

    // Mengambil informasi pemesan
    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const waktuPengambilan =
        document.getElementById("waktuPengambilan").value;
    const catatan = document.getElementById("catatan").value.trim();

    // Validasi informasi pemesan
    if (!nama || !telepon || !waktuPengambilan) {

        alert("Silakan lengkapi informasi pemesanan!");
        return;

    }

    // Menghitung total
    const subtotal = hitungTotalKeranjang();

    // Membuat daftar pesanan
    let daftarMenu = "";

    keranjang.forEach((menu, index) => {

        daftarMenu +=
            `${index + 1}. ${menu.nama}\n` +
            `   Jumlah: ${menu.jumlah}\n` +
            `   Harga: ${formatRupiah(menu.harga)}\n` +
            `   Subtotal: ${formatRupiah(menu.harga * menu.jumlah)}\n\n`;

    });

    // Format waktu pengambilan
    const waktuFormat = waktuPengambilan;

    // Membuat pesan WhatsApp
    const pesan =
`Halo SavorBrise!

Saya ingin melakukan pemesanan.

INFORMASI PEMESAN
Nama: ${nama}
Nomor Telepon: ${telepon}
Waktu Pengambilan: ${waktuFormat}

DAFTAR PESANAN
${daftarMenu}
TOTAL PEMBAYARAN
${formatRupiah(subtotal)}

CATATAN
${catatan || "Tidak ada catatan"}

Mohon konfirmasi pesanan saya.
Terima kasih!`;

    // Nomor WhatsApp tujuan
    const nomorWhatsApp = "6285731442529";

    // Membuat URL WhatsApp
    const urlWhatsApp =
        `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(pesan)}`;

    // ===================================
    // BERSIHKAN KERANJANG
    // ===================================

    simpanKeranjang([]);

    // Perbarui tampilan keranjang
    tampilkanKeranjang();

    // Bersihkan form
    formCheckout.reset();

    // Arahkan ke WhatsApp
    window.location.href = urlWhatsApp;

});


// ===================================
// MENAMPILKAN KERANJANG SAAT DIBUKA
// ===================================

tampilkanKeranjang();
