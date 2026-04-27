// Tab değiştirme fonksiyonu
function switchTab(tabName) {
    // tüm tab'ları gizle
    var tabs = document.querySelectorAll('.tab-content');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('active');
    }
    
    // tüm butonların active class'ını kaldır
    var buttons = document.querySelectorAll('.tab-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    
    // seçilen tab'ı göster
    if (tabName === 'encode') {
        document.getElementById('encode-tab').classList.add('active');
        buttons[0].classList.add('active');
    } else if (tabName === 'decode') {
        document.getElementById('decode-tab').classList.add('active');
        buttons[1].classList.add('active');
    } else if (tabName === 'brute') {
        document.getElementById('brute-tab').classList.add('active');
        buttons[2].classList.add('active');
    }
}

// Şifreleme fonksiyonu
function encrypt(metin, shift) {
    var sonuc = '';
    
    for (var i = 0; i < metin.length; i++) {
        var char = metin[i];
        var charCode = metin.charCodeAt(i);
        
        // büyük harf mi kontrol et (A-Z)
        if (charCode >= 65 && charCode <= 90) {
            // stackoverflow'da buldum bunu, charCodeAt - 65 mantığı
            var newCharCode = ((charCode - 65 + shift) % 26) + 65;
            sonuc += String.fromCharCode(newCharCode);
        }
        // küçük harf mi kontrol et (a-z)
        else if (charCode >= 97 && charCode <= 122) {
            var newCharCode = ((charCode - 97 + shift) % 26) + 97;
            sonuc += String.fromCharCode(newCharCode);
        }
        // harf değilse aynen ekle (boşluk, noktalama vs.)
        else {
            sonuc += char;
        }
    }
    
    return sonuc;
}

// Çözme fonksiyonu (decode)
function decrypt(metin, shift) {
    // decode için shift'i ters çevir
    return encrypt(metin, 26 - shift);
}

// Şifrele butonuna tıklandığında
function encryptText() {
    var metin = document.getElementById('encode-input').value;
    var shift = parseInt(document.getElementById('encode-shift').value);
    
    // boş input kontrolü
    if (!metin) {
        alert('Lütfen şifrelenecek metni girin!');
        return;
    }
    
    // shift değerini sıfırla (0-25 arası)
    if (shift < 0 || shift > 25 || isNaN(shift)) {
        alert('Shift değeri 0-25 arasında olmalı!');
        return;
    }
    
    var encrypted = encrypt(metin, shift);
    
    // sonucu göster
    document.getElementById('encode-output').textContent = encrypted;
    document.getElementById('encode-result').style.display = 'block';
    document.getElementById('encode-copy-msg').textContent = '';
}

// Çöz butonuna tıklandığında
function decryptText() {
    var metin = document.getElementById('decode-input').value;
    var shift = parseInt(document.getElementById('decode-shift').value);
    
    if (!metin) {
        alert('Lütfen çözülecek metni girin!');
        return;
    }
    
    if (shift < 0 || shift > 25 || isNaN(shift)) {
        alert('Shift değeri 0-25 arasında olmalı!');
        return;
    }
    
    var decrypted = decrypt(metin, shift);
    
    document.getElementById('decode-output').textContent = decrypted;
    document.getElementById('decode-result').style.display = 'block';
    document.getElementById('decode-copy-msg').textContent = '';
}

// Brute force - tüm olasılıkları dön
function bruteForce() {
    var metin = document.getElementById('brute-input').value;
    
    if (!metin) {
        alert('Lütfen kırılacak metni girin!');
        return;
    }
    
    var output = '';
    
    // 26 olasılığı tek tek dene
    for (var shift = 0; shift < 26; shift++) {
        var decrypted = decrypt(metin, shift);
        output += 'Shift ' + shift + ':  ' + decrypted + '\n';
    }
    
    document.getElementById('brute-output').textContent = output;
    document.getElementById('brute-result').style.display = 'block';
}

// Kopyalama fonksiyonu
// kopyalama için execCommand kullandım, navigator.clipboard
// bazı tarayıcılarda yokmuş
function copyResult(elementId) {
    var text = document.getElementById(elementId).textContent;
    
    // geçici textarea oluştur
    var tempTextarea = document.createElement('textarea');
    tempTextarea.value = text;
    document.body.appendChild(tempTextarea);
    tempTextarea.select();
    
    try {
        document.execCommand('copy');
        
        // hangi tab'dayız?
        var msgElement;
        if (elementId === 'encode-output') {
            msgElement = document.getElementById('encode-copy-msg');
        } else if (elementId === 'decode-output') {
            msgElement = document.getElementById('decode-copy-msg');
        }
        
        if (msgElement) {
            msgElement.textContent = 'Kopyalandı!';
            // 2 saniye sonra mesajı temizle
            setTimeout(function() {
                msgElement.textContent = '';
            }, 2000);
        }
    } catch (err) {
        alert('Kopyalama başarısız oldu!');
    }
    
    document.body.removeChild(tempTextarea);
}
