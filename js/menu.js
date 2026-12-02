
const daftarMenu = document.getElementById("daftarMenu");

// Mengambil data dari JSON
fetch("../js/menu.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Gagal mengambil data menu");
        }

        return response.json();
    })
    .then(data => {

        // Melakukan perulangan untuk setiap data menu
        data.forEach(menu => {

            daftarMenu.innerHTML += `
                <div class="menuCard">

                    <img src="${menu.img}" alt="${menu.nama}">

                    <div class="infoMenu">
                        <h3>${menu.nama}</h3>

                        <p>${menu.deskripsi}</p>

                        <div class="menuBottom">
                            <h4>Rp ${Number(menu.harga).toLocaleString("id-ID")}</h4>

                            <button class="btnCart" type="button">
                                <i class="bi bi-basket"></i>
                                <span>Pesan</span>
                            </button>
                        </div>
                    </div>

                    <a href="detail-menu.html?id=${menu.id}"
                       class="cardLink"
                       aria-label="Lihat detail ${menu.nama}">
                    </a>

                </div>
            `;
        });

    })
    .catch(error => {
        console.error("Terjadi kesalahan:", error);
        daftarMenu.innerHTML = "<p>Gagal memuat daftar menu.</p>";
    });
