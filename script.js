const overlay = document.getElementById('overlayScreen');
        const imgTarget = document.getElementById('imgTarget');

        function tampilGambar(namaFile) {
            // Mengarahkan src gambar ke nama file yang diklik
            imgTarget.src = namaFile;
            // Menampilkan overlay
            overlay.style.display = 'flex';
        }

        function tutupGambar() {
            // Sembunyikan overlay
            overlay.style.display = 'none';
            // Kosongkan src agar saat dibuka kembali tidak muncul gambar lama sesaat
            imgTarget.src = "";
        }