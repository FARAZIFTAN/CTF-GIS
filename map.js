// map.js - Inisialisasi peta dan lokasi challenge

// Data challenges dengan lokasi geografis di Indonesia
export const challenges = [
    {
        id: 1,
        name: "Monumen Nasional",
        location: "Jakarta",
        coordinates: [-6.1754, 106.8272],
        description: "Temukan flag tersembunyi di jantung ibu kota Indonesia. Petunjuk: Tahun kemerdekaan Indonesia + 'MONAS'",
        difficulty: "easy",
        flag: "CTF{1945_MONAS}",
        solved: false
    },
    {
        id: 2,
        name: "Gedung Sate",
        location: "Bandung",
        coordinates: [-6.9024, 107.6186],
        description: "Landmark ikonik Bandung. Petunjuk: Bangunan ini terkenal dengan ornamen di atasnya yang menyerupai... tusuk sate!",
        difficulty: "easy",
        flag: "CTF{SATE_BANDUNG}",
        solved: false
    },
    {
        id: 3,
        name: "Candi Borobudur",
        location: "Magelang, Jawa Tengah",
        coordinates: [-7.6079, 110.2038],
        description: "Candi Buddha terbesar di dunia. Petunjuk: Jumlah stupa utama + nama candi (CAPS)",
        difficulty: "medium",
        flag: "CTF{1_BOROBUDUR}",
        solved: false
    },
    {
        id: 4,
        name: "Tugu Yogyakarta",
        location: "Yogyakarta",
        coordinates: [-7.7828, 110.3670],
        description: "Simbol kota pelajar. Petunjuk: Nama populer tugu ini + kode pos area JOGJA",
        difficulty: "medium",
        flag: "CTF{TUGU_55000}",
        solved: false
    },
    {
        id: 5,
        name: "Jembatan Suramadu",
        location: "Surabaya - Madura",
        coordinates: [-7.1865, 112.7849],
        description: "Jembatan terpanjang di Indonesia. Petunjuk: Gabungan 2 kota yang dihubungkan",
        difficulty: "medium",
        flag: "CTF{SURABAYA_MADURA}",
        solved: false
    },
    {
        id: 6,
        name: "Tanah Lot",
        location: "Bali",
        coordinates: [-8.6212, 115.0868],
        description: "Pura di atas batu karang menghadap laut. Petunjuk: Nama tempat dalam bahasa Indonesia artinya 'tanah di tengah laut'",
        difficulty: "hard",
        flag: "CTF{TANAH_LOT_BALI}",
        solved: false
    },
    {
        id: 7,
        name: "Bunaken",
        location: "Sulawesi Utara",
        coordinates: [1.6173, 124.7631],
        description: "Surga diving Indonesia. Petunjuk: Nama pulau ini + jenis ekosistem yang terkenal",
        difficulty: "hard",
        flag: "CTF{BUNAKEN_CORAL}",
        solved: false
    },
    {
        id: 8,
        name: "Raja Ampat",
        location: "Papua Barat",
        coordinates: [-0.2381, 130.5198],
        description: "Kepulauan dengan keanekaragaman hayati laut tertinggi di dunia. Petunjuk: Arti nama dalam bahasa Indonesia",
        difficulty: "hard",
        flag: "CTF{EMPAT_RAJA}",
        solved: false
    }
];

// Inisialisasi peta Leaflet
export function initMap() {
    // Buat peta dengan center di Indonesia
    const map = L.map('map').setView([-2.5, 118.0], 5);

    // Tambahkan tile layer OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);

    return map;
}

// Buat custom icon untuk marker
function createCustomIcon(solved = false) {
    const iconColor = solved ? 'green' : 'red';
    const iconHtml = `
        <div style="
            background-color: ${iconColor};
            width: 30px;
            height: 30px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 3px solid white;
            box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        ">
            <div style="
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) rotate(45deg);
                color: white;
                font-size: 16px;
                font-weight: bold;
            ">${solved ? '✓' : '🚩'}</div>
        </div>
    `;

    return L.divIcon({
        html: iconHtml,
        className: 'custom-marker',
        iconSize: [30, 42],
        iconAnchor: [15, 42],
        popupAnchor: [0, -42]
    });
}

// Tambahkan markers untuk setiap challenge
export function addChallengeMarkers(map, onMarkerClick) {
    const markers = [];

    challenges.forEach(challenge => {
        const marker = L.marker(challenge.coordinates, {
            icon: createCustomIcon(challenge.solved),
            challengeId: challenge.id
        }).addTo(map);

        // Buat konten popup
        const popupContent = `
            <div class="custom-popup">
                <h3>${challenge.name}</h3>
                <p><strong>📍 ${challenge.location}</strong></p>
                <p>Difficulty: <span class="difficulty ${challenge.difficulty}">${challenge.difficulty.toUpperCase()}</span></p>
                ${challenge.solved ? 
                    '<p style="color: #27ae60; font-weight: bold;">✓ Solved!</p>' : 
                    '<button class="popup-btn" onclick="window.openChallengeModal(' + challenge.id + ')">Open Challenge</button>'
                }
            </div>
        `;

        marker.bindPopup(popupContent, {
            maxWidth: 250,
            className: 'custom-marker-popup'
        });

        // Simpan referensi marker
        markers.push({
            id: challenge.id,
            marker: marker
        });
    });

    return markers;
}

// Update marker icon saat challenge solved
export function updateMarkerIcon(markers, challengeId) {
    const markerObj = markers.find(m => m.id === challengeId);
    if (markerObj) {
        markerObj.marker.setIcon(createCustomIcon(true));
        
        // Update popup content
        const challenge = challenges.find(c => c.id === challengeId);
        if (challenge) {
            const popupContent = `
                <div class="custom-popup">
                    <h3>${challenge.name}</h3>
                    <p><strong>📍 ${challenge.location}</strong></p>
                    <p>Difficulty: <span class="difficulty ${challenge.difficulty}">${challenge.difficulty.toUpperCase()}</span></p>
                    <p style="color: #27ae60; font-weight: bold;">✓ Solved!</p>
                </div>
            `;
            markerObj.marker.setPopupContent(popupContent);
        }
    }
}

// Export getChallengeById helper function
export function getChallengeById(id) {
    return challenges.find(c => c.id === id);
}

// Reset semua challenges
export function resetChallenges() {
    challenges.forEach(challenge => {
        challenge.solved = false;
    });
}
