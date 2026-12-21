
/* =================================
   1. KHO NGÔN NGỮ
================================= */

const translations = {

    vi: {

        home: "Trang chủ",
        products: "Sản phẩm",
        about: "Giới thiệu",
        contact: "Liên hệ",
        cart: "Giỏ hàng",

        welcome: "CHÀO MỪNG ĐẾN VỚI VANILLE",

        heroTitle: "Một chút ngọt ngào<br>cho mỗi khoảnh khắc.",

        heroDesc:
            "Những chiếc bánh được tạo nên từ sự tỉ mỉ, tinh tế và tình yêu dành cho nghệ thuật làm bánh Pháp.",

        explore: "KHÁM PHÁ THỰC ĐƠN",

        categoryTitle: "Khám phá thực đơn",

        categoryDesc: "Hương vị ngọt ngào dành riêng cho bạn",

        cat1: "Bánh kem",
        cat2: "Bánh sừng bò",
        cat3: "Bánh quy",
        cat4: "Macaron",
        cat5: "Bánh mì",
        cat6: "Đồ uống",

        bestTitle: "Những lựa chọn được yêu thích",

        aboutTitle: "Nghệ thuật của sự ngọt ngào",

        aboutDesc:
            "VANILLE là nơi những hương vị tinh tế của nước Pháp gặp gỡ sự sáng tạo và tình yêu dành cho nghệ thuật làm bánh. Mỗi chiếc bánh đều được chăm chút trong từng chi tiết.",

        footerSlogan: "Ngọt ngào trong từng khoảnh khắc.",

        contactTitle: "Liên hệ",

        opening: "Giờ mở cửa: 08:00 - 22:00"

    },


    en: {

        home: "Home",
        products: "Products",
        about: "About us",
        contact: "Contact",
        cart: "Shopping cart",

        welcome: "WELCOME TO VANILLE",

        heroTitle: "A little sweetness<br>in every moment.",

        heroDesc:
            "Delicate pastries crafted with care, elegance and love for the art of French baking.",

        explore: "EXPLORE OUR MENU",

        categoryTitle: "Discover our menu",

        categoryDesc: "Sweet flavors made especially for you",

        cat1: "Cakes",
        cat2: "Croissants",
        cat3: "Cookies",
        cat4: "Macarons",
        cat5: "Bread",
        cat6: "Drinks",

        bestTitle: "Our most-loved creations",

        aboutTitle: "The art of sweetness",

        aboutDesc:
            "VANILLE is where the delicate flavors of France meet creativity and a passion for the art of baking. Every pastry is carefully crafted down to the smallest detail.",

        footerSlogan: "A little sweetness in every moment.",

        contactTitle: "Contact us",

        opening: "Opening hours: 08:00 - 22:00"

    }

};


/* =================================
   2. CHANGE LANGUAGE
================================= */

function changeLanguage(lang) {

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (translations[lang][key] !== undefined) {

            element.innerHTML = translations[lang][key];

        }

    });


    // Thay đổi ngôn ngữ HTML

    document.documentElement.lang = lang;


    // Lưu ngôn ngữ vào trình duyệt

    localStorage.setItem("language", lang);


    // Đổi trạng thái nút VI / EN

    document.querySelectorAll(".lang-btn").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.lang === lang
        );

    });

}


/* =================================
   3. LANGUAGE BUTTON
================================= */

document.querySelectorAll(".lang-btn").forEach(button => {

    button.addEventListener("click", function() {

        changeLanguage(this.dataset.lang);

    });

});


/* =================================
   4. DEFAULT LANGUAGE
================================= */

const savedLanguage =
    localStorage.getItem("language") || "vi";

changeLanguage(savedLanguage);
