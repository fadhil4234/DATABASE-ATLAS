// ==========================================
// DATABASE ATLAS - JAVASCRIPT
// ==========================================

// DATA MATERI
const materi = [
    {
        id: 1,
        judul: "Pengenalan Database",
        kategori: "fundamental",
        icon: "📚",
        deskripsi: "Memahami pengertian, fungsi, dan manfaat database.",
        isi: `
            <h3>Pengertian Database</h3>
            <p>Database adalah kumpulan data yang disimpan secara terstruktur sehingga mudah diakses, dikelola, dan diperbarui.</p>
            <h3>Fungsi Database</h3>
            <ul>
                <li>Menyimpan data secara terorganisir.</li>
                <li>Mempermudah pencarian informasi.</li>
                <li>Mengurangi duplikasi data.</li>
                <li>Mendukung pengolahan informasi.</li>
            </ul>
            <h3>Contoh</h3>
            <p>Data siswa, data pelanggan, data transaksi, dan data inventaris.</p>
        `
    },
    {
        id: 2,
        judul: "Database Management System",
        kategori: "fundamental",
        icon: "⚙️",
        deskripsi: "Mengenal perangkat lunak untuk mengelola database.",
        isi: `
            <h3>Pengertian DBMS</h3>
            <p>DBMS adalah perangkat lunak yang digunakan untuk membuat, mengelola, dan mengakses database.</p>
            <h3>Contoh DBMS</h3>
            <ul>
                <li>MySQL</li>
                <li>PostgreSQL</li>
                <li>Oracle Database</li>
                <li>Microsoft SQL Server</li>
            </ul>
        `
    },
    {
        id: 3,
        judul: "Database Models",
        kategori: "fundamental",
        icon: "🧩",
        deskripsi: "Mempelajari berbagai model penyimpanan data.",
        isi: `
            <h3>Model Database</h3>
            <p>Model database menjelaskan bagaimana data disusun dan saling berhubungan.</p>
            <ul>
                <li>Hierarchical: data disusun seperti pohon.</li>
                <li>Network: data dapat memiliki banyak hubungan.</li>
                <li>Relational: data disimpan dalam tabel.</li>
                <li>NoSQL: mendukung berbagai bentuk penyimpanan data.</li>
            </ul>
        `
    },
    {
        id: 4,
        judul: "Relational Database",
        kategori: "fundamental",
        icon: "🔗",
        deskripsi: "Memahami hubungan data melalui tabel.",
        isi: `
            <h3>Relational Database</h3>
            <p>Relational database menyimpan data dalam tabel yang dapat saling terhubung melalui kolom tertentu.</p>
            <h3>Komponen</h3>
            <ul>
                <li>Table: tempat menyimpan data.</li>
                <li>Row: satu baris data.</li>
                <li>Column: atribut atau kolom data.</li>
                <li>Key: pengenal dan penghubung data.</li>
            </ul>
        `
    },
    {
        id: 5,
        judul: "Database Tables",
        kategori: "design",
        icon: "📋",
        deskripsi: "Mengenal tabel, baris, dan kolom.",
        isi: `
            <h3>Struktur Tabel</h3>
            <p>Tabel merupakan tempat penyimpanan data yang terdiri dari baris dan kolom.</p>
            <ul>
                <li>Kolom menentukan jenis informasi.</li>
                <li>Baris berisi satu kumpulan data.</li>
                <li>Setiap kolom memiliki tipe data.</li>
            </ul>
            <p>Contoh tabel siswa memiliki kolom id, nama, kelas, dan jurusan.</p>
        `
    },
    {
        id: 6,
        judul: "Primary Key & Foreign Key",
        kategori: "design",
        icon: "🔑",
        deskripsi: "Memahami kunci utama dan kunci penghubung.",
        isi: `
            <h3>Primary Key</h3>
            <p>Primary Key adalah kolom yang menjadi identitas unik setiap baris dalam tabel.</p>
            <h3>Foreign Key</h3>
            <p>Foreign Key adalah kolom yang merujuk pada Primary Key di tabel lain.</p>
            <h3>Contoh</h3>
            <p>Tabel siswa memiliki id_siswa sebagai Primary Key. Tabel nilai dapat menggunakan id_siswa sebagai Foreign Key.</p>
        `
    },
    {
        id: 7,
        judul: "Database Normalization",
        kategori: "design",
        icon: "🧱",
        deskripsi: "Mengatur struktur data agar lebih efisien.",
        isi: `
            <h3>Pengertian Normalisasi</h3>
            <p>Normalisasi adalah proses mengatur struktur tabel untuk mengurangi pengulangan data dan menjaga konsistensi.</p>
            <h3>Bentuk Normal</h3>
            <ul>
                <li>1NF: setiap kolom berisi nilai yang tidak dapat dibagi lagi.</li>
                <li>2NF: memenuhi 1NF dan tidak memiliki ketergantungan parsial.</li>
                <li>3NF: memenuhi 2NF dan menghindari ketergantungan transitif.</li>
            </ul>
        `
    },
    {
        id: 8,
        judul: "Introduction to SQL",
        kategori: "sql",
        icon: "💻",
        deskripsi: "Mengenal bahasa untuk mengelola database relasional.",
        isi: `
            <h3>Pengertian SQL</h3>
            <p>SQL (Structured Query Language) adalah bahasa yang digunakan untuk mengelola dan mengambil data dari database relasional.</p>
            <h3>Kegunaan SQL</h3>
            <ul>
                <li>Membuat tabel.</li>
                <li>Menambahkan data.</li>
                <li>Mengubah data.</li>
                <li>Menghapus data.</li>
                <li>Mengambil data.</li>
            </ul>
        `
    },
    {
        id: 9,
        judul: "SQL Basic Commands",
        kategori: "sql",
        icon: "⌨️",
        deskripsi: "Mempelajari perintah SQL dasar.",
        isi: `
            <h3>Perintah SQL</h3>
            <ul>
                <li>SELECT: mengambil data.</li>
                <li>INSERT: menambahkan data.</li>
                <li>UPDATE: mengubah data.</li>
                <li>DELETE: menghapus data.</li>
                <li>CREATE: membuat objek database.</li>
            </ul>
            <h3>Contoh</h3>
            <pre>SELECT * FROM siswa;</pre>
            <p>Perintah tersebut mengambil seluruh kolom dari tabel siswa.</p>
        `
    },
    {
        id: 10,
        judul: "SQL Relationships & JOIN",
        kategori: "sql",
        icon: "🔀",
        deskripsi: "Menggabungkan data dari beberapa tabel.",
        isi: `
            <h3>Pengertian JOIN</h3>
            <p>JOIN digunakan untuk menggabungkan data dari dua tabel atau lebih berdasarkan kolom yang saling berhubungan.</p>
            <h3>Jenis JOIN</h3>
            <ul>
                <li>INNER JOIN</li>
                <li>LEFT JOIN</li>
                <li>RIGHT JOIN</li>
                <li>FULL OUTER JOIN</li>
            </ul>
        `
    },
    {
        id: 11,
        judul: "Database Security & Backup",
        kategori: "fundamental",
        icon: "🛡️",
        deskripsi: "Memahami keamanan dan pencadangan database.",
        isi: `
            <h3>Database Security</h3>
            <p>Keamanan database bertujuan melindungi data dari akses yang tidak berwenang.</p>
            <h3>Backup</h3>
            <p>Backup adalah proses membuat salinan data untuk membantu pemulihan jika data utama mengalami masalah.</p>
            <h3>Contoh Perlindungan</h3>
            <ul>
                <li>Menggunakan kata sandi yang kuat.</li>
                <li>Membatasi hak akses pengguna.</li>
                <li>Melakukan backup secara berkala.</li>
            </ul>
        `
    }
];

