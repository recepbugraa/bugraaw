// SAYFA YENİLENDİĞİNDE VEYA AÇILDIĞINDA OTURUMU KONTROL ET
window.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');

    // Eğer oturum yoksa direkt Login sayfasına fırlat
    if (isLoggedIn !== 'true') {
        window.location.href = 'index.html';
    } else {
        // SAYFA YENİLENDİĞİNDE (F5) OTURUMUN DÜŞMESİ İÇİN:
        // Giriş doğrulandıktan hemen sonra oturum anahtarını siliyoruz.
        // Böylece F5 atıldığında sayfa tekrar yüklenecek ama anahtar silindiği için login'e atacak!
        sessionStorage.removeItem('isLoggedIn');
    }
});

// ÇIKIŞ YAPMA MANTIĞI
document.getElementById('logoutBtn').addEventListener('click', function() {
    sessionStorage.removeItem('isLoggedIn');
    window.location.href = 'index.html';
});