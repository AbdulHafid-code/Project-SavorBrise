document.addEventListener("DOMContentLoaded", async function () {
    const menuUnggulan = document.getElementById("menuUnggulan");

    if (!menuUnggulan) return;

    try {
        // Ambil data menu
        const response = await fetch("js/menu.json");
        const dataMenu = await response.json();

        // Acak data menu
        const menuAcak = [...dataMenu]
            .sort(() => Math.random() - 0.5)
            .slice(0, 4);

        // Tampilkan menu rekomendasi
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

        // Event klik tombol keranjang
        // Event klik tombol keranjang
menuUnggulan.addEventListener("click", function (e) {

    const tombol = e.target.closest(".btnCart");

    if (!tombol) return;

    e.preventDefault();
    e.stopPropagation();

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