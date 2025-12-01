const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const typingIndicator = document.getElementById('typingIndicator');

// Database pengetahuan chatbot yang diperluas
const knowledge = {
    'html': {
        definition: 'HTML (HyperText Markup Language) adalah bahasa markup standar untuk membuat halaman web. HTML mendeskripsikan struktur halaman web menggunakan markup.',
        code: '&lt;!DOCTYPE html&gt;\n&lt;html&gt;\n  &lt;head&gt;\n    &lt;title&gt;Judul Halaman&lt;/title&gt;\n  &lt;/head&gt;\n  &lt;body&gt;\n    &lt;h1&gt;Ini heading&lt;/h1&gt;\n    &lt;p&gt;Ini paragraf&lt;/p&gt;\n  &lt;/body&gt;\n&lt;/html&gt;'
    },
    'css': {
        definition: 'CSS (Cascading Style Sheets) adalah bahasa stylesheet untuk mendesain tampilan halaman web. CSS mengatur warna, font, layout, dan aspek visual lainnya.',
        code: '/* Selector CSS */\nh1 {\n  color: blue;\n  font-size: 24px;\n}\n\n.class-name {\n  background: white;\n  padding: 10px;\n}'
    },
    'javascript': {
        definition: 'JavaScript adalah bahasa pemrograman yang membuat halaman web menjadi interaktif. JavaScript dapat memanipulasi HTML, CSS, dan merespon aksi user.',
        code: '// Contoh JavaScript\nconst btn = document.querySelector("button");\nbtn.addEventListener("click", () => {\n  alert("Diklik!");\n});'
    },
    'tag': {
        heading: '&lt;h1&gt; sampai &lt;h6&gt; - Heading/Judul',
        paragraph: '&lt;p&gt; - Paragraf',
        link: '&lt;a href="url"&gt; - Link/Tautan',
        image: '&lt;img src="gambar.jpg"&gt; - Gambar',
        div: '&lt;div&gt; - Container/Pembungkus',
        span: '&lt;span&gt; - Inline container',
        ul: '&lt;ul&gt; dan &lt;li&gt; - List tidak berurut',
        ol: '&lt;ol&gt; dan &lt;li&gt; - List berurut',
        table: '&lt;table&gt;, &lt;tr&gt;, &lt;td&gt; - Tabel',
        form: '&lt;form&gt;, &lt;input&gt;, &lt;button&gt; - Form',
        strong: '&lt;strong&gt; - Teks tebal (penting)',
        em: '&lt;em&gt; - Teks miring (emphasis)',
        br: '&lt;br&gt; - Line break',
        hr: '&lt;hr&gt; - Garis horizontal',
        iframe: '&lt;iframe&gt; - Embed halaman lain',
        video: '&lt;video&gt; - Video player',
        audio: '&lt;audio&gt; - Audio player',
        canvas: '&lt;canvas&gt; - Gambar dengan JS',
        nav: '&lt;nav&gt; - Navigation',
        header: '&lt;header&gt; - Header section',
        footer: '&lt;footer&gt; - Footer section',
        article: '&lt;article&gt; - Article content',
        section: '&lt;section&gt; - Section content',
        aside: '&lt;aside&gt; - Sidebar content'
    },
    'selector': {
        element: 'h1 { } - Selector elemen',
        class: '.nama-class { } - Selector class',
        id: '#nama-id { } - Selector ID',
        universal: '* { } - Selector universal',
        descendant: 'div p { } - Selector descendant',
        child: 'div > p { } - Selector child',
        pseudo: 'a:hover { } - Pseudo-class',
        adjacent: 'h1 + p { } - Adjacent sibling',
        attribute: '[type="text"] { } - Attribute selector',
        nthchild: 'li:nth-child(2) { } - Nth-child',
        before: 'p::before { } - Pseudo-element before',
        after: 'p::after { } - Pseudo-element after'
    },
    'tutorial': {
        paragraph: {
            title: 'Cara Membuat Paragraf',
            content: 'Gunakan tag &lt;p&gt; untuk membuat paragraf. Tag ini otomatis memberi jarak atas dan bawah.',
            code: '&lt;p&gt;Ini adalah paragraf pertama.&lt;/p&gt;\n&lt;p&gt;Ini adalah paragraf kedua.&lt;/p&gt;'
        },
        heading: {
            title: 'Cara Membuat Judul/Heading',
            content: 'Ada 6 level heading dari h1 (terbesar) sampai h6 (terkecil). h1 untuk judul utama, h2 untuk sub judul, dst.',
            code: '&lt;h1&gt;Judul Utama&lt;/h1&gt;\n&lt;h2&gt;Sub Judul&lt;/h2&gt;\n&lt;h3&gt;Sub Sub Judul&lt;/h3&gt;'
        },
        link: {
            title: 'Cara Membuat Link/Tautan',
            content: 'Gunakan tag &lt;a&gt; dengan atribut href untuk membuat link.',
            code: '&lt;a href="https://google.com"&gt;Klik di sini&lt;/a&gt;\n&lt;a href="halaman.html"&gt;Halaman Lain&lt;/a&gt;\n&lt;a href="#bagian"&gt;Ke Bagian&lt;/a&gt;'
        },
        image: {
            title: 'Cara Menambahkan Gambar',
            content: 'Gunakan tag &lt;img&gt; dengan atribut src (sumber gambar) dan alt (teks alternatif).',
            code: '&lt;img src="foto.jpg" alt="Deskripsi foto"&gt;\n&lt;img src="images/logo.png" width="200"&gt;'
        },
        list: {
            title: 'Cara Membuat List/Daftar',
            content: 'Gunakan &lt;ul&gt; untuk list tidak berurut (bullet) atau &lt;ol&gt; untuk list berurut (angka). Item list gunakan &lt;li&gt;.',
            code: '&lt;ul&gt;\n  &lt;li&gt;Item 1&lt;/li&gt;\n  &lt;li&gt;Item 2&lt;/li&gt;\n&lt;/ul&gt;\n\n&lt;ol&gt;\n  &lt;li&gt;Pertama&lt;/li&gt;\n  &lt;li&gt;Kedua&lt;/li&gt;\n&lt;/ol&gt;'
        },
        table: {
            title: 'Cara Membuat Tabel',
            content: 'Gunakan &lt;table&gt; untuk tabel, &lt;tr&gt; untuk baris, &lt;th&gt; untuk header, dan &lt;td&gt; untuk data.',
            code: '&lt;table&gt;\n  &lt;tr&gt;\n    &lt;th&gt;Nama&lt;/th&gt;\n    &lt;th&gt;Umur&lt;/th&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Budi&lt;/td&gt;\n    &lt;td&gt;25&lt;/td&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;'
        },
        form: {
            title: 'Cara Membuat Form',
            content: 'Gunakan &lt;form&gt; sebagai pembungkus, &lt;input&gt; untuk input field, &lt;button&gt; untuk tombol.',
            code: '&lt;form&gt;\n  &lt;input type="text" placeholder="Nama"&gt;\n  &lt;input type="email" placeholder="Email"&gt;\n  &lt;button type="submit"&gt;Kirim&lt;/button&gt;\n&lt;/form&gt;'
        },
        styling: {
            title: 'Cara Memberi Style CSS',
            content: 'Ada 3 cara: Inline (di tag), Internal (di &lt;style&gt;), External (file .css terpisah).',
            code: '&lt;!-- Inline --&gt;\n&lt;p style="color: red;"&gt;Teks merah&lt;/p&gt;\n\n&lt;!-- Internal --&gt;\n&lt;style&gt;\n  p { color: blue; }\n&lt;/style&gt;\n\n&lt;!-- External --&gt;\n&lt;link rel="stylesheet" href="style.css"&gt;'
        },
        layout: {
            title: 'Cara Membuat Layout',
            content: 'Gunakan &lt;div&gt; untuk membagi bagian, tambahkan class/id, lalu style dengan CSS.',
            code: '&lt;div class="header"&gt;Header&lt;/div&gt;\n&lt;div class="content"&gt;Konten&lt;/div&gt;\n&lt;div class="footer"&gt;Footer&lt;/div&gt;\n\nCSS:\n.header { background: blue; }\n.content { padding: 20px; }\n.footer { background: gray; }'
        },
        color: {
            title: 'Cara Mengatur Warna',
            content: 'Gunakan property color untuk warna teks, background-color untuk warna latar. Bisa pakai nama, hex, rgb, atau rgba.',
            code: 'p { color: red; }\n\nh1 {\n  color: #3498db;\n  background-color: #f0f0f0;\n}\n\ndiv {\n  background-color: rgb(52, 152, 219);\n  background-color: rgba(52, 152, 219, 0.5);\n}'
        },
        font: {
            title: 'Cara Mengatur Font/Huruf',
            content: 'Gunakan font-family untuk jenis font, font-size untuk ukuran, font-weight untuk ketebalan.',
            code: 'p {\n  font-family: Arial, sans-serif;\n  font-size: 16px;\n  font-weight: bold;\n}\n\nh1 {\n  font-size: 32px;\n  font-style: italic;\n}'
        },
        spacing: {
            title: 'Cara Mengatur Jarak (Margin & Padding)',
            content: 'Margin untuk jarak luar elemen, padding untuk jarak dalam elemen.',
            code: 'div {\n  margin: 20px;\n  padding: 15px;\n}\n\np {\n  margin-top: 10px;\n  margin-bottom: 10px;\n  padding-left: 20px;\n}'
        },
        flexbox: {
            title: 'Cara Menggunakan Flexbox',
            content: 'Flexbox untuk layout yang fleksibel. Gunakan display: flex pada container.',
            code: '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 10px;\n}\n\n.item {\n  flex: 1;\n}'
        },
        grid: {
            title: 'Cara Menggunakan CSS Grid',
            content: 'CSS Grid untuk layout berbasis grid. Sangat powerful untuk layout kompleks.',
            code: '.container {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 20px;\n}\n\n.item {\n  grid-column: span 2;\n}'
        },
        responsive: {
            title: 'Cara Membuat Desain Responsive',
            content: 'Gunakan media query untuk menyesuaikan tampilan di berbagai ukuran layar.',
            code: '/* Desktop */\n.container {\n  width: 1200px;\n}\n\n/* Tablet */\n@media (max-width: 768px) {\n  .container {\n    width: 100%;\n  }\n}\n\n/* Mobile */\n@media (max-width: 480px) {\n  .container {\n    padding: 10px;\n  }\n}'
        },
        animation: {
            title: 'Cara Membuat Animasi CSS',
            content: 'Gunakan @keyframes untuk mendefinisikan animasi, lalu apply dengan animation property.',
            code: '@keyframes slideIn {\n  from {\n    transform: translateX(-100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n\n.box {\n  animation: slideIn 1s ease-in-out;\n}'
        },
        transition: {
            title: 'Cara Membuat Transisi',
            content: 'Transition membuat perubahan CSS menjadi smooth.',
            code: '.button {\n  background: blue;\n  transition: all 0.3s ease;\n}\n\n.button:hover {\n  background: darkblue;\n  transform: scale(1.1);\n}'
        },
        shadow: {
            title: 'Cara Menambahkan Shadow',
            content: 'Gunakan box-shadow untuk shadow pada box dan text-shadow untuk shadow pada teks.',
            code: '.card {\n  box-shadow: 0 4px 8px rgba(0,0,0,0.1);\n}\n\nh1 {\n  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);\n}'
        },
        border: {
            title: 'Cara Mengatur Border',
            content: 'Border memberi garis tepi pada elemen. Bisa atur ketebalan, style, dan warna.',
            code: '.box {\n  border: 2px solid #333;\n  border-radius: 10px;\n}\n\n.box2 {\n  border-top: 3px dashed red;\n  border-bottom: 1px dotted blue;\n}'
        },
        position: {
            title: 'Cara Mengatur Posisi Elemen',
            content: 'Ada 5 jenis position: static, relative, absolute, fixed, sticky.',
            code: '.relative {\n  position: relative;\n  top: 10px;\n  left: 20px;\n}\n\n.absolute {\n  position: absolute;\n  top: 0;\n  right: 0;\n}\n\n.fixed {\n  position: fixed;\n  bottom: 20px;\n  right: 20px;\n}'
        },
        semantic: {
            title: 'Cara Menggunakan Semantic HTML',
            content: 'Semantic HTML menggunakan tag yang mendeskripsikan makna konten (header, nav, article, footer, dll).',
            code: '&lt;header&gt;\n  &lt;nav&gt;\n    &lt;a href="#"&gt;Home&lt;/a&gt;\n  &lt;/nav&gt;\n&lt;/header&gt;\n\n&lt;main&gt;\n  &lt;article&gt;\n    &lt;h1&gt;Judul&lt;/h1&gt;\n    &lt;p&gt;Konten...&lt;/p&gt;\n  &lt;/article&gt;\n&lt;/main&gt;\n\n&lt;footer&gt;\n  &lt;p&gt;&copy; 2024&lt;/p&gt;\n&lt;/footer&gt;'
        },
        button: {
            title: 'Cara Styling Button',
            content: 'Button yang menarik menggunakan CSS dengan hover effects.',
            code: '.btn {\n  padding: 12px 24px;\n  background: #3498db;\n  color: white;\n  border: none;\n  border-radius: 5px;\n  cursor: pointer;\n  transition: 0.3s;\n}\n\n.btn:hover {\n  background: #2980b9;\n  transform: translateY(-2px);\n}'
        },
        card: {
            title: 'Cara Membuat Card Component',
            content: 'Card adalah komponen UI populer untuk menampilkan informasi.',
            code: '&lt;div class="card"&gt;\n  &lt;img src="image.jpg"&gt;\n  &lt;h3&gt;Judul Card&lt;/h3&gt;\n  &lt;p&gt;Deskripsi card...&lt;/p&gt;\n&lt;/div&gt;\n\nCSS:\n.card {\n  border-radius: 8px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n  padding: 20px;\n  transition: 0.3s;\n}\n\n.card:hover {\n  box-shadow: 0 4px 16px rgba(0,0,0,0.2);\n}'
        },
        navbar: {
            title: 'Cara Membuat Navigation Bar',
            content: 'Navbar adalah menu navigasi di bagian atas website.',
            code: '&lt;nav class="navbar"&gt;\n  &lt;div class="logo"&gt;Logo&lt;/div&gt;\n  &lt;ul&gt;\n    &lt;li&gt;&lt;a href="#"&gt;Home&lt;/a&gt;&lt;/li&gt;\n    &lt;li&gt;&lt;a href="#"&gt;About&lt;/a&gt;&lt;/li&gt;\n  &lt;/ul&gt;\n&lt;/nav&gt;\n\nCSS:\n.navbar {\n  display: flex;\n  justify-content: space-between;\n  padding: 20px;\n  background: #333;\n  color: white;\n}\n\n.navbar ul {\n  display: flex;\n  gap: 20px;\n  list-style: none;\n}'
        },
        center: {
            title: 'Cara Menempatkan Elemen di Tengah',
            content: 'Ada beberapa cara untuk center elemen, menggunakan flexbox, grid, atau margin auto.',
            code: '/* Flexbox */\n.parent {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n/* Grid */\n.parent {\n  display: grid;\n  place-items: center;\n}\n\n/* Margin Auto */\n.child {\n  width: 200px;\n  margin: 0 auto;\n}'
        }
    }
};

