// Kategori Filtreleme
const categoryButtons = document.querySelectorAll('.category-btn');
const menuCards = document.querySelectorAll('.menu-card');
const modal = document.getElementById('detailModal');
const modalClose = document.querySelector('.modal-close');

// Kategori butonları için event listener
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Aktif sınıfı kaldır
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        
        // Tıklanan butona aktif sınıfı ekle
        button.classList.add('active');
        
        // Seçilen kategoriyi al
        const selectedCategory = button.getAttribute('data-category');
        
        // Kartları filtrele
        filterCards(selectedCategory);
    });
});

// Kart filtreleme fonksiyonu
function filterCards(category) {
    menuCards.forEach((card, index) => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
            // Animasyon için delay ekle
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = `slideUp 0.5s ease-out ${index * 0.05}s backwards`;
            }, 10);
        } else {
            card.classList.add('hidden');
        }
    });
}

// Detay gösterme fonksiyonu
function showDetails(itemId) {
    const modalBody = document.getElementById('modalBody');
    
    // Ürün detayları
    const productDetails = {
        'citir-combo': {
            title: 'ÇITIR KOMBO MENÜ',
            image: '../images/citirkova.jpg',
            price: '₺385',
            description: 'Lezzetli çıtır lezzetlerin bir arada olduğu özel kombo menümüz.',
            ingredients: [
                'Kaşık Patates',
                'Otlu Peynirli Kroket',
                'Cheddarlı Patates Kroket',
                'Con Krisper',
                'Yanında Ekşi Krema',
                'Campfire Sos'
            ]
        },
        'bento1': {
            title: 'BENTO 1',
            image: '../images/bento1.jpg',
            price: '₺300',
            description: 'Uzak Doğu lezzetlerinin muhteşem uyumu.',
            ingredients: [
                'Yarım Porsiyon California Roll',
                'Yarım Porsiyon General Soslu Tavuk',
                'Sebzeli Noodle',
                'Edamame',
                'Zencefil Turşusu',
                'Wasabi'
            ]
        },
        'bento3': {
            title: 'BENTO 3',
            image: '../images/bento3.jpg',
            price: '₺420',
            description: 'Zengin içeriği ile doyurucu ve lezzetli bir seçim.',
            ingredients: [
                'California Roll',
                'Sebzeli Noodle',
                'General Tavuk Taneleri',
                'Monk Krisper Taneleri',
                'Wasabi',
                'Zencefil Turşusu',
                'Soya Sos',
                'Ekşi Krema'
            ]
        },
        'tavuk-combo': {
            title: 'TAVUK COMBO',
            image: '../images/tavukkombo.jpg',
            price: '₺395',
            description: 'Çeşitli tavuk lezzetlerinin bir arada sunulduğu özel menü.',
            ingredients: [
                'Monk Krisper',
                'Con Krisper',
                'Bomb Krisper',
                'Baharatlı Aioli Sos',
                'Ekşi Krema'
            ]
        },
        'sushi': {
            title: 'SUSHI SET',
            image: '../images/sushi.jpg',
            price: '₺350',
            description: 'Taze balık ve deniz ürünleriyle hazırlanmış özel sushi seçkisi.',
            ingredients: [
                'Karışık Sushi Tabağı',
                'Wasabi',
                'Zencefil Turşusu',
                'Soya Sos'
            ]
        },
        'balikci': {
            title: 'BALIKÇI SEPETİ',
            image: '../images/balikci.jpg',
            price: '₺675',
            description: 'Denizin en taze lezzetleri bir arada.',
            ingredients: [
                'Kalamar',
                'Mezgit',
                'Levrek Pane',
                'Laban Turşusu',
                'Lahana Turşusu',
                'Sirke Turşusu',
                'Limon'
            ]
        },
        'wrap': {
            title: 'WRAP SETİ',
            image: '../images/wrap.jpg',
            price: '₺280',
            description: 'Çeşitli soslarla zenginleştirilmiş wrap çeşitleri.',
            ingredients: [
                'Tavuklu Wrap',
                'Vejeteryan Wrap',
                'Özel Soslar',
                'Taze Sebzeler'
            ]
        },
        'kofte': {
            title: 'IZGARA KÖFTE',
            image: '../images/kofte.jpg',
            price: '₺250',
            description: 'Özel baharatlarla marine edilmiş ızgara köfte.',
            ingredients: [
                'Izgara Köfte',
                'Pilav',
                'Mevsim Salata',
                'Közlenmiş Biber',
                'Soğan'
            ]
        },
        'kola': {
            title: 'KOLA',
            image: '../images/kola.jpg',
            price: '₺30',
            description: 'Serinletici soğuk içecek.',
            ingredients: ['330ml Kola']
        },
        'ayran': {
            title: 'AYRAN',
            image: '../images/ayran.jpg',
            price: '₺20',
            description: 'Ev yapımı taze ayran.',
            ingredients: ['Taze Ayran']
        },
        'limonata': {
            title: 'LİMONATA',
            image: '../images/limonata.jpg',
            price: '₺45',
            description: 'Taze sıkılmış limon ile hazırlanmış serinletici içecek.',
            ingredients: ['Taze Limon', 'Nane', 'Buz']
        },
        'su': {
            title: 'SU',
            image: '../images/su.jpg',
            price: '₺10',
            description: 'Doğal kaynak suyu.',
            ingredients: ['500ml Kaynak Suyu']
        },
        'tiramisu': {
            title: 'TİRAMİSU',
            image: '../images/tiramisu.jpg',
            price: '₺85',
            description: 'İtalyan usulü ev yapımı tiramisu.',
            ingredients: [
                'Mascarpone Peyniri',
                'Espresso',
                'Kedi Dili Bisküvi',
                'Kakao'
            ]
        },
        'cheesecake': {
            title: 'CHEESECAKE',
            image: '../images/cheesecake.jpg',
            price: '₺90',
            description: 'Frambuazlı özel cheesecake.',
            ingredients: [
                'Cream Cheese',
                'Frambuaz Sosu',
                'Bisküvi Tabanı',
                'Taze Frambuaz'
            ]
        },
        'brownie': {
            title: 'BROWNİE',
            image: '../images/brownie.jpg',
            price: '₺75',
            description: 'Sıcak çikolatalı brownie, vanilyalı dondurma ile.',
            ingredients: [
                'Çikolatalı Brownie',
                'Vanilyalı Dondurma',
                'Çikolata Sosu',
                'Fındık'
            ]
        }
    };
    
    const product = productDetails[itemId];
    
    if (product) {
        const ingredientsList = product.ingredients.map(ing => 
            `<li><span class="ingredient-icon">✓</span> ${ing}</li>`
        ).join('');
        
        modalBody.innerHTML = `
            <div class="modal-header">
                <h2 class="modal-title">${product.title}</h2>
                <p class="modal-price">${product.price}</p>
            </div>
            <div class="modal-image-container">
                <img src="${product.image}" alt="${product.title}" onerror="this.src='../images/placeholder.svg'" class="modal-image">
            </div>
            <p class="modal-description">${product.description}</p>
            <div class="modal-ingredients">
                <h3 class="ingredients-title">İçindekiler</h3>
                <ul class="ingredients-list">
                    ${ingredientsList}
                </ul>
            </div>
        `;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Modal kapatma
if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

// Modal dışına tıklandığında kapat
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// ESC tuşu ile modal kapatma
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Smooth scroll için
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Sayfa yüklendiğinde animasyon
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Scroll animasyonu için intersection observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Tüm kartları gözlemle
menuCards.forEach(card => {
    observer.observe(card);
});
