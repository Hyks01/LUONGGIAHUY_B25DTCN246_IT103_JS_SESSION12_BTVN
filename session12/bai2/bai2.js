let books = [
    { id: 1, name: "Lập trình JavaScript", price: 150000, quantity: 10, category: "Công nghệ" },
    { id: 2, name: "Harry Potter", price: 120000, quantity: 5, category: "Văn học" },
    { id: 3, name: "Đắc nhân tâm", price: 80000, quantity: 8, category: "Kỹ năng sống" },
    { id: 4, name: "Clean Code", price: 200000, quantity: 3, category: "Công nghệ" },
    { id: 5, name: "Nhà giả kim", price: 90000, quantity: 12, category: "Văn học" }
];

let cart = [];

function displayByCategory() {
    let categories = [...new Set(books.map(b => b.category))];
    let catList = "===== THỂ LOẠI =====\n";
    categories.forEach((cat, i) => catList += `${i + 1}. ${cat}\n`);
    let choice = parseInt(prompt(catList + "Chọn thể loại:"));
    if (isNaN(choice) || choice < 1 || choice > categories.length) {
        alert("Lựa chọn không hợp lệ!");
        return;
    }
    let selectedCat = categories[choice - 1];
    let items = books.filter(b => b.category === selectedCat);
    let result = `===== SÁCH: ${selectedCat} =====\n`;
    for (let b of items) {
        result += `ID: ${b.id} | ${b.name} | ${b.price.toLocaleString()}đ | Còn: ${b.quantity}\n`;
    }
    alert(result);
}

function addBook() {
    let name = prompt("Tên sách:");
    if (!name) return;
    let price = parseInt(prompt("Giá sách:"));
    let quantity = parseInt(prompt("Số lượng:"));
    let category = prompt("Thể loại:");
    if (!name || isNaN(price) || isNaN(quantity) || !category) {
        alert("Thông tin không hợp lệ!");
        return;
    }
    let newId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
    books.push({ id: newId, name, price, quantity, category });
    alert(`Đã thêm sách "${name}" vào kho!`);
}

function searchBook() {
    let keyword = prompt("Nhập tên hoặc ID sách cần tìm:");
    if (!keyword) return;
    let results = books.filter(b =>
        b.name.toLowerCase().includes(keyword.toLowerCase()) ||
        b.id === parseInt(keyword)
    );
    if (results.length === 0) {
        alert("Không tìm thấy sách!");
        return;
    }
    let result = "===== KẾT QUẢ TÌM KIẾM =====\n";
    for (let b of results) {
        result += `ID: ${b.id} | ${b.name} | ${b.price.toLocaleString()}đ | Còn: ${b.quantity} | ${b.category}\n`;
    }
    alert(result);
}

function buyBook() {
    let id = parseInt(prompt("Nhập ID sách muốn mua:"));
    let book = books.find(b => b.id === id);
    if (!book) {
        alert("Sách không có trong kho!");
        return;
    }
    if (book.quantity === 0) {
        alert("Sách đã hết hàng!");
        return;
    }
    let qty = parseInt(prompt(`Số lượng muốn mua (còn ${book.quantity}):`));
    if (isNaN(qty) || qty <= 0) {
        alert("Số lượng không hợp lệ!");
        return;
    }
    if (qty > book.quantity) {
        alert("Số lượng trong kho không đủ!");
        return;
    }
    book.quantity -= qty;
    let cartItem = cart.find(c => c.id === id);
    if (cartItem) {
        cartItem.quantity += qty;
    } else {
        cart.push({ id: book.id, name: book.name, price: book.price, quantity: qty });
    }
    alert(`Đã thêm ${qty} cuốn "${book.name}" vào giỏ hàng!`);
}

function sortBooks() {
    let order = prompt("Sắp xếp sách theo giá:\n1. Tăng dần\n2. Giảm dần\nNhập lựa chọn:");
    if (order === "1") {
        books.sort((a, b) => a.price - b.price);
        alert("Đã sắp xếp sách theo giá tăng dần!");
    } else if (order === "2") {
        books.sort((a, b) => b.price - a.price);
        alert("Đã sắp xếp sách theo giá giảm dần!");
    } else {
        alert("Lựa chọn không hợp lệ!");
    }
}

function showCart() {
    if (cart.length === 0) {
        alert("Giỏ hàng trống!");
        return;
    }
    let result = "===== GIỎ HÀNG =====\n";
    let totalQty = 0;
    let totalMoney = 0;
    for (let item of cart) {
        let subtotal = item.price * item.quantity;
        totalQty += item.quantity;
        totalMoney += subtotal;
        result += `${item.name} x${item.quantity} = ${subtotal.toLocaleString()}đ\n`;
    }
    result += `\nTổng số lượng sách đã mua: ${totalQty}`;
    result += `\nTổng tiền thanh toán: ${totalMoney.toLocaleString()}đ`;
    alert(result);
}

function showTotalStock() {
    let total = books.reduce((sum, b) => sum + b.quantity, 0);
    alert(`Tổng số lượng sách trong kho: ${total}`);
}

function main() {
    while (true) {
        let choice = prompt(
            "===== QUẢN LÝ KHO SÁCH =====\n" +
            "1. Hiển thị sách theo thể loại\n" +
            "2. Thêm sách mới vào kho\n" +
            "3. Tìm kiếm sách theo tên hoặc ID\n" +
            "4. Mua sách\n" +
            "5. Sắp xếp sách theo giá\n" +
            "6. Tổng số lượng và tiền trong giỏ hàng\n" +
            "7. Tổng số lượng sách trong kho\n" +
            "8. Thoát\n" +
            "Nhập lựa chọn:"
        );
        if (choice === "1") displayByCategory();
        else if (choice === "2") addBook();
        else if (choice === "3") searchBook();
        else if (choice === "4") buyBook();
        else if (choice === "5") sortBooks();
        else if (choice === "6") showCart();
        else if (choice === "7") showTotalStock();
        else if (choice === "8") { alert("Cảm ơn, tạm biệt!"); break; }
        else alert("Lựa chọn không hợp lệ!");
    }
}

main();