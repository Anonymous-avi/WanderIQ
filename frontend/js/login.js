async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  msg.innerText = "Logging in...";

  try {
    const res = await fetch("http://127.0.0.1:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      msg.innerText = data.msg || "Login failed";
      return;
    }

    localStorage.setItem("token", data.token);
    msg.style.color = "green";
    msg.innerText = "Login successful! Redirecting...";

setTimeout(() => {
  window.location.href = "dashboard.html";
}, 1000);


    // next step: dashboard
    // window.location.href = "dashboard.html";

  } catch (err) {
    msg.innerText = "Server error";
  }
}
