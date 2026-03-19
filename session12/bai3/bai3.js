let phones = [
    { id: 1, name: "Samsung Galaxy S24", price: 22000000, quantity: 10, company: "Samsung" },
    { id: 2, name: "Samsung Galaxy A55", price: 10000000, quantity: 15, company: "Samsung" },
    { id: 3, name: "iPhone 15 Pro", price: 30000000, quantity: 8, company: "Apple" },
    { id: 4, name: "iPhone 14", price: 20000000, quantity: 5, company: "Apple" },
    { id: 5, name: "Xiaomi 14", price: 18000000, quantity: 12, company: "Xiaomi" },
    { id: 6, name: "Xiaomi Redmi Note 13", price: 7000000, quantity: 20, company: "Xiaomi" }
];

let cart = [];

function displayByCompany() {
    let companies = [...new Set(phones.map(p => p.company))];
    let result = "===== DANH SÁCH ĐIỆN THOẠI THEO HÃNG =====\n";
    for (let company of companies) {
        result += `\n[${company}]\n`;
        let items = phones.filter(p => p.company === company);
        for (let p of items) {
            result += `  ID: ${p.id} | ${p.name} | ${p.price.toLocaleString()}đ | Còn: ${p.quantity}\n`;
        }
    }
    alert(result);
}

function addPhone() {
    let name = prompt("Tên điện thoại:");
    if (!name) return;
    let price = parseInt(prompt("Giá tiền:"));
    let quantity = parseInt(prompt("Số lượng:"));
    let company = prompt("Hãng điện thoại:");
    if (!name || isNaN(price) || isNaN(quantity) || !company) {
        alert("Thông tin không hợp lệ!");
        return;
    }
    let newId = phones.length > 0 ? Math.max(...phones.map(p => p.id)) + 1 : 1;
    phones.push({ id: newId, name, price, quantity, company });
    alert(`Đã thêm "${name}" vào cửa hàng!`);
}

function searchPhone() {
    let keyword = prompt("Nhập tên hoặc ID điện thoại cần tìm:");
    if (!keyword) return;
    let results = phones.filter(p =>
        p.name.toLowerCase().includes(keyword.toLowerCase()) ||
        p.id === parseInt(keyword)
    );
    if (results.length === 0) {
        alert("Không tìm thấy điện thoại!");
        return;
    }
    let result = "===== KẾT QUẢ TÌM KIẾM =====\n";
    for (let p of results) {
        result += `ID: ${p.id} | ${p.name} | ${p.price.toLocaleString()}đ | Còn: ${p.quantity} | ${p.company}\n`;
    }
    alert(result);
}

function buyPhone() {
    let id = parseInt(prompt("Nhập ID điện thoại muốn mua:"));
    let phone = phones.find(p => p.id === id);
    if (!phone) {
        alert("Điện thoại không có trong cửa hàng!");
        return;
    }
    if (phone.quantity === 0) {
        alert("Điện thoại đã hết hàng!");
        return;
    }
    let qty = parseInt(prompt(`Số lượng muốn mua (còn ${phone.quantity}):`));
    if (isNaN(qty) || qty <= 0) {
        alert("Số lượng không hợp lệ!");
        return;
    }
    if (qty > phone.quantity) {
        alert("Số lượng trong cửa hàng không đủ!");
        return;
    }
    phone.quantity -= qty;
    let cartItem = cart.find(c => c.id === id);
    if (cartItem) {
        cartItem.quantity += qty;
    } else {
        cart.push({ id: phone.id, name: phone.name, price: phone.price, quantity: qty });
    }
    alert(`Đã thêm ${qty} "${phone.name}" vào giỏ hàng!`);
}

function checkout() {
    if (cart.length === 0) {
        alert("Giỏ hàng trống!");
        return;
    }
    let result = "===== THANH TOÁN =====\n";
    let total = 0;
    for (let item of cart) {
        let subtotal = item.price * item.quantity;
        total += subtotal;
        result += `${item.name} x${item.quantity} = ${subtotal.toLocaleString()}đ\n`;
    }
    result += `\nTổng tiền: ${total.toLocaleString()}đ\n\nThanh toán thành công!`;
    alert(result);
    cart = [];
}

function sortPhones() {
    let order = prompt("Sắp xếp điện thoại theo giá:\n1. Tăng dần\n2. Giảm dần\nNhập lựa chọn:");
    if (order === "1") {
        phones.sort((a, b) => a.price - b.price);
        alert("Đã sắp xếp điện thoại theo giá tăng dần!");
    } else if (order === "2") {
        phones.sort((a, b) => b.price - a.price);
        alert("Đã sắp xếp điện thoại theo giá giảm dần!");
    } else {
        alert("Lựa chọn không hợp lệ!");
    }
}

function showTotalValue() {
    let total = phones.reduce((sum, p) => sum + p.price * p.quantity, 0);
    alert(`Tổng số tiền của các điện thoại trong kho: ${total.toLocaleString()}đ`);
}

function showQuantityByCompany() {
    let companies = [...new Set(phones.map(p => p.company))];
    let result = "===== SỐ LƯỢNG THEO HÃNG =====\n";
    for (let company of companies) {
        let total = phones.filter(p => p.company === company).reduce((sum, p) => sum + p.quantity, 0);
        result += `${company} - ${total}\n`;
    }
    alert(result);
}

function main() {
    while (true) {
        let choice = prompt(
            "===== QUẢN LÝ CỬA HÀNG ĐIỆN THOẠI =====\n" +
            "1. Hiển thị điện thoại theo hãng\n" +
            "2. Thêm điện thoại mới\n" +
            "3. Tìm kiếm điện thoại theo tên hoặc ID\n" +
            "4. Mua điện thoại\n" +
            "5. Thanh toán giỏ hàng\n" +
            "6. Sắp xếp điện thoại theo giá\n" +
            "7. Tổng số tiền điện thoại trong kho\n" +
            "8. Tổng số lượng theo từng hãng\n" +
            "9. Thoát\n" +
            "Nhập lựa chọn:"
        );
        if (choice === "1") displayByCompany();
        else if (choice === "2") addPhone();
        else if (choice === "3") searchPhone();
        else if (choice === "4") buyPhone();
        else if (choice === "5") checkout();
        else if (choice === "6") sortPhones();
        else if (choice === "7") showTotalValue();
        else if (choice === "8") showQuantityByCompany();
        else if (choice === "9") { alert("Cảm ơn, tạm biệt!"); break; }
        else alert("Lựa chọn không hợp lệ!");
    }
}

main();