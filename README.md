# Premium Suites - Website

Küçük ev pansiyonu için basit website projesi.

## 🏡 Özellikler

- **Responsive Tasarım**: Mobil ve masaüstü uyumlu
- **Fotoğraf Galerisi**: Lightbox ile görüntüleme
- **Rezervasyon Formu**: Tarih seçimi ve form doğrulama
- **Tek Sayfa Tasarım**: Kolay navigasyon

## 📁 Proje Yapısı

```
airbnb sitesi/
├── index.html          # Ana sayfa
├── css/
│   └── style.css       # Stil dosyası
├── js/
│   └── script.js       # JavaScript dosyası
├── images/             # Resim dosyaları
└── README.md           # Bu dosya
```

## 🚀 Çalıştırma

1. Dosyaları indirin
2. Terminal'de proje klasörüne gidin
3. Web sunucusunu başlatın:

```bash
# macOS/Linux
python3 -m http.server 8000

# Windows
python -m http.server 8000
```

4. Tarayıcıda `http://localhost:8000` adresini açın

## 📱 İçerik

- **Ana Bölüm**: Site tanıtımı ve navigasyon
- **Hakkımızda**: Özellik kartları
- **Odalar**: Oda türleri ve fiyatlar
- **Galeri**: Fotoğraf koleksiyonu
- **İletişim**: Rezervasyon formu ve iletişim bilgileri

### Fotoğraf Değiştirme
`js/script.js` dosyasında `galleryImages` bölümünü güncelleyin.

## Teknik Bilgiler

- HTML5, CSS3, JavaScript
- Font Awesome ikonları
- Google Fonts (Poppins yazı tipi)
- Responsive tasarım

**Not**: Bu sadece görsel bir websitedir. Gerçek rezervasyon sistemi için backend geliştirme gerekir.