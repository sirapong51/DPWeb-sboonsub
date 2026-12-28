// เก็บรายการเมนูเป็น array ของ object (ชื่อ, หมวด, ราคา)
const menus = [
    { name: "Double Smash Beef", category: "beef", price: 229 },
    { name: "Cheese Beef Burger", category: "beef", price: 199 },
    { name: "Crispy Chicken Burger", category: "chicken", price: 179 }
];

// เก็บของที่ลูกค้ากดเพิ่มลงตะกร้า
let cart = [];

// แสดงการ์ดเมนูบนหน้าเว็บ (รับหมวดหมู่เข้ามาเพื่อกรอง)
function filterMenu(category) {
    const box = document.getElementById("menu-list");
    box.innerHTML = "";

    for (let i = 0; i < menus.length; i++) {
        const item = menus[i];
        // ถ้าไม่ได้เลือก all และหมวดไม่ตรง ให้ข้าม
        if (category !== "all" && item.category !== category) {
            continue;
        }
        box.innerHTML += `
            <div class="card">
                <h3>${item.name}</h3>
                <p>${item.price} บาท</p>
                <button type="button" onclick="addToCart(${i})">เพิ่มลงตะกร้า</button>
            </div>
        `;
    }
}

// เพิ่มเมนูเข้าตะกร้า แล้วคำนวณยอดรวมใหม่
function addToCart(index) {
    cart.push(menus[index]);
    renderCart();
}

function renderCart() {
    const list = document.getElementById("cart-list");
    const totalEl = document.getElementById("cart-total");
    let total = 0;

    list.innerHTML = "";
    for (let i = 0; i < cart.length; i++) {
        list.innerHTML += `<li>${cart[i].name} - ${cart[i].price} บาท</li>`;
        total += cart[i].price;
    }
    totalEl.textContent = total;
}

// สลับโหมดมืด/สว่างโดย toggle คลาส light ที่ body
document.getElementById("theme-btn").addEventListener("click", function () {
    document.body.classList.toggle("light");
    this.textContent = document.body.classList.contains("light") ? "โหมดมืด" : "โหมดสว่าง";
});

// โหลดเมนูทั้งหมดตอนเปิดเว็บครั้งแรก
filterMenu("all");