// DATA DICTIONARY
const dictionary = [
    ["Database", "Kumpulan data yang disimpan secara terstruktur."],
    ["DBMS", "Perangkat lunak untuk mengelola database."],
    ["Table", "Struktur penyimpanan data berbentuk baris dan kolom."],
    ["Record", "Satu baris data dalam sebuah tabel."],
    ["Field", "Kolom atau atribut dalam sebuah tabel."],
    ["Primary Key", "Kolom yang mengidentifikasi setiap baris secara unik."],
    ["Foreign Key", "Kolom yang menghubungkan satu tabel dengan tabel lain."],
    ["SQL", "Bahasa untuk mengelola database relasional."],
    ["Query", "Perintah untuk meminta atau mengolah data."],
    ["Normalization", "Proses mengatur struktur tabel agar lebih efisien."],
    ["Relationship", "Hubungan antara tabel dalam database."],
    ["Backup", "Salinan data untuk keperluan pemulihan."]
];

// LOCAL STORAGE
const STORAGE_KEY = "databaseAtlasProgress";

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return {
            completed: Array.isArray(saved?.completed) ? saved.completed : [],
            bestScore: Number(saved?.bestScore) || 0
        };
    } catch {
        return { completed: [], bestScore: 0 };
    }
}

let progress = loadProgress();
let activeCategory = "all";
let activeMateriId = null;

