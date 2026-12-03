
const KEY_KERANJANG = "keranjangSavorBrise";

// Timer popup
let timerPopup;


// =====================================
// MENGAMBIL DATA KERANJANG
// =====================================
function ambilKeranjang() {

    return JSON.parse(localStorage.getItem(KEY_KERANJANG)) || [];

}


// =====================================
// MENYIMPAN DATA KERANJANG
// =====================================
function simpanKeranjang(data) {

    localStorage.setItem(KEY_KERANJANG, JSON.stringify(data));

    updateIndikatorKeranjang();

}


// =====================================
// MENAMPILKAN POPUP BERHASIL
// =====================================
function tampilkanPopupBerhasil(namaMenu) {

    let popup = document.getElementById("popupBerhasil");

    // Buat popup jika belum tersedia
    if (!popup) {

        popup = document.createElement("div");
        popup.id = "popupBerhasil";
        popup.className = "popupBerhasil";

        popup.innerHTML = `
            <div class="popupIcon">
                <i class="bi bi-check-lg"></i>
            </div>

            <div class="popupInfo">
                <h3>Berhasil!</h3>
                <p></p>
            </div>
        `;

        document.body.appendChild(popup);

    }

    // Isi pesan popup
    popup.querySelector(".popupInfo p").textContent =
        namaMenu + " berhasil ditambahkan ke keranjang!";

    // Tampilkan popup
    popup.classList.remove("hide");
    popup.classList.add("show");

    // Hapus timer sebelumnya
    clearTimeout(timerPopup);

    // Hilangkan popup setelah 3 detik
    timerPopup = setTimeout(() => {

        popup.classList.remove("show");
        popup.classList.add("hide");

    }, 3000);

}


// =====================================
// MENAMBAHKAN MENU KE KERANJANG
// =====================================
function tambahKeKeranjang(menu) {

    let keranjang = ambilKeranjang();

    // Cek apakah menu sudah ada
    const menuAda = keranjang.find(item =>
        String(item.id) === String(menu.id)
    );

    if (menuAda) {

        // Jika sudah ada, jumlah ditambah
        menuAda.jumlah += 1;

    } else {

        // Jika belum ada, masukkan menu baru
        keranjang.push({
            id: menu.id,
            nama: menu.nama,
            harga: Number(menu.harga),
            img: menu.img,
            jumlah: 1
        });

    }

    // Simpan perubahan keranjang
    simpanKeranjang(keranjang);

    // Tampilkan popup berhasil
    tampilkanPopupBerhasil(menu.nama);

}


// =====================================
// MENGHAPUS MENU DARI KERANJANG
// =====================================
function hapusDariKeranjang(id) {

    let keranjang = ambilKeranjang();

    keranjang = keranjang.filter(item =>
        String(item.id) !== String(id)
    );

    simpanKeranjang(keranjang);

}


// =====================================
// MENGUBAH JUMLAH MENU
// =====================================
function ubahJumlahKeranjang(id, jumlahBaru) {

    let keranjang = ambilKeranjang();

    const menu = keranjang.find(item =>
        String(item.id) === String(id)
    );

    if (!menu) return;

    if (jumlahBaru <= 0) {

        hapusDariKeranjang(id);
        return;

    }

    menu.jumlah = jumlahBaru;

    simpanKeranjang(keranjang);

}


// =====================================
// MENGHITUNG TOTAL HARGA
// =====================================
function hitungTotalKeranjang() {

    const keranjang = ambilKeranjang();

    return keranjang.reduce((total, menu) => {

        return total + (menu.harga * menu.jumlah);

    }, 0);

}


// =====================================
// FORMAT RUPIAH
// =====================================
function formatRupiah(angka) {

    return "Rp " + Number(angka).toLocaleString("id-ID");

}


// =====================================
// UPDATE INDIKATOR KERANJANG
// =====================================
function updateIndikatorKeranjang() {

    const indikator = document.getElementById("indikatorKeranjang");

    if (!indikator) return;

    const keranjang = ambilKeranjang();

    if (keranjang.length > 0) {

        indikator.style.display = "block";

    } else {

        indikator.style.display = "none";

    }

}


// =====================================
// JALANKAN SAAT HALAMAN DIBUKA
// =====================================
document.addEventListener("DOMContentLoaded", function () {

    updateIndikatorKeranjang();

});
