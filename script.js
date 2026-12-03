// Variabel penyimpan data
let jumMuka = 0;
let jumBelakang = 0;
let total = 0;

// Fungsi lempar koin sekali
function lemparSekali() {
    let hasil = Math.random() < 0.5 ? 'muka' : 'belakang';
    
    // Putar animasi koin
    let koin = document.getElementById('koin');
    koin.style.transform = 'rotateY(1080deg)';
    
    setTimeout(() => {
        if (hasil === 'muka') {
            koin.style.transform = 'rotateY(0deg)';
            jumMuka++;
        } else {
            koin.style.transform = 'rotateY(180deg)';
            jumBelakang++;
        }
        total++;
        updateTampilan();
    }, 500);
}

// Fungsi lempar banyak kali
function lemparBanyak(jumlah) {
    for (let i = 0; i < jumlah; i++) {
        if (Math.random() < 0.5) {
            jumMuka++;
        } else {
            jumBelakang++;
        }
    }
    total += jumlah;
    updateTampilan();
}

// Perbarui angka di layar
function updateTampilan() {
    let persenMuka = total > 0 ? ((jumMuka / total) * 100).toFixed(1) : 0;
    let persenBelakang = total > 0 ? ((jumBelakang / total) * 100).toFixed(1) : 0;
    
    document.getElementById('total').textContent = total;
    document.getElementById('jumMuka').textContent = jumMuka;
    document.getElementById('jumBelakang').textContent = jumBelakang;
    document.getElementById('persenMuka').textContent = persenMuka;
    document.getElementById('persenBelakang').textContent = persenBelakang;
}

// Reset semua data
function reset() {
    jumMuka = 0;
    jumBelakang = 0;
    total = 0;
    document.getElementById('koin').style.transform = 'rotateY(0deg)';
    updateTampilan();
}