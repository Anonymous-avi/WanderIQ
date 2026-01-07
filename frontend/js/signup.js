async function signup() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  msg.innerText = "Signing up...";

  try {
    const res = await fetch("http://127.0.0.1:5000/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      msg.innerText = data.msg || "Signup failed";
      return;
    }

    localStorage.setItem("token", data.token);
   msg.style.color = "green";
msg.innerText = "Signup successful! Redirecting...";

setTimeout(() => {
  window.location.href = "login.html";
}, 1500);


    // later redirect
    // window.location.href = "login.html";

  } catch (err) {
    msg.innerText = "Server error";
  }
}
