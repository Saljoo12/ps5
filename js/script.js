/* --- File: js/script.js --- */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. DATABASE MINI (Lengkap 50 Game)
    // ==========================================
    const gamesData = [
        // --- KATEGORI: AKSI (15 Game) ---
        { 
    title: "Marvel's Spider-Man 2", category: "aksi", tag: "Eksklusif PS5", rating: "4.9",
    img: "img/spiderman 2.jpg", 
    desc: "Ayunkan jaring melintasi New York yang lebih luas bersama Peter Parker dan Miles Morales." 
},
        { 
            title: "God of War Ragnarök", category: "aksi", tag: "Mahakarya", rating: "5.0",
            img: "img/god of war ragnarok.jpg",
            desc: "Perjalanan epik Kratos dan Atreus menghadapi musim dingin Fimbulwinter." 
        },
        { 
            title: "Ghost of Tsushima", category: "aksi", tag: "Director's Cut", rating: "4.8",
            img: "img/ghost of tsushima.jpg",
            desc: "Bebaskan pulau Tsushima dari invasi Mongol sebagai seorang Samurai." 
        },
        { 
            title: "Horizon Forbidden West", category: "aksi", tag: "Dunia Terbuka", rating: "4.7",
            img: "img/hrz.jpg",
            desc: "Jelajahi bumi pasca-apokaliptik yang indah namun mematikan, dikuasai mesin raksasa." 
        },
        { 
            title: "The Last of Us Part I", category: "aksi", tag: "Remake", rating: "4.9",
            img: "img/tl1.jpg",
            desc: "Kisah emosional Joel dan Ellie yang dibangun ulang dengan grafis realistis." 
        },
        { 
            title: "The Last of Us Part II", category: "aksi", tag: "Remastered", rating: "4.8",
            img: "img/tl2.jpg",
            desc: "Kelanjutan kisah bertahan hidup yang brutal dengan mode Roguelike baru." 
        },
        { 
            title: "Returnal", category: "aksi", tag: "Roguelike", rating: "4.6",
            img: "img/returnal.jpg",
            desc: "Terjebak dalam putaran waktu di planet asing. Mati dan bangkit kembali." 
        },
        { 
            title: "Ratchet & Clank: Rift Apart", category: "aksi", tag: "Showcase SSD", rating: "4.8",
            img: "img/Ratchet & Clank Rift Apart.jpg",
            desc: "Melompat antar dimensi dalam sekejap mata tanpa loading screen." 
        },
        { 
            title: "Demon's Souls", category: "aksi", tag: "Menantang", rating: "4.7",
            img: "img/ds.jpg",
            desc: "Game pelopor genre Souls-like yang di-remake dari nol untuk PS5." 
        },
        { 
            title: "Stellar Blade", category: "aksi", tag: "Aksi Cepat", rating: "4.5",
            img: "img/st.jpg",
            desc: "Selamatkan umat manusia dari kepunahan dalam pertarungan yang stylish." 
        },
        { 
            title: "Rise of the Ronin", category: "aksi", tag: "Sejarah", rating: "4.4",
            img: "img/Rise of the Ronin.jpg",
            desc: "Tentukan nasib Jepang di akhir era Edo sebagai seorang samurai tak bertuan." 
        },
        { 
            title: "Uncharted: Legacy of Thieves", category: "aksi", tag: "Petualangan", rating: "4.6",
            img: "img/Uncharted  Legacy of Thieves.jpg",
            desc: "Perburuan harta karun sinematik bersama Nathan Drake dan Chloe Frazer." 
        },
        { 
            title: "Kena: Bridge of Spirits", category: "aksi", tag: "Indie Epik", rating: "4.5",
            img: "img/Kena  Bridge of Spirits.jpg",
            desc: "Grafis seindah film animasi Pixar dengan pertarungan yang menantang." 
        },
        { 
            title: "Sifu", category: "aksi", tag: "Bela Diri", rating: "4.7",
            img: "img/Sifu.jpg",
            desc: "Kuasai Kung Fu dan balas dendam. Anda menua setiap kali mati." 
        },
        { 
            title: "Death Stranding 2", category: "aksi", tag: "Mendatang", rating: "4.8",
            img: "img/Death Stranding 2.jpg",
            desc: "Perjalanan surealis Hideo Kojima berlanjut dengan visual melampaui batas." 
        },

        // --- KATEGORI: RPG (15 Game) ---
        { 
            title: "Final Fantasy VII Rebirth", category: "rpg", tag: "Eksklusif PS5", rating: "4.9",
            img: "img/Final Fantasy VII Rebirth.jpg",
            desc: "Kelanjutan petualangan Cloud Strife di luar kota Midgar yang sangat luas." 
        },
        { 
            title: "Elden Ring", category: "rpg", tag: "GOTY", rating: "5.0",
            img: "img/Elden Ring.jpg",
            desc: "Jelajahi The Lands Between dengan tingkat kesulitan yang brutal." 
        },
        { 
            title: "Cyberpunk 2077", category: "rpg", tag: "Sci-Fi", rating: "4.5",
            img: "img/Cyberpunk 2077.jpg",
            desc: "Jadilah legenda di Night City dengan grafis Ray-Tracing yang memukau." 
        },
        { 
            title: "Final Fantasy XVI", category: "rpg", tag: "Fantasi Gelap", rating: "4.8",
            img: "img/Final Fantasy XVI.jpg",
            desc: "Pertarungan monster Eikon yang epik di dunia yang dilanda perang." 
        },
        { 
            title: "Baldur's Gate 3", category: "rpg", tag: "RPG Taktis", rating: "5.0",
            img: "img/Baldur's Gate 3.jpg",
            desc: "Kebebasan tanpa batas dalam dunia Dungeons & Dragons dengan narasi bercabang." 
        },
        { 
            title: "Persona 3 Reload", category: "rpg", tag: "JRPG", rating: "4.8",
            img: "img/Persona 3 Reload.jpg",
            desc: "Remake modern JRPG tentang masa remaja dan waktu tersembunyi di malam hari." 
        },
        { 
            title: "Persona 5 Royal", category: "rpg", tag: "JRPG", rating: "4.9",
            img: "img/Persona 5 Royal.jpg",
            desc: "Curi hati orang dewasa yang korup sebagai kelompok Phantom Thieves." 
        },
        { 
            title: "Yakuza: Like a Dragon", category: "rpg", tag: "Turn-Based", rating: "4.7",
            img: "img/Yakuza Like a Dragon.jpg",
            desc: "Kisah mafia Jepang yang penuh drama, aksi konyol, dan mini-game." 
        },
        { 
            title: "Dragon's Dogma 2", category: "rpg", tag: "Fantasi Epik", rating: "4.5",
            img: "img/Dragon's Dogma 2.jpg",
            desc: "Petualangan fantasi murni di mana Anda ditemani oleh Pawn AI." 
        },
        { 
            title: "The Witcher 3: Next-Gen", category: "rpg", tag: "Klasik Modern", rating: "4.9",
            img: "img/The Witcher 3  Next-Gen.jpg",
            desc: "Petualangan Geralt of Rivia kini berjalan mulus di resolusi 4K." 
        },
        { 
            title: "Genshin Impact", category: "rpg", tag: "Gratis", rating: "4.6",
            img: "img/Genshin Impact.jpg",
            desc: "Jelajahi dunia fantasi anime dengan loading super cepat di PS5." 
        },
        { 
            title: "Diablo IV", category: "rpg", tag: "Action RPG", rating: "4.4",
            img: "img/Diablo IV.jpg",
            desc: "Kembali ke Sanctuary dan hadapi Lilith dalam pertempuran isometrik berdarah." 
        },
        { 
            title: "Tales of Arise", category: "rpg", tag: "Anime Style", rating: "4.6",
            img: "img/Tales of Arise.jpg",
            desc: "Visual cat air yang indah dengan sistem pertarungan kombo yang cepat." 
        },
        { 
            title: "Sea of Stars", category: "rpg", tag: "Indie RPG", rating: "4.7",
            img: "img/Sea of Stars.jpg",
            desc: "Surat cinta untuk JRPG era 90-an dengan mekanik yang dimodernisasi." 
        },
        { 
            title: "Hogwarts Legacy", category: "rpg", tag: "Sihir", rating: "4.8",
            img: "img/Hogwarts Legacy.jpg",
            desc: "Jadilah murid penyihir dan ungkap misteri gelap dunia Harry Potter." 
        },

        // --- KATEGORI: OLAHRAGA & BALAPAN (10 Game) ---
        { 
            title: "Gran Turismo 7", category: "olahraga", tag: "Simulasi Balap", rating: "4.7",
            img: "img/Gran Turismo 7.jpg",
            desc: "Grafis fotorealistik dan dukungan penuh umpan balik pedal gas." 
        },
        { 
            title: "EA Sports FC 24", category: "olahraga", tag: "Sepak Bola", rating: "4.3",
            img: "img/EA Sports FC 24.jpg",
            desc: "Era baru game sepak bola dengan teknologi animasi HyperMotionV." 
        },
        { 
            title: "NBA 2K24", category: "olahraga", tag: "Basket", rating: "4.2",
            img: "img/NBA 2K24.jpg",
            desc: "Simulasi basket paling realistis yang membaca gerakan asli pemain NBA." 
        },
        { 
            title: "F1 23", category: "olahraga", tag: "Balap Formula", rating: "4.5",
            img: "img/f1 23.jpg",
            desc: "Rasakan tekanan menjadi pembalap F1 dengan mode cerita yang menegangkan." 
        },
        { 
            title: "WWE 2K24", category: "olahraga", tag: "Gulat", rating: "4.4",
            img: "img/WWE 2K24.jpg",
            desc: "Rayakan sejarah gulat hiburan dengan daftar pegulat legendaris terlengkap." 
        },
        { 
            title: "Madden NFL 24", category: "olahraga", tag: "American Football", rating: "4.1",
            img: "img/madden 24.jpg",
            desc: "Fisika tekel yang ditingkatkan dan AI yang lebih cerdas untuk simulasi NFL sejati." 
        },
        { 
            title: "Riders Republic", category: "olahraga", tag: "Olahraga Ekstrem", rating: "4.6",
            img: "img/Riders Republic.jpg",
            desc: "Balapan sepeda gunung, snowboard, dan wingsuit secara massal secara online." 
        },
        { 
            title: "Tony Hawk's Pro Skater", category: "olahraga", tag: "Skateboard", rating: "4.7",
            img: "img/Tony Hawk's Pro Skater.jpg",
            desc: "Remake seri legendaris dengan resolusi 4K dan soundtrack punk rock nostalgia." 
        },
        { 
            title: "Dirt 5", category: "olahraga", tag: "Balap Off-Road", rating: "4.4",
            img: "img/Dirt 5.jpg",
            desc: "Balapan lumpur dan es yang sangat seru dengan dukungan frame rate tinggi." 
        },
        { 
            title: "The Crew Motorfest", category: "olahraga", tag: "Festival Balap", rating: "4.5",
            img: "img/The Crew Motorfest.jpg",
            desc: "Eksplorasi keindahan kepulauan Hawaii dalam festival balap mobil eksotis." 
        },

        // --- KATEGORI: SHOOTER & HOROR (10 Game) ---
        { 
            title: "Helldivers 2", category: "shooter", tag: "Co-op Populer", rating: "4.8",
            img: "img/Helldivers 2.jpg",
            desc: "Sebarkan demokrasi yang dikelola ke seluruh galaksi bersama teman." 
        },
        { 
            title: "Resident Evil 4 Remake", category: "shooter", tag: "Survival Horror", rating: "4.9",
            img: "img/Resident Evil 4 Remake.jpg",
            desc: "Penyelamatan putri presiden di desa terpencil Eropa yang dipenuhi sekte gila." 
        },
        { 
            title: "Call of Duty: MW III", category: "shooter", tag: "FPS Modern", rating: "4.2",
            img: "img/Call of Duty MW III.jpg",
            desc: "Kembalinya Makarov dengan mode multiplayer klasik dan Zombies open-world." 
        },
        { 
            title: "Alan Wake 2", category: "shooter", tag: "Horor Psikologis", rating: "4.8",
            img: "img/Alan Wake 2.jpg",
            desc: "Selidiki kasus pembunuhan ritualistik dengan kualitas grafis paling mutakhir." 
        },
        { 
            title: "Dead Space", category: "shooter", tag: "Sci-Fi Horror", rating: "4.7",
            img: "img/Dead Space.jpg",
            desc: "Bertahan hidup dari teror mutan alien di lorong gelap kapal USG Ishimura." 
        },
        { 
            title: "DOOM Eternal", category: "shooter", tag: "FPS Brutal", rating: "4.8",
            img: "img/DOOM Eternal.jpg",
            desc: "Hancurkan pasukan neraka dengan kecepatan kilat, senjata berat, dan musik metal." 
        },
        { 
            title: "Apex Legends", category: "shooter", tag: "Battle Royale", rating: "4.6",
            img: "img/Apex Legends.jpg",
            desc: "Pertarungan regu serba cepat dengan berbagai hero yang memiliki skill unik." 
        },
        { 
            title: "Overwatch 2", category: "shooter", tag: "Hero Shooter", rating: "4.3",
            img: "img/Overwatch 2.jpg",
            desc: "Pertandingan 5v5 yang sangat taktis dengan desain karakter yang ikonik." 
        },
        { 
            title: "Destiny 2", category: "shooter", tag: "Looter Shooter", rating: "4.5",
            img: "img/Destiny 2.jpg",
            desc: "Jelajahi tata surya dan kumpulkan senjata eksotis bersama penjaga lainnya." 
        },
        { 
            title: "Rainbow Six Siege", category: "shooter", tag: "Taktis CQB", rating: "4.6",
            img: "img/Rainbow Six Siege.jpg",
            desc: "Baku tembak jarak dekat yang mendetail di mana setiap dinding bisa dihancurkan." 
        }
    ];

    // ==========================================
    // 2. SISTEM RENDER & FILTER 
    // ==========================================
    const gameContainer = document.getElementById('game-database');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderGames(filter) {
        gameContainer.innerHTML = '';

        let filteredGames = gamesData;
        if (filter !== 'all') {
            filteredGames = gamesData.filter(game => game.category === filter);
        }

        filteredGames.forEach((game, index) => {
            const delay = index * 0.05; 
            
            const cardHTML = `
                <div class="card" style="animation: fadeIn 0.6s ease ${delay}s backwards;">
                    <img src="${game.img}" alt="${game.title}" class="card-img">
                    <div class="card-content">
                        <div class="card-header-info">
                            <span class="tag">${game.tag}</span>
                            <span class="rating">★ ${game.rating}/5</span>
                        </div>
                        <h3>${game.title}</h3>
                        <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5;">${game.desc}</p>
                    </div>
                </div>
            `;
            gameContainer.innerHTML += cardHTML;
        });
    }

    if (gameContainer) {
        renderGames('all');
    }

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filterValue = btn.getAttribute('data-filter');
                renderGames(filterValue);
            });
        });
    }

    // ==========================================
    // 3. FITUR TABS TEKNOLOGI
    // ==========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                btn.classList.add('active');
                const targetId = btn.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });
    }
});