"""
Chatbot Pembelajaran HTML & CSS - Versi Python
Chatbot cerdas untuk belajar HTML dan CSS menggunakan Python
"""

class ChatbotHTML:
    def __init__(self):
        self.knowledge = {
            'html': {
                'definition': 'HTML (HyperText Markup Language) adalah bahasa markup standar untuk membuat halaman web. HTML mendeskripsikan struktur halaman web menggunakan markup.',
                'code': '''<!DOCTYPE html>
<html>
  <head>
    <title>Judul Halaman</title>
  </head>
  <body>
    <h1>Ini heading</h1>
    <p>Ini paragraf</p>
  </body>
</html>'''
            },
            'css': {
                'definition': 'CSS (Cascading Style Sheets) adalah bahasa stylesheet untuk mendesain tampilan halaman web. CSS mengatur warna, font, layout, dan aspek visual lainnya.',
                'code': '''/* Selector CSS */
h1 {
  color: blue;
  font-size: 24px;
}

.class-name {
  background: white;
  padding: 10px;
}'''
            },
            'tag': {
                'heading': '<h1> sampai <h6> - Heading/Judul',
                'paragraph': '<p> - Paragraf',
                'link': '<a href="url"> - Link/Tautan',
                'image': '<img src="gambar.jpg"> - Gambar',
                'div': '<div> - Container/Pembungkus',
                'span': '<span> - Inline container',
                'ul': '<ul> dan <li> - List tidak berurut',
                'ol': '<ol> dan <li> - List berurut',
                'table': '<table>, <tr>, <td> - Tabel',
                'form': '<form>, <input>, <button> - Form'
            },
            'selector': {
                'element': 'h1 { } - Selector elemen',
                'class': '.nama-class { } - Selector class',
                'id': '#nama-id { } - Selector ID',
                'universal': '* { } - Selector universal',
                'descendant': 'div p { } - Selector descendant',
                'child': 'div > p { } - Selector child',
                'pseudo': 'a:hover { } - Pseudo-class'
            },
            'tutorial': {
                'paragraph': {
                    'title': 'Cara Membuat Paragraf',
                    'content': 'Gunakan tag <p> untuk membuat paragraf. Tag ini otomatis memberi jarak atas dan bawah.',
                    'code': '<p>Ini adalah paragraf pertama.</p>\n<p>Ini adalah paragraf kedua.</p>'
                },
                'heading': {
                    'title': 'Cara Membuat Judul/Heading',
                    'content': 'Ada 6 level heading dari h1 (terbesar) sampai h6 (terkecil). h1 untuk judul utama, h2 untuk sub judul, dst.',
                    'code': '<h1>Judul Utama</h1>\n<h2>Sub Judul</h2>\n<h3>Sub Sub Judul</h3>'
                },
                'link': {
                    'title': 'Cara Membuat Link/Tautan',
                    'content': 'Gunakan tag <a> dengan atribut href untuk membuat link.',
                    'code': '<a href="https://google.com">Klik di sini</a>\n<a href="halaman.html">Halaman Lain</a>\n<a href="#bagian">Ke Bagian</a>'
                },
                'image': {
                    'title': 'Cara Menambahkan Gambar',
                    'content': 'Gunakan tag <img> dengan atribut src (sumber gambar) dan alt (teks alternatif).',
                    'code': '<img src="foto.jpg" alt="Deskripsi foto">\n<img src="images/logo.png" width="200">'
                },
                'list': {
                    'title': 'Cara Membuat List/Daftar',
                    'content': 'Gunakan <ul> untuk list tidak berurut (bullet) atau <ol> untuk list berurut (angka). Item list gunakan <li>.',
                    'code': '''<ul>
  <li>Item 1</li>
  <li>Item 2</li>
</ul>

<ol>
  <li>Pertama</li>
  <li>Kedua</li>
</ol>'''
                },
                'table': {
                    'title': 'Cara Membuat Tabel',
                    'content': 'Gunakan <table> untuk tabel, <tr> untuk baris, <th> untuk header, dan <td> untuk data.',
                    'code': '''<table>
  <tr>
    <th>Nama</th>
    <th>Umur</th>
  </tr>
  <tr>
    <td>Budi</td>
    <td>25</td>
  </tr>
</table>'''
                },
                'form': {
                    'title': 'Cara Membuat Form',
                    'content': 'Gunakan <form> sebagai pembungkus, <input> untuk input field, <button> untuk tombol.',
                    'code': '''<form>
  <input type="text" placeholder="Nama">
  <input type="email" placeholder="Email">
  <button type="submit">Kirim</button>
</form>'''
                },
                'styling': {
                    'title': 'Cara Memberi Style CSS',
                    'content': 'Ada 3 cara: Inline (di tag), Internal (di <style>), External (file .css terpisah).',
                    'code': '''<!-- Inline -->
<p style="color: red;">Teks merah</p>

<!-- Internal -->
<style>
  p { color: blue; }
</style>

<!-- External -->
<link rel="stylesheet" href="style.css">'''
                },
                'layout': {
                    'title': 'Cara Membuat Layout',
                    'content': 'Gunakan <div> untuk membagi bagian, tambahkan class/id, lalu style dengan CSS.',
                    'code': '''<div class="header">Header</div>
<div class="content">Konten</div>
<div class="footer">Footer</div>

CSS:
.header { background: blue; }
.content { padding: 20px; }
.footer { background: gray; }'''
                },
                'color': {
                    'title': 'Cara Mengatur Warna',
                    'content': 'Gunakan property color untuk warna teks, background-color untuk warna latar. Bisa pakai nama, hex, rgb, atau rgba.',
                    'code': '''p { color: red; }

h1 {
  color: #3498db;
  background-color: #f0f0f0;
}

div {
  background-color: rgb(52, 152, 219);
}'''
                },
                'font': {
                    'title': 'Cara Mengatur Font/Huruf',
                    'content': 'Gunakan font-family untuk jenis font, font-size untuk ukuran, font-weight untuk ketebalan.',
                    'code': '''p {
  font-family: Arial, sans-serif;
  font-size: 16px;
  font-weight: bold;
}

h1 {
  font-size: 32px;
  font-style: italic;
}'''
                },
                'spacing': {
                    'title': 'Cara Mengatur Jarak (Margin & Padding)',
                    'content': 'Margin untuk jarak luar elemen, padding untuk jarak dalam elemen.',
                    'code': '''div {
  margin: 20px;
  padding: 15px;
}

p {
  margin-top: 10px;
  margin-bottom: 10px;
  padding-left: 20px;
}'''
                }
            }
        }
    
    def generate_response(self, message):
        """Generate respons berdasarkan input pengguna"""
        msg = message.lower()
        
        # Pertanyaan dasar HTML & CSS
        if 'html' in msg and 'apa' in msg:
            return f"{self.knowledge['html']['definition']}\n\nContoh:\n{self.knowledge['html']['code']}"
        
        if 'css' in msg and 'apa' in msg:
            return f"{self.knowledge['css']['definition']}\n\nContoh:\n{self.knowledge['css']['code']}"
        
        # Tutorial cara membuat elemen
        if ('cara' in msg or 'membuat' in msg or 'buat' in msg) and 'paragraf' in msg:
            tut = self.knowledge['tutorial']['paragraph']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'membuat' in msg or 'buat' in msg) and ('judul' in msg or 'heading' in msg):
            tut = self.knowledge['tutorial']['heading']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'membuat' in msg or 'buat' in msg) and 'link' in msg:
            tut = self.knowledge['tutorial']['link']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'membuat' in msg or 'buat' in msg or 'tambah' in msg) and 'gambar' in msg:
            tut = self.knowledge['tutorial']['image']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'membuat' in msg or 'buat' in msg) and ('list' in msg or 'daftar' in msg):
            tut = self.knowledge['tutorial']['list']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'membuat' in msg or 'buat' in msg) and 'tabel' in msg:
            tut = self.knowledge['tutorial']['table']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'membuat' in msg or 'buat' in msg) and 'form' in msg:
            tut = self.knowledge['tutorial']['form']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'membuat' in msg or 'buat' in msg) and 'layout' in msg:
            tut = self.knowledge['tutorial']['layout']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        # Tutorial CSS
        if ('cara' in msg or 'atur' in msg or 'beri' in msg or 'ubah' in msg) and ('warna' in msg or 'color' in msg):
            tut = self.knowledge['tutorial']['color']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'atur' in msg or 'ubah' in msg) and ('font' in msg or 'huruf' in msg or 'teks' in msg):
            tut = self.knowledge['tutorial']['font']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'atur' in msg) and ('jarak' in msg or 'margin' in msg or 'padding' in msg or 'spasi' in msg):
            tut = self.knowledge['tutorial']['spacing']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        if ('cara' in msg or 'atur' in msg or 'beri' in msg) and 'style' in msg:
            tut = self.knowledge['tutorial']['styling']
            return f"{tut['title']}\n\n{tut['content']}\n\nContoh:\n{tut['code']}"
        
        # List tag HTML
        if 'tag' in msg:
            response = "Tag HTML Dasar:\n\n"
            for key, value in self.knowledge['tag'].items():
                response += f"• {value}\n"
            return response
        
        # List selector CSS
        if 'selector' in msg:
            response = "Selector CSS:\n\n"
            for key, value in self.knowledge['selector'].items():
                response += f"• {value}\n"
            return response
        
        # Pertanyaan spesifik tentang h1/heading
        if 'h1' in msg or 'heading' in msg:
            return "Tag <h1> digunakan untuk heading/judul utama. Ada 6 level heading dari h1 (terbesar) hingga h6 (terkecil).\n\nContoh:\n<h1>Judul Utama</h1>\n<h2>Sub Judul</h2>"
        
        # Pertanyaan tentang div
        if 'div' in msg:
            return "Tag <div> adalah container block-level untuk mengelompokkan elemen HTML lainnya. Sangat berguna untuk layout.\n\nContoh:\n<div class=\"container\">\n  <h1>Judul</h1>\n  <p>Konten</p>\n</div>"
        
        # Pertanyaan tentang class
        if 'class' in msg:
            return "Class adalah atribut untuk memberikan nama pada elemen HTML. Bisa digunakan berkali-kali pada banyak elemen. Dalam CSS, gunakan titik (.) untuk selector class.\n\nContoh:\nHTML: <div class=\"box\"></div>\nCSS: .box { color: red; }"
        
        # Pertanyaan tentang ID
        if 'id' in msg:
            return "ID adalah atribut unik untuk satu elemen HTML. Dalam CSS, gunakan tanda pagar (#) untuk selector ID.\n\nContoh:\nHTML: <div id=\"header\"></div>\nCSS: #header { background: blue; }"
        
        # Ucapan terima kasih
        if 'terima kasih' in msg or 'thanks' in msg:
            return "Sama-sama! Senang bisa membantu. Ada yang ingin ditanyakan lagi? 😊"
        
        # Default response
        return '''Maaf, saya belum mengerti pertanyaan Anda. Coba tanya tentang:

DASAR:
• Apa itu HTML?
• Apa itu CSS?

TUTORIAL HTML:
• Cara membuat paragraf
• Cara membuat link
• Cara menambahkan gambar
• Cara membuat tabel
• Cara membuat list
• Cara membuat form

TUTORIAL CSS:
• Cara mengatur warna
• Cara mengatur font
• Cara mengatur jarak
• Cara membuat layout'''
    
    def start(self):
        """Mulai chatbot"""
        print("=" * 70)
        print("🤖 CHATBOT PEMBELAJARAN HTML & CSS")
        print("=" * 70)
        print("\nHalo! Saya chatbot untuk membantu Anda belajar HTML dan CSS.")
        print("\n📚 Saran pertanyaan:")
        print("1. Apa itu HTML?")
        print("2. Cara membuat paragraf")
        print("3. Cara membuat link")
        print("4. Cara mengatur warna")
        print("5. Cara membuat tabel")
        print("\n💡 Ketik 'keluar' untuk mengakhiri chat.\n")
        
        while True:
            try:
                user_input = input("Anda: ").strip()
                
                if not user_input:
                    continue
                
                if user_input.lower() in ['keluar', 'exit', 'quit', 'bye']:
                    print("\n🤖 Bot: Terima kasih sudah belajar! Sampai jumpa! 👋\n")
                    break
                
                response = self.generate_response(user_input)
                print(f"\n🤖 Bot:\n{response}\n")
                print("-" * 70 + "\n")
                
            except KeyboardInterrupt:
                print("\n\n🤖 Bot: Terima kasih sudah belajar! Sampai jumpa! 👋\n")
                break
            except Exception as e:
                print(f"\n❌ Terjadi kesalahan: {e}\n")


# Fungsi untuk menjalankan chatbot
def main():
    """Fungsi utama untuk menjalankan chatbot"""
    chatbot = ChatbotHTML()
    chatbot.start()


if __name__ == "__main__":
    main()