// Array لتخزين معلومات الأحذية
const shoes = [
    {
        name: "Shoe 1",
        price: "$100",
        sizes: "7, 8, 9, 10",
        description: "حذاء رياضي مثالي للتمارين الرياضية والأنشطة اليومية."
    },
    {
        name: "Shoe 2",
        price: "$120",
        sizes: "6, 7, 8, 9",
        description: "حذاء كاجوال مريح يناسب مختلف الأوقات."
    },
    {
        name: "Shoe 3",
        price: "$110",
        sizes: "6, 7, 8, 9",
        description: "حذاء رياضي عصري مع تصميم مريح للركض والمشي."
    },
    {
        name: "Shoe 4",
        price: "$90",
        sizes: "7, 8, 9",
        description: "حذاء أنيق مناسب للمناسبات الكاجوال."
    },
    {
        name: "Shoe 5",
        price: "$110",
        sizes: "6, 7, 8, 9",
        description: "حذاء رياضي يتميز بتقنيات حديثة للدعم والراحة."
    },
    {
        name: "Shoe 6",
        price: "$110",
        sizes: "6, 7, 8, 9",
        description: "حذاء مقاوم للماء ومثالي لأيام الشتاء."
    },
    {
        name: "Shoe 7",
        price: "$110",
        sizes: "6, 7, 8, 9",
        description: "حذاء مريح للتنقل طوال اليوم، بخامات عالية الجودة."
    },
    {
        name: "Shoe 8",
        price: "$110",
        sizes: "6, 7, 8, 9",
        description: "حذاء يجمع بين الأناقة والراحة في تصميم واحد."
    }
];

// دالة لعرض التفاصيل عند الضغط على حذاء
let selectedShoe = null;

function showDetails(index) {
    selectedShoe = shoes[index];
    const shoeDetailsContent = document.getElementById('shoe-detail-content');
    shoeDetailsContent.innerHTML = `
        <h4>${selectedShoe.name}</h4>
        <p><strong>السعر:</strong> ${selectedShoe.price}</p>
        <p><strong>المقاسات:</strong> ${selectedShoe.sizes}</p>
        <p><strong>الوصف:</strong> ${selectedShoe.description}</p>
        <button onclick="openPhoneBox(event)">طلب الآن</button>
    `;
    document.getElementById('shoe-details').style.display = 'block';
}

// دالة لإغلاق مربع التفاصيل
function closeDetails() {
    document.getElementById('shoe-details').style.display = 'none';
}

// دالة لفتح مربع إدخال الرقم
function openPhoneBox(event) {
    event.stopPropagation(); // لمنع إغلاق التفاصيل عند الضغط على الزر
    document.getElementById('phone-box').style.display = 'block';
}

// دالة لإرسال الطلب عبر WhatsApp
function sendOrder() {
    const phoneNumber = document.getElementById('phone-number').value;
    const errorMessage = document.getElementById('error-message');

    // التحقق من صحة الرقم المصري (يجب أن يبدأ بـ 01 ويتكون من 11 رقمًا)
    if (phoneNumber === "" || !/^(01)[0-9]{9}$/.test(phoneNumber)) {
        errorMessage.textContent = "يرجى إدخال رقم هاتف صحيح (11 رقمًا يبدأ بـ 01).";
        errorMessage.style.display = 'block';
    } else {
        errorMessage.style.display = 'none';

        // بناء الرسالة التي سيتم إرسالها عبر واتساب
        const message = encodeURIComponent(`
            طلب جديد من موقع الجزم:
            حذاء: ${selectedShoe.name}
            السعر: ${selectedShoe.price}
            المقاس: ${selectedShoe.sizes}
            الوصف: ${selectedShoe.description}
            
            رقم الهاتف: ${phoneNumber}
        `);

        // بناء رابط واتساب مع الرسالة
        const whatsappUrl = `https://wa.me/201114052908?text=${message}`;
        
        // إعادة توجيه إلى رابط الواتساب مع التفاصيل
        window.location.href = whatsappUrl;

        document.getElementById('phone-box').style.display = 'none';
    }
}

// إغلاق مربع إدخال الرقم عند الضغط في مكان آخر
window.onclick = function(event) {
    if (!event.target.closest('#phone-box') && !event.target.closest('.shoe-box') && !event.target.closest('#shoe-details')) {
        document.getElementById('phone-box').style.display = 'none';
        document.getElementById('shoe-details').style.display = 'none';
    }
};
