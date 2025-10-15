// Ürün Detayları Database
const productData = {
    // İÇECEKLER
    'kola': {
        name: 'KOLA',
        image: '../images/kola.jpg',
        price: '₺30',
        description: 'Serinletici soğuk içecek',
        ingredients: ['330ml Kola'],
        allergens: ['Gluten bulunmaktadır'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'ayran': {
        name: 'AYRAN',
        image: '../images/ayran.jpg',
        price: '₺20',
        description: 'Ev yapımı taze ayran',
        ingredients: ['Süt', 'Yoğurt', 'Tuz'],
        allergens: ['Süt ve Ürünleri'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'limonata': {
        name: 'LİMONATA',
        image: '../images/limonata.jpg',
        price: '₺45',
        description: 'Taze sıkılmış limon ile hazırlanmış serinletici içecek',
        ingredients: ['Taze Limon', 'Nane', 'Buz', 'Şeker'],
        allergens: [],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'su': {
        name: 'SU',
        image: '../images/sula.jpg',
        price: '₺10',
        description: 'Doğal kaynak suyu',
        ingredients: ['500ml Kaynak Suyu'],
        allergens: [],
        note: ''
    },
    
    // KOMBOLAR
    'bento1': {
        name: 'BENTO 1',
        image: '../images/bento1.jpg',
        price: '₺300',
        description: 'Uzak Doğu lezzetlerinin muhteşem uyumu',
        ingredients: [
            'Yarım Porsiyon California Roll',
            'Yarım Porsiyon General Soslu Tavuk',
            'Sebzeli Noodle',
            'Edamame',
            'Zencefil Turşusu',
            'Wasabi'
        ],
        allergens: ['Gluten', 'Soya', 'Susam', 'Balık'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'bento3': {
        name: 'BENTO 2',
        image: '../images/bento2.jpg',
        price: '₺420',
        description: 'Zengin içeriği ile doyurucu ve lezzetli bir seçim',
        ingredients: [
            'California Roll',
            'Sebzeli Noodle',
            'General Tavuk Taneleri',
            'Monk Krisper Taneleri',
            'Wasabi',
            'Zencefil Turşusu',
            'Soya Sos',
            'Ekşi Krema'
        ],
        allergens: ['Gluten', 'Soya', 'Susam', 'Balık', 'Süt ve Ürünleri'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'tavukkombo': {
        name: 'TAVUK COMBO',
        image: '../images/tavukkombo.jpg',
        price: '₺395',
        description: 'Çeşitli tavuk lezzetlerinin bir arada sunulduğu özel menü',
        ingredients: [
            'Monk Krisper',
            'Con Krisper',
            'Bomb Krisper',
            'Baharatlı Aioli Sos',
            'Ekşi Krema'
        ],
        allergens: ['Gluten', 'Yumurta', 'Hardal ve Ürünleri', 'Süt ve Ürünleri'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'citirkombo': {
        name: 'ÇITIR COMBO',
        image: '../images/citirkombo.jpg',
        price: '₺385',
        description: 'Çıtır lezzetlerin bir arada olduğu özel kombo menümüz',
        ingredients: [
            'Kaşık Patates',
            'Otlu Peynirli Kroket',
            'Cheddarlı Patates Kroket',
            'Con Krisper',
            'Ekşi Krema',
            'Campfire Sos'
        ],
        allergens: ['Gluten', 'Süt ve Ürünleri', 'Yumurta'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    
    // ANA YEMEKLER
    'sushi': {
        name: 'SUSHI SET',
        image: '../images/sushi.jpg',
        price: '₺350',
        description: 'Taze balık ve deniz ürünleriyle hazırlanmış özel sushi seçkisi',
        ingredients: [
            'Karışık Sushi Tabağı',
            'Wasabi',
            'Zencefil Turşusu',
            'Soya Sos'
        ],
        allergens: ['Balık', 'Soya', 'Gluten', 'Susam'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'balikci': {
        name: 'BALIKÇI SEPETİ',
        image: '../images/balikci.jpg',
        price: '₺675',
        description: 'Denizin en taze lezzetleri bir arada',
        ingredients: [
            'Kalamar',
            'Mezgit',
            'Levrek Pane',
            'Laban Turşusu',
            'Lahana Turşusu',
            'Sirke Turşusu',
            'Limon'
        ],
        allergens: ['Balık', 'Gluten', 'Yumurta', 'Süt ve Ürünleri'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'wrap': {
        name: 'WRAP SETİ',
        image: '../images/wrap.jpg',
        price: '₺280',
        description: 'Çeşitli soslarla zenginleştirilmiş wrap çeşitleri',
        ingredients: [
            'Tavuklu Wrap',
            'Vejeteryan Wrap',
            'Özel Soslar',
            'Taze Sebzeler'
        ],
        allergens: ['Gluten', 'Süt ve Ürünleri', 'Soya'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'kofte': {
        name: 'IZGARA KÖFTE',
        image: '../images/kofte.jpg',
        price: '₺250',
        description: 'Özel baharatlarla marine edilmiş ızgara köfte',
        ingredients: [
            'Izgara Köfte',
            'Pilav',
            'Mevsim Salata',
            'Közlenmiş Biber',
            'Soğan'
        ],
        allergens: ['Gluten'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    
    // TATLILAR
    'tiramisu': {
        name: 'TİRAMİSU',
        image: '../images/tiramisular.jpg',
        price: '₺85',
        description: 'İtalyan usulü ev yapımı tiramisu',
        ingredients: [
            'Mascarpone Peyniri',
            'Espresso',
            'Kedi Dili Bisküvi',
            'Kakao'
        ],
        allergens: ['Süt ve Ürünleri', 'Yumurta', 'Gluten'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'cheesecake': {
        name: 'CHEESECAKE',
        image: '../images/cheesecake.jpg',
        price: '₺90',
        description: 'Frambuazlı özel cheesecake',
        ingredients: [
            'Cream Cheese',
            'Frambuaz Sosu',
            'Bisküvi Tabanı',
            'Taze Frambuaz'
        ],
        allergens: ['Süt ve Ürünleri', 'Yumurta', 'Gluten'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    },
    'brownie': {
        name: 'BROWNİE',
        image: '../images/brownie.jpg',
        price: '₺75',
        description: 'Sıcak çikolatalı brownie, vanilyalı dondurma ile',
        ingredients: [
            'Çikolatalı Brownie',
            'Vanilyalı Dondurma',
            'Çikolata Sosu',
            'Fındık'
        ],
        allergens: ['Süt ve Ürünleri', 'Yumurta', 'Gluten', 'Sert Kabuklu Meyveler (Fındık)'],
        note: 'Tüm gıda ürünlerinde çapraz bulaşmadan kaynaklı alerjenlerin ürün bulunabilir.'
    }
};

// Modal Açma
function openModal(productId) {
    const product = productData[productId];
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalContent = document.getElementById('modalContent');
    
    // İçerik oluştur
    const ingredientsList = product.ingredients.map(ing => 
        `<li>${ing}</li>`
    ).join('');
    
    const allergensList = product.allergens.length > 0 
        ? product.allergens.join(', ')
        : 'Alerjen içermez';
    
    modalContent.innerHTML = `
        <div class="product-modal-content">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='../images/placeholder.svg'">
            </div>
            <h2 class="product-name">${product.name}</h2>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price}</div>
            
            <div class="product-section">
                <h3 class="section-title">Ürün İçeriğinde</h3>
                <ul class="ingredients-list">
                    ${ingredientsList}
                </ul>
            </div>
            
            <div class="product-section allergens-section">
                <h3 class="section-title">Alerjenler:</h3>
                <p class="allergens-text">${allergensList}</p>
            </div>
            
            ${product.note ? `<p class="product-note">${product.note}</p>` : ''}
        </div>
    `;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Modal Kapatma
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ESC tuşu ile kapatma
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