// DASHBOARD
function updateDashboard() {
    document.getElementById("totalMateri").textContent = materi.length;
    document.getElementById("materiSelesai").textContent = progress.completed.length;
    document.getElementById("totalIstilah").textContent = dictionary.length;
    document.getElementById("nilaiKuis").textContent = progress.bestScore;

    const percent = (progress.completed.length / materi.length) * 100;
    document.getElementById("progressText").textContent =
        `${progress.completed.length} dari ${materi.length} materi selesai`;

    document.getElementById("progressBar").style.width = `${percent}%`;
}

// RENDER MATERIAL
function renderMateri() {
    const container = document.getElementById("materiContainer");
    const search = document.getElementById("searchInput").value.toLowerCase();

    const filtered = materi.filter(item => {
        const categoryMatch =
            activeCategory === "all" || item.kategori === activeCategory;

        const searchMatch =
            item.judul.toLowerCase().includes(search) ||
            item.deskripsi.toLowerCase().includes(search);

        return categoryMatch && searchMatch;
    });

    container.innerHTML = "";

    document.getElementById("emptyMaterials").hidden = filtered.length !== 0;

    filtered.forEach(item => {
        const completed = progress.completed.includes(item.id);
        const card = document.createElement("article");
        card.className = "case-card";

        card.innerHTML = `
            <div class="case-card-top">
                <div class="case-icon">${item.icon}</div>
                <span class="case-number">MODULE ${String(item.id).padStart(2, "0")}</span>
            </div>
            <div class="case-card-content">
                <h3>${item.judul}</h3>
                <p>${item.deskripsi}</p>
                <span class="case-category">${item.kategori}</span>
            </div>
            <div class="case-card-footer">
                <span class="completion-label">
                    ${completed ? "✓ Selesai" : "Belum selesai"}
                </span>
                <button class="case-open" data-id="${item.id}">
                    Explore →
                </button>
            </div>
        `;

        container.appendChild(card);
    });
}

// FILTER MATERIAL
document.getElementById("searchInput").addEventListener("input", renderMateri);

document.getElementById("categoryList").addEventListener("click", event => {
    const button = event.target.closest(".category-btn");
    if (!button) return;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderMateri();
});

// OPEN MATERIAL MODAL
function openMateri(id) {
    const item = materi.find(data => data.id === id);
    if (!item) return;

    activeMateriId = id;

    document.getElementById("modalCategory").textContent = item.kategori;
    document.getElementById("modalTitle").textContent = item.judul;
    document.getElementById("modalBody").innerHTML = item.isi;

    const completeButton = document.getElementById("completeMateri");
    const isCompleted = progress.completed.includes(id);

    completeButton.textContent = isCompleted
        ? "Sudah Selesai ✓"
        : "Tandai Selesai";

    completeButton.disabled = isCompleted;

    document.getElementById("materiModal").classList.add("active");
}

document.getElementById("materiContainer").addEventListener("click", event => {
    const button = event.target.closest(".case-open");
    if (!button) return;

    openMateri(Number(button.dataset.id));
});

function closeMateri() {
    document.getElementById("materiModal").classList.remove("active");
}

