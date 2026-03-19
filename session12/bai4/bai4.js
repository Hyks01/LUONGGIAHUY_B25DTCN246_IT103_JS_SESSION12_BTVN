let courses = [
    { id: 1, name: "JavaScript cơ bản", instructor: "Thầy Nam", students: [] },
    { id: 2, name: "HTML & CSS", instructor: "Cô Lan", students: [] },
    { id: 3, name: "ReactJS", instructor: "Thầy Hùng", students: [] }
];

let users = [
    { id: 1, name: "Nguyễn Văn A", registeredCourses: [] },
    { id: 2, name: "Trần Thị B", registeredCourses: [] }
];

function addCourse() {
    let name = prompt("Tên khóa học:");
    if (!name) return;
    let instructor = prompt("Giáo viên dạy:");
    if (!instructor) return;
    let newId = courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1;
    courses.push({ id: newId, name, instructor, students: [] });
    alert(`Đã thêm khóa học "${name}"!`);
}

function searchCourse() {
    let keyword = prompt("Nhập tên khóa học cần tìm:");
    if (!keyword) return;
    let results = courses.filter(c => c.name.toLowerCase().includes(keyword.toLowerCase()));
    if (results.length === 0) {
        alert("Không tìm thấy khóa học!");
        return;
    }
    let result = "===== KẾT QUẢ TÌM KIẾM =====\n";
    for (let c of results) {
        result += `ID: ${c.id} | ${c.name} | GV: ${c.instructor} | Học viên: ${c.students.length}\n`;
    }
    alert(result);
}

function deleteCourse() {
    let id = parseInt(prompt("Nhập ID khóa học cần xóa:"));
    let index = courses.findIndex(c => c.id === id);
    if (index === -1) {
        alert("Không tìm thấy khóa học!");
        return;
    }
    courses.splice(index, 1);
    for (let user of users) {
        user.registeredCourses = user.registeredCourses.filter(cid => cid !== id);
    }
    alert("Đã xóa khóa học và cập nhật danh sách người dùng!");
}

function manageCourses() {
    while (true) {
        let choice = prompt(
            "===== QUẢN LÝ KHÓA HỌC =====\n" +
            "a. Thêm khóa học\n" +
            "b. Tìm kiếm khóa học theo tên\n" +
            "c. Xóa khóa học\n" +
            "d. Thoát\n" +
            "Nhập lựa chọn:"
        );
        if (choice === "a") addCourse();
        else if (choice === "b") searchCourse();
        else if (choice === "c") deleteCourse();
        else if (choice === "d") break;
        else alert("Lựa chọn không hợp lệ!");
    }
}

function addUser() {
    let name = prompt("Tên người dùng:");
    if (!name) return;
    let newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    users.push({ id: newId, name, registeredCourses: [] });
    alert(`Đã thêm người dùng "${name}"!`);
}

function registerCourse() {
    let userId = parseInt(prompt("Nhập ID người dùng:"));
    let user = users.find(u => u.id === userId);
    if (!user) {
        alert("Không tìm thấy người dùng!");
        return;
    }
    let courseList = "===== DANH SÁCH KHÓA HỌC =====\n";
    for (let c of courses) {
        courseList += `ID: ${c.id} | ${c.name} | GV: ${c.instructor}\n`;
    }
    let courseId = parseInt(prompt(courseList + "Nhập ID khóa học muốn đăng ký:"));
    let course = courses.find(c => c.id === courseId);
    if (!course) {
        alert("Không tìm thấy khóa học!");
        return;
    }
    if (user.registeredCourses.includes(courseId)) {
        alert("Người dùng đã đăng ký khóa học này rồi!");
        return;
    }
    user.registeredCourses.push(courseId);
    course.students.push(userId);
    alert(`Đã đăng ký "${course.name}" cho "${user.name}"!`);
}

function cancelCourse() {
    let userId = parseInt(prompt("Nhập ID người dùng:"));
    let user = users.find(u => u.id === userId);
    if (!user) {
        alert("Không tìm thấy người dùng!");
        return;
    }
    if (user.registeredCourses.length === 0) {
        alert("Người dùng chưa đăng ký khóa học nào!");
        return;
    }
    let courseList = "===== KHÓA HỌC ĐÃ ĐĂNG KÝ =====\n";
    for (let cid of user.registeredCourses) {
        let course = courses.find(c => c.id === cid);
        if (course) courseList += `ID: ${course.id} | ${course.name}\n`;
    }
    let courseId = parseInt(prompt(courseList + "Nhập ID khóa học muốn hủy:"));
    if (!user.registeredCourses.includes(courseId)) {
        alert("Người dùng chưa đăng ký khóa học này!");
        return;
    }
    user.registeredCourses = user.registeredCourses.filter(cid => cid !== courseId);
    let course = courses.find(c => c.id === courseId);
    if (course) course.students = course.students.filter(sid => sid !== userId);
    alert("Đã hủy đăng ký khóa học!");
}

function showUserCourses() {
    let userId = parseInt(prompt("Nhập ID người dùng:"));
    let user = users.find(u => u.id === userId);
    if (!user) {
        alert("Không tìm thấy người dùng!");
        return;
    }
    if (user.registeredCourses.length === 0) {
        alert(`"${user.name}" chưa đăng ký khóa học nào!`);
        return;
    }
    let result = `===== KHÓA HỌC CỦA "${user.name}" =====\n`;
    for (let cid of user.registeredCourses) {
        let course = courses.find(c => c.id === cid);
        if (course) result += `ID: ${course.id} | ${course.name} | GV: ${course.instructor}\n`;
    }
    alert(result);
}

function manageUsers() {
    while (true) {
        let choice = prompt(
            "===== QUẢN LÝ NGƯỜI DÙNG =====\n" +
            "a. Thêm người dùng mới\n" +
            "b. Đăng ký khóa học\n" +
            "c. Hủy đăng ký khóa học\n" +
            "d. Hiển thị danh sách khóa học của người dùng\n" +
            "e. Thoát\n" +
            "Nhập lựa chọn:"
        );
        if (choice === "a") addUser();
        else if (choice === "b") registerCourse();
        else if (choice === "c") cancelCourse();
        else if (choice === "d") showUserCourses();
        else if (choice === "e") break;
        else alert("Lựa chọn không hợp lệ!");
    }
}

function main() {
    while (true) {
        let choice = prompt(
            "===== QUẢN LÝ KHÓA HỌC VÀ NGƯỜI DÙNG =====\n" +
            "1. Quản lý khóa học\n" +
            "2. Quản lý người dùng\n" +
            "3. Thoát\n" +
            "Nhập lựa chọn:"
        );
        if (choice === "1") manageCourses();
        else if (choice === "2") manageUsers();
        else if (choice === "3") { alert("Cảm ơn, tạm biệt!"); break; }
        else alert("Lựa chọn không hợp lệ!");
    }
}

main();