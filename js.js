const FormKontak = document.getElementById("FormKontak");

if (FormKontak) {
    const PesanForm = document.getElementById("PesanForm");

function tampilkanPesan(teks, sukses) {
    PesanForm.textContent = teks;
    PesanForm.classList.remove("hidden", "text-red-300", "text-green-300");
    PesanForm.classList.add(sukses ? "text-green-300" : "text-red-300");
}

    FormKontak.addEventListener("submit", function (event) {
        event.preventDefault();

        const namaDepan = document.getElementById("NamaDepan").value.trim();
        const email = document.getElementById("EmailKontak").value.trim();
        const pesan = document.getElementById("PesanKontak").value.trim();

        if (namaDepan === "") {
            tampilkanPesan("Nama depan wajib diisi.", false);
        } else if (!email.includes("@") || !email.includes(".")) {
            tampilkanPesan("Format email tidak valid.", false);
        } else if (pesan.length < 10) {
            tampilkanPesan("Pesan minimal 10 karakter.", false);
        } else {
            tampilkanPesan("Terima kasih, " + namaDepan + "! Pesanmu sudah kami terima.", true);
            FormKontak.reset();
        }
    });
}