document.getElementById("closeModal").addEventListener("click", closeMateri);

document.getElementById("materiModal").addEventListener("click", event => {
    if (event.target.id === "materiModal") closeMateri();
});

document.getElementById("completeMateri").addEventListener("click", () => {
    if (activeMateriId === null) return;

    if (!progress.completed.includes(activeMateriId)) {
        progress.completed.push(activeMateriId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }

    updateDashboard();
    renderMateri();
    closeMateri();
});

// TABLE ARCHITECT
let columns = [
    { name: "id", type: "INT", primary: true }
];

const tableBody = document.getElementById("tableBody");
const sqlOutput = document.getElementById("sqlOutput");

function renderTable() {
    tableBody.innerHTML = "";

    columns.forEach((column, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${column.name}${column.primary ? " (PK)" : ""}</td>
            <td>${column.type}</td>
            <td>
                ${column.primary ? "-" :
                    `<button class="remove-column" data-index="${index}">Hapus</button>`}
            </td>
        `;
        tableBody.appendChild(row);
    });

    generateSQL();
}

function generateSQL() {
    const tableName = document.getElementById("tableName").value.trim() || "nama_tabel";

    const definitions = columns.map(column => {
        return `  ${column.name} ${column.type}${column.primary ? " PRIMARY KEY" : ""}`;
    });

    sqlOutput.textContent =
        `CREATE TABLE ${tableName} (\n${definitions.join(",\n")}\n);`;
}

document.getElementById("addColumn").addEventListener("click", () => {
    const nameInput = document.getElementById("columnName");
    const name = nameInput.value.trim();
    const type = document.getElementById("columnType").value;
    const message = document.getElementById("tableMessage");

    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name)) {
        message.textContent = "Nama kolom tidak valid.";
        return;
    }

    if (columns.some(column => column.name.toLowerCase() === name.toLowerCase())) {
        message.textContent = "Nama kolom sudah digunakan.";
        return;
    }

    columns.push({ name, type, primary: false });
    nameInput.value = "";
    message.textContent = "Kolom berhasil ditambahkan.";
    renderTable();
});

tableBody.addEventListener("click", event => {
    const button = event.target.closest(".remove-column");
    if (!button) return;

    columns.splice(Number(button.dataset.index), 1);
    renderTable();
});

document.getElementById("tableName").addEventListener("input", generateSQL);

document.getElementById("resetTable").addEventListener("click", () => {
    columns = [{ name: "id", type: "INT", primary: true }];
    document.getElementById("tableName").value = "siswa";
    document.getElementById("columnName").value = "";
    document.getElementById("tableMessage").textContent = "Rancangan berhasil direset.";
    renderTable();
});

document.getElementById("copySQL").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(sqlOutput.textContent);
        document.getElementById("tableMessage").textContent = "SQL berhasil disalin.";
    } catch {
        document.getElementById("tableMessage").textContent =
            "Tidak dapat menyalin otomatis. Silakan salin SQL secara manual.";
    }
});

// DATA DICTIONARY
function renderDictionary() {
    const container = document.getElementById("dictionaryContainer");
    const search = document.getElementById("dictionarySearch").value.toLowerCase();

    const filtered = dictionary.filter(item =>
        item[0].toLowerCase().includes(search) ||
        item[1].toLowerCase().includes(search)
    );

    container.innerHTML = "";
    document.getElementById("emptyDictionary").hidden = filtered.length !== 0;

    filtered.forEach(item => {
        const card = document.createElement("article");
        card.className = "dictionary-card";

        const title = document.createElement("h3");
        title.textContent = item[0];

        const description = document.createElement("p");
        description.textContent = item[1];

        card.append(title, description);
        container.appendChild(card);
    });
}

document.getElementById("dictionarySearch")
    .addEventListener("input", renderDictionary);

// QUIZ
const questions = [
    {
        question: "Apa kepanjangan dari DBMS?",
        answers: [
            "Database Management System",
            "Data Backup Management System",
            "Digital Base Management Software",
            "Database Main Structure"
        ],
        correct: 0
    },
    {
        question: "Apa fungsi Primary Key?",
        answers: [
            "Menghapus tabel",
            "Mengidentifikasi setiap baris secara unik",
            "Menggabungkan semua database",
            "Menyimpan gambar"
        ],
        correct: 1
    },
    {
        question: "Perintah SQL untuk mengambil data adalah...",
        answers: ["INSERT", "DELETE", "SELECT", "UPDATE"],
        correct: 2
    },
    {
        question: "Apa yang dimaksud dengan Foreign Key?",
        answers: [
            "Kolom penghubung antar tabel",
            "Nama database",
            "Perintah untuk menghapus data",
            "Tipe data angka"
        ],
        correct: 0
    },
    {
        question: "Apa tujuan normalisasi database?",
        answers: [
            "Memperbesar ukuran tabel",
            "Mengurangi pengulangan data",
            "Menghapus semua relasi",
            "Mengganti bahasa pemrograman"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const quizCard = document.getElementById("quizCard");

function renderQuestion() {
    const question = questions[currentQuestion];

    quizCard.innerHTML = `
        <div class="quiz-top">
            <span id="quizNumber">Pertanyaan ${currentQuestion + 1}/${questions.length}</span>
            <span id="quizScore">Skor: ${score}</span>
        </div>
        <div class="quiz-progress">
            <div class="quiz-progress-bar" style="width:${(currentQuestion / questions.length) * 100}%"></div>
        </div>
        <h3>${question.question}</h3>
        <div class="answer-list">
            ${question.answers.map((answer, index) =>
                `<button class="answer-btn" data-answer="${index}">${answer}</button>`
            ).join("")}
        </div>
        <p class="quiz-feedback" aria-live="polite"></p>
        <button class="btn btn-primary" id="nextQuestion" disabled>
            ${currentQuestion === questions.length - 1 ? "Lihat Hasil" : "Pertanyaan Berikutnya"}
        </button>
    `;

    answered = false;
}

function chooseAnswer(index) {
    if (answered) return;

    answered = true;
    const question = questions[currentQuestion];
    const buttons = quizCard.querySelectorAll(".answer-btn");
    const feedback = quizCard.querySelector(".quiz-feedback");

    buttons.forEach(button => {
        button.disabled = true;
        const answerIndex = Number(button.dataset.answer);

        if (answerIndex === question.correct) {
            button.classList.add("correct");
        }

        if (answerIndex === index && answerIndex !== question.correct) {
            button.classList.add("wrong");
        }
    });

    if (index === question.correct) {
        score += 20;
        feedback.textContent = "Benar! Jawaban kamu tepat.";
    } else {
        feedback.textContent = "Belum tepat. Perhatikan jawaban yang benar.";
    }

    quizCard.querySelector("#quizScore").textContent = `Skor: ${score}`;
    quizCard.querySelector("#nextQuestion").disabled = false;
}

function showQuizResult() {
    if (score > progress.bestScore) {
        progress.bestScore = score;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }

    updateDashboard();

    quizCard.innerHTML = `
        <div class="quiz-result">
            <h2>Quiz Completed!</h2>
            <p>Kamu telah menyelesaikan semua pertanyaan.</p>
            <h2>${score}/100</h2>
            <p>Skor terbaik: ${progress.bestScore}</p>
            <button class="btn btn-primary" id="restartQuiz">Ulangi Quiz</button>
        </div>
    `;
}

quizCard.addEventListener("click", event => {
    const answerButton = event.target.closest(".answer-btn");

    if (answerButton) {
        chooseAnswer(Number(answerButton.dataset.answer));
        return;
    }

    if (event.target.closest("#nextQuestion")) {
        if (!answered) return;

        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            renderQuestion();
        } else {
            showQuizResult();
        }
    }

    if (event.target.closest("#restartQuiz")) {
        currentQuestion = 0;
        score = 0;
        renderQuestion();
    }
});

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

navMenu.addEventListener("click", event => {
    if (event.target.closest("a")) {
        navMenu.classList.remove("active");
    }
});

// INITIALIZE
function initializeApp() {
    updateDashboard();
    renderMateri();
    renderTable();
    renderDictionary();
    renderQuestion();
}

initializeApp();