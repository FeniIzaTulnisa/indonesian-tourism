// Function format mata uang Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(angka);
}

// Function menghitung total biaya transaksi
function hitungTotalBayar(hargaSatuan, jumlah) {
    return hargaSatuan * jumlah;
}

// Function update estimasi harga secara otomatis saat user memilih paket/jumlah
function updateEstimasiHarga() {
    const selectLayanan = document.getElementById("layanan");
    const hargaSatuan = parseInt(selectLayanan.value) || 0;
    const jumlah = parseInt(document.getElementById("jumlah").value) || 1;
    const total = hitungTotalBayar(hargaSatuan, jumlah);

    document.getElementById("estimasiTotal").textContent = formatRupiah(total);
}

// Otomatis memilih paket jika user klik tombol "Booking" / "Pilih Paket" dari halaman lain
window.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const kodePaket = params.get("paket");

    if (kodePaket) {
        const selectLayanan = document.getElementById("layanan");
        for (let i = 0; i < selectLayanan.options.length; i++) {
            if (selectLayanan.options[i].getAttribute("data-kode") === kodePaket) {
                selectLayanan.selectedIndex = i;
                updateEstimasiHarga();
                break;
            }
        }
    }
});

// Function utama untuk memproses transaksi saat form disubmit
function prosesTransaksi(event) {
    event.preventDefault();

    const selectLayanan = document.getElementById("layanan");
    const hargaSatuan = parseInt(selectLayanan.value);

    if (!hargaSatuan || hargaSatuan === 0) {
        alert("Silakan pilih paket wisata atau hotel terlebih dahulu!");
        return;
    }

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const telepon = document.getElementById("telepon").value;
    const tanggal = document.getElementById("tanggal").value;
    const jumlah = parseInt(document.getElementById("jumlah").value);
    const metode = document.getElementById("metode").value;
    const namaLayanan = selectLayanan.options[selectLayanan.selectedIndex].text;

    const totalPembayaran = hitungTotalBayar(hargaSatuan, jumlah);
    const kodeInvoice = "INV-PINK-" + Math.floor(100000 + Math.random() * 900000);

    const hasilBox = document.getElementById("hasilTransaksi");
    hasilBox.style.display = "block";
    hasilBox.innerHTML = `
        <div class="receipt-header">
            <h3>E-Receipt Transaksi Wisata</h3>
            <small>Indonesian Tourism Official Booking</small>
        </div>
        <div class="receipt-row"><span>Kode Booking:</span><strong>${kodeInvoice}</strong></div>
        <div class="receipt-row"><span>Nama Wisatawan:</span><strong>${nama}</strong></div>
        <div class="receipt-row"><span>Kontak:</span><span>${email} | ${telepon}</span></div>
        <div class="receipt-row"><span>Layanan:</span><strong>${namaLayanan}</strong></div>
        <div class="receipt-row"><span>Tanggal Kunjungan:</span><span>${tanggal}</span></div>
        <div class="receipt-row"><span>Jumlah:</span><span>${jumlah} (Orang / Malam)</span></div>
        <div class="receipt-row"><span>Metode Pembayaran:</span><span>${metode}</span></div>
        <div class="receipt-row"><span>Status:</span><span class="status-badge">Terkonfirmasi</span></div>
        <div class="receipt-total">
            <span>Total Dibayar</span>
            <span>${formatRupiah(totalPembayaran)}</span>
        </div>
    `;

    hasilBox.scrollIntoView({ behavior: "smooth" });
}