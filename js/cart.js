
const KEY_KERANJANG = "keranjangSavorBrise";

// Mengambil data keranjang
function ambilKeranjang() {
    return JSON.parse(localStorage.getItem(KEY_KERANJANG)) || [];
}

// Menyimpan data keranjang
function simpanKeranjang(data) {
    localStorage.setItem(KEY_KERANJANG, JSON.stringify(data));
}

// Menambahkan menu ke keranjang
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

    simpanKeranjang(keranjang);

    alert(menu.nama + " berhasil ditambahkan ke keranjang!");
}

// Menghapus menu dari keranjang
function hapusDariKeranjang(id) {

    let keranjang = ambilKeranjang();

    keranjang = keranjang.filter(item =>
        String(item.id) !== String(id)
    );

    simpanKeranjang(keranjang);
}

// Mengubah jumlah menu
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

// Menghitung total harga
function hitungTotalKeranjang() {

    const keranjang = ambilKeranjang();

    return keranjang.reduce((total, menu) => {
        return total + (menu.harga * menu.jumlah);
    }, 0);
}

// Format rupiah
function formatRupiah(angka) {

    return "Rp " + Number(angka).toLocaleString("id-ID");

}


// Menampilkan indikator keranjang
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

// Jalankan saat halaman dibuka
updateIndikatorKeranjang();