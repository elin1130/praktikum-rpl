function login() {
    let nama = document.getElementById("nama").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    // VALIDASI
    if (nama === "" || password === "") {
        error.innerText = "Nama dan password harus diisi!";
    } 
    else if (password.length < 4) {
        error.innerText = "Password minimal 4 karakter!";
    }
    else {
        localStorage.setItem("nama", nama);
        window.location.href = "dashboard.html";
    }
}