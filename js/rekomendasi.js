document.addEventListener("DOMContentLoaded", async function () {
    const menuUnggulan = document.getElementById("menuUnggulan");
    try {
        // Ambil data menu dari file json
        const response = await fetch("js/menu.json");
        const dataMenu = await response.json();
        console.log(dataMenu);
        
        // Acak data menu
        const menuAcak = [...dataMenu].sort(() => Math.random() - 0.5).slice(0, 4);

        // Tampilkan menu rekomendasi, map digunakan untuk mengubah data array menjadi array baru dalam card html yang lalu array tersebut di satukan jadi string pakai join() lalu ditampilkan pakai inner html
        menuUnggulan.innerHTML = menuAcak.map(menu => `
            <div class="menuCard" data-id="${menu.id}">
                <img src="${menu.img.replace('../', '')}" alt="${menu.nama}">
                <div class="infoMenu">
                    <h3>${menu.nama}</h3>
                    <p>${menu.deskripsi}</p>
                    <div class="menuBottom">
                        <h4>Rp ${Number(menu.harga).toLocaleString("id-ID")}</h4>
                        <button
                            class="btnCart"
                            type="button"
                            data-id="${menu.id}">
                            <i class="bi bi-basket"></i>
                            <span>Keranjang</span>
                        </button>
                    </div>
                </div>
                <a href="pages/detail-menu.html?id=${menu.id}"
                   class="cardLink"
                   aria-label="Lihat detail ${menu.nama}">
                </a>
            </div>
        `).join("");

        // klik menu
        menuUnggulan.addEventListener("click", function (e) {

            const tombol = e.target.closest(".btnCart");
            if (!tombol) return;
            // mencegah tindakan bawaan (default) dari browser.
            e.preventDefault();
            // menghentikan penyebaran event ke elemen induknya.
            e.stopPropagation();

            // mengambil id dari data-id pada card menunya
            const idMenu = tombol.dataset.id;

            // Cari objek menu berdasarkan ID
            const menuDipilih = dataMenu.find(menu =>
                String(menu.id) === String(idMenu)
            );
            // Kirim objek menu ke cart.js
            if (menuDipilih) {
                tambahKeKeranjang(menuDipilih);
            }
        });

    } catch (error) {
        console.error("Gagal mengambil rekomendasi menu:", error);
        menuUnggulan.innerHTML = "<p>Menu rekomendasi gagal dimuat.</p>";
    }
});