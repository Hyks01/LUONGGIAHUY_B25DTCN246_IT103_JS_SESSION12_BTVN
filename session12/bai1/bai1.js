let products = [
    { id: 1, name: "mèn mén", price: 20000, quantity: 20, category: "món ăn dân tộc Mông" },
    { id: 2, name: "mút", price: 80000, quantity: 21, category: "món ăn dân tộc Kinh" },
    { id: 3, name: "cơm lam", price: 40000, quantity: 15, category: "món ăn dân tộc Mông" },
    { id: 4, name: "bánh đậu xanh", price: 60000, quantity: 30, category: "món ăn dân tộc Kinh" }
];

let cart = [];

function displayProducts() {
    let categories = [...new Set(products.map(p => p.category))];
    let result = "===== DANH SÁCH SẢN PHẨM =====\n";
    for (let cat of categories) {
        result += `\n[${cat}]\n`;
        let items = products.filter(p => p.category === cat);
        for (let p of items) {
            result += `  ID: ${p.id} | ${p.name} | ${p.price.toLocaleString()}đ | Còn: ${p.quantity}\n`;
        }
    }
    alert(result);
}

function buyProduct() {
    let id = parseInt(prompt("Nhập ID sản phẩm muốn mua:"));
    let product = products.find(p => p.id === id);
    if (!product) {
        alert("Sản phẩm không có trong cửa hàng!");
        return;
    }
    if (product.quantity === 0) {
        alert("Sản phẩm đã hết hàng!");
        return;
    }
    let qty = parseInt(prompt(`Số lượng muốn mua (còn ${product.quantity}):`));
    if (isNaN(qty) || qty <= 0) {
        alert("Số lượng không hợp lệ!");
        return;
    }
    if (qty > product.quantity) {
        alert("Số lượng trong cửa hàng không đủ!");
        return;
    }
    product.quantity -= qty;
    let cartItem = cart.find(c => c.id === id);
    if (cartItem) {
        cartItem.quantity += qty;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, quantity: qty });
    }
    alert(`Đã thêm ${qty} "${product.name}" vào giỏ hàng!`);
}

function sortCart() {
    if (cart.length === 0) {
        alert("Giỏ hàng trống!");
        return;
    }
    let order = prompt("Sắp xếp theo giá:\n1. Tăng dần\n2. Giảm dần\nNhập lựa chọn:");
    if (order === "1") {
        cart.sort((a, b) => a.price - b.price);
        alert("Đã sắp xếp giỏ hàng theo giá tăng dần!");
    } else if (order === "2") {
        cart.sort((a, b) => b.price - a.price);
        alert("Đã sắp xếp giỏ hàng theo giá giảm dần!");
    } else {
        alert("Lựa chọn không hợp lệ!");
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Giỏ hàng trống!");
        return;
    }
    let result = "===== GIỎ HÀNG =====\n";
    let total = 0;
    for (let item of cart) {
        let subtotal = item.price * item.quantity;
        total += subtotal;
        result += `${item.name} x${item.quantity} = ${subtotal.toLocaleString()}đ\n`;
    }
    result += `\nTổng tiền thanh toán: ${total.toLocaleString()}đ`;
    alert(result);
}

function main() {
    while (true) {
        let choice = prompt(
            "===== CỬA HÀNG =====\n" +
            "1. Hiển thị sản phẩm theo danh mục\n" +
            "2. Chọn sản phẩm để mua\n" +
            "3. Sắp xếp giỏ hàng theo giá\n" +
            "4. Tính tiền thanh toán\n" +
            "5. Thoát\n" +
            "Nhập lựa chọn:"
        );
        if (choice === "1") displayProducts();
        else if (choice === "2") buyProduct();
        else if (choice === "3") sortCart();
        else if (choice === "4") checkout();
        else if (choice === "5") { alert("Cảm ơn, tạm biệt!"); break; }
        else alert("Lựa chọn không hợp lệ!");
    }
}

main();