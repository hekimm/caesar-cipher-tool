# Caesar Cipher Tool (2019)

> **Not:** Bu proje 2019 sonunda, lise yıllarımda kriptografiye
> ilgi duymaya başladığım dönemde yazıldı. Wikipedia'da Caesar
> cipher sayfasını okuduktan sonra "bunu kendim yapabilirim" deyip
> başladım. 2026'da portfolyomu toparlarken GitHub'a yükledim.
> Kod o dönemki bilgi seviyemi yansıtıyor - modernize etmedim.
>
> Geriye dönüp bakınca: bu proje, sonraki yıllarda siber güvenliğe
> yönelmemin ilk işareti gibi görünüyor.

Klasik Caesar şifresi için tarayıcı tabanlı bir araç. Üç işlev: şifrele, çöz, ve brute force ile 26 olası shift'i dene.

## Ne öğrendim?

- ASCII karakter manipülasyonu (charCodeAt, String.fromCharCode)
- Modulo aritmetiği ile alfabe sarmalama
- Tab tabanlı tek sayfa UI yapısı
- Brute force mantığı: tüm olasılıkları sırayla dene
- Şifrelemenin temel mantığı (sonraki yıllarda gerçek kriptografi konularına da girdim)

## Kullanım

1. **Şifrele** sekmesi: Düz metin girin, shift değeri seçin (0-25), şifreli çıktıyı alın
2. **Çöz** sekmesi: Şifreli metin ve doğru shift değeri ile çözün
3. **Brute Force** sekmesi: Sadece şifreli metni girin, 26 olası shift'in tüm sonuçlarını görün - anlamlı olanı seçin

## Bilinen sorunlar / sınırlamalar

- Sadece ASCII İngiliz alfabesi (A-Z, a-z) destekli
- Türkçe karakterler (ç, ğ, ı, ö, ş, ü) işlenmiyor - değişmeden kalıyor
- Shift = 0 girildiğinde "şifrelendi" mesajı gösteriliyor (mantıken doğru ama UX olarak yanıltıcı)
- Frequency analysis ile otomatik kırma yok - sadece kaba kuvvet, insan gözüyle anlamlı çıktıyı seçmeniz gerekiyor

## Örnek dosyalar

`examples/` klasöründe düz metin ve aynı metnin shift=13 ile şifrelenmiş hali var. Brute force tab'ı ile çözüp test edebilirsiniz.

## Teknolojiler

HTML5 · CSS3 · Vanilla JavaScript

## Çalıştırmak için

`index.html` dosyasını tarayıcıda aç. Build gerekmiyor.

## Ekran görüntüsü

![screenshot](images/screenshot.png)

## Lisans

MIT
