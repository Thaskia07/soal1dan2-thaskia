document.getElementById('registrationForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const message = document.getElementById('message');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        message.style.color = 'red';
        message.textContent = 'Email tidak valid.';
        return;
    }

    if (password.length < 8) {
        message.style.color = 'red';
        message.textContent = 'Password minimal 8 karakter.';
        return;
    }

    if (password !== confirmPassword) {
        message.style.color = 'red';
        message.textContent = 'Password tidak cocok.';
        return;
    }

    const res = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullname, email, password })
    });

    const data = await res.json();

    if (res.ok) {
        message.style.color = "green";
        message.textContent = "Pendaftaran Berhasil!";
        this.reset();
    } else {
        message.style.color = "red";
        message.textContent = data.message;
    }
});
