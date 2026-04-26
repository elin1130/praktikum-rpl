// LOGIN
function login() {
    let nama = document.getElementById("nama").value;

    if (nama === "") {
        alert("Nama tidak boleh kosong!");
    } else {
        localStorage.setItem("nama", nama);
        window.location.href = "dashboard.html";
    }
}

// TAMPILKAN NAMA DI DASHBOARD
window.onload = function () {
    let nama = localStorage.getItem("nama");

    if (nama) {
        document.getElementById("welcome").innerText = "Selamat datang, " + nama;
    }
}

// HITUNG TOTAL BELANJA
function hitungTotal() {
    let nasi = document.getElementById("nasi").value * 15000;
    let mie = document.getElementById("mie").value * 12000;
    let teh = document.getElementById("teh").value * 5000;

    let total = nasi + mie + teh;

    document.getElementById("total").innerText = "Total: Rp " + total;
}