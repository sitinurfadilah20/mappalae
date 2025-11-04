// Inisialisasi peta
const map = L.map('map').setView([-5.1464, 119.4360], 18);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 22,
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Daftar lokasi sekolah
const lokasi = [
  { name: "Gerbang Utama", lat: -5.1461, lng: 119.4362 },
  { name: "Lab RPL", lat: -5.1463, lng: 119.4361 },
  { name: "Kantin", lat: -5.1466, lng: 119.4358 },
  { name: "Ruang Guru", lat: -5.1462, lng: 119.4363 }
];

// Tambahkan semua marker ke peta
lokasi.forEach(item => {
  L.marker([item.lat, item.lng]).addTo(map)
    .bindPopup(`<b>${item.name}</b>`);
});

// Ambil elemen-elemen penting
const searchBox = document.getElementById("searchBox");
const welcomeBox = document.getElementById("welcome");

// Fungsi sembunyikan box selamat datang
function hideWelcome() {
  if (welcomeBox && welcomeBox.style.display !== "none") {
    welcomeBox.style.opacity = "0";
    setTimeout(() => { welcomeBox.style.display = "none"; }, 400);
  }
}

// Event ketika user tekan Enter di kolom pencarian
searchBox.addEventListener("keyup", e => {
  if (e.key === "Enter") {
    const query = searchBox.value.toLowerCase();
    const found = lokasi.find(l => l.name.toLowerCase().includes(query));

    hideWelcome(); // hilangkan pesan saat user cari

    if (found) {
      map.setView([found.lat, found.lng], 20);
      L.popup()
        .setLatLng([found.lat, found.lng])
        .setContent(`<b>${found.name}</b>`)
        .openOn(map);
    } else {
      alert("Lokasi tidak ditemukan 😕");
    }
  }
});

// Kalau user klik di peta juga hilangkan pesan selamat datang
map.on("click", hideWelcome);