function sendMessage() {
    const message = userInput.value.trim();
    if (message === '') return;

    addMessage(message, 'user');
    userInput.value = '';

    showTyping();
    setTimeout(() => {
        const response = generateResponse(message);
        hideTyping();
        addMessage(response, 'bot');
    }, 1000);
}

function sendSuggestion(text) {
    userInput.value = text;
    sendMessage();
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text;
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
    typingIndicator.classList.add('active');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTyping() {
    typingIndicator.classList.remove('active');
}

function generateResponse(message) {
    const msg = message.toLowerCase();
    
    // Pertanyaan dasar
    if (msg.includes('html') && (msg.includes('apa') || msg.includes('what'))) {
        return knowledge.html.definition + 
               '<div class="code-example">Contoh:<br>' + knowledge.html.code + '</div>';
    }
    
    if (msg.includes('css') && (msg.includes('apa') || msg.includes('what'))) {
        return knowledge.css.definition + 
               '<div class="code-example">Contoh:<br>' + knowledge.css.code + '</div>';
    }
    
    if (msg.includes('javascript') && (msg.includes('apa') || msg.includes('what'))) {
        return knowledge.javascript.definition + 
               '<div class="code-example">Contoh:<br>' + knowledge.javascript.code + '</div>';
    }
    
    // List tag dan selector
    if (msg.includes('tag')) {
        let response = '<strong>Tag HTML yang Tersedia:</strong><br><br>';
        for (let key in knowledge.tag) {
            response += `• ${knowledge.tag[key]}<br>`;
        }
        return response;
    }
    
    if (msg.includes('selector')) {
        let response = '<strong>Selector CSS:</strong><br><br>';
        for (let key in knowledge.selector) {
            response += `• ${knowledge.selector[key]}<br>`;
        }
        return response;
    }
    
    // Tutorial - cek semua tutorial
    for (let key in knowledge.tutorial) {
        const tutorial = knowledge.tutorial[key];
        
        // Cek berbagai variasi keyword
        if (
            msg.includes(key) ||
            msg.includes(tutorial.title.toLowerCase()) ||
            (msg.includes('cara') && msg.includes(key))
        ) {
            return `<strong>${tutorial.title}</strong><br><br>${tutorial.content}` +
                   '<div class="code-example">Contoh:<br>' + tutorial.code + '</div>';
        }
    }
    
    // Keyword khusus untuk tutorial
    if ((msg.includes('cara') || msg.includes('membuat') || msg.includes('buat')) && msg.includes('paragraf')) {
        const tut = knowledge.tutorial.paragraph;
        return `<strong>${tut.title}</strong><br><br>${tut.content}` +
               '<div class="code-example">Contoh:<br>' + tut.code + '</div>';
    }
    
    if ((msg.includes('cara') || msg.includes('membuat')) && (msg.includes('judul') || msg.includes('heading'))) {
        const tut = knowledge.tutorial.heading;
        return `<strong>${tut.title}</strong><br><br>${tut.content}` +
               '<div class="code-example">Contoh:<br>' + tut.code + '</div>';
    }
    
    if ((msg.includes('cara') || msg.includes('membuat')) && msg.includes('link')) {
        const tut = knowledge.tutorial.link;
        return `<strong>${tut.title}</strong><br><br>${tut.content}` +
               '<div class="code-example">Contoh:<br>' + tut.code + '</div>';
    }
    
    if ((msg.includes('cara') || msg.includes('tambah')) && msg.includes('gambar')) {
        const tut = knowledge.tutorial.image;
        return `<strong>${tut.title}</strong><br><br>${tut.content}` +
               '<div class="code-example">Contoh:<br>' + tut.code + '</div>';
    }
    
    if (msg.includes('center') || msg.includes('tengah')) {
        const tut = knowledge.tutorial.center;
        return `<strong>${tut.title}</strong><br><br>${tut.content}` +
               '<div class="code-example">Contoh:<br>' + tut.code + '</div>';
    }
    
    if (msg.includes('navbar') || msg.includes('navigation')) {
        const tut = knowledge.tutorial.navbar;
        return `<strong>${tut.title}</strong><br><br>${tut.content}` +
               '<div class="code-example">Contoh:<br>' + tut.code + '</div>';
    }
    
    if (msg.includes('card')) {
        const tut = knowledge.tutorial.card;
        return `<strong>${tut.title}</strong><br><br>${tut.content}` +
               '<div class="code-example">Contoh:<br>' + tut.code + '</div>';
    }
    
    // Pertanyaan spesifik tentang tag
    if (msg.includes('h1') || msg.includes('heading')) {
        return 'Tag <strong>&lt;h1&gt;</strong> digunakan untuk heading/judul utama. Ada 6 level heading dari h1 (terbesar) hingga h6 (terkecil).' +
               '<div class="code-example">&lt;h1&gt;Judul Utama&lt;/h1&gt;<br>&lt;h2&gt;Sub Judul&lt;/h2&gt;</div>';
    }
    
    if (msg.includes('div')) {
        return 'Tag <strong>&lt;div&gt;</strong> adalah container block-level untuk mengelompokkan elemen HTML lainnya. Sangat berguna untuk layout.' +
               '<div class="code-example">&lt;div class="container"&gt;<br>  &lt;h1&gt;Judul&lt;/h1&gt;<br>  &lt;p&gt;Konten&lt;/p&gt;<br>&lt;/div&gt;</div>';
    }
    
    if (msg.includes('class')) {
        return 'Class adalah atribut untuk memberikan nama pada elemen HTML. Bisa digunakan berkali-kali pada banyak elemen. Dalam CSS, gunakan titik (.) untuk selector class.' +
               '<div class="code-example">HTML: &lt;div class="box"&gt;&lt;/div&gt;<br>CSS: .box { color: red; }</div>';
    }
    
    if (msg.includes('id')) {
        return 'ID adalah atribut unik untuk satu elemen HTML. Dalam CSS, gunakan tanda pagar (#) untuk selector ID.' +
               '<div class="code-example">HTML: &lt;div id="header"&gt;&lt;/div&gt;<br>CSS: #header { background: blue; }</div>';
    }
    
    // Ucapan
    if (msg.includes('halo') || msg.includes('hai') || msg.includes('hello') || msg.includes('hi')) {
        return 'Halo! 👋 Senang bertemu dengan Anda. Ada yang bisa saya bantu tentang HTML, CSS, atau JavaScript?';
    }
    
    if (msg.includes('terima kasih') || msg.includes('thanks') || msg.includes('thank you')) {
        return 'Sama-sama! Senang bisa membantu. Ada yang ingin ditanyakan lagi? 😊';
    }
    
    // Help / bantuan
    if (msg.includes('help') || msg.includes('bantuan') || msg.includes('bisa apa')) {
        return '<strong>Saya bisa membantu Anda dengan:</strong><br><br>' +
               '📚 <strong>Dasar:</strong><br>' +
               '• Apa itu HTML, CSS, JavaScript<br>' +
               '• Tag HTML dan Selector CSS<br><br>' +
               '🎨 <strong>Styling:</strong><br>' +
               '• Warna, font, spacing<br>' +
               '• Border, shadow, animasi<br>' +
               '• Flexbox, Grid, Responsive<br><br>' +
               '🏗️ <strong>Komponen:</strong><br>' +
               '• Button, Card, Navbar<br>' +
               '• Form, Tabel, List<br>' +
               '• Layout dan positioning<br><br>' +
               'Coba tanya: "Cara membuat navbar" atau "Cara menggunakan flexbox"';
    }
    
    // Default response
    return 'Maaf, saya belum mengerti pertanyaan Anda. Coba tanya tentang:<br><br>' +
           '🎯 <strong>Topik Populer:</strong><br>' +
           '• Cara membuat navbar<br>' +
           '• Cara menggunakan flexbox<br>' +
           '• Cara membuat card<br>' +
           '• Cara center elemen<br>' +
           '• Cara membuat animasi<br>' +
           '• Cara membuat responsive<br><br>' +
           'Atau ketik <strong>"bantuan"</strong> untuk melihat semua topik yang tersedia.';
}

// Event listener untuk Enter key
userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});