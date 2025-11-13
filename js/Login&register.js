//===================================== cookies =====================================
function setCookie(name, key) {
    var date = new Date();
    date.setDate(date.getDate() + 3);
    document.cookie = `${name}=${key}; expires=${date}`;
}

function getCookie(name) {
    var cookies = document.cookie.split("; ");
    for (var cookie of cookies) {
        var [key, value] = cookie.split("=");
        if (key === name) return value;
    }
    return null;
}

//=============== SIGN UP FORM =======================================
document.getElementById("signup").addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("text").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var password = document.getElementById("password").value.trim();

    var regName = /^[A-Za-z]{3,}\s[A-Za-z]{3,}$/;
    var regEmail = /^[a-zA-Z0-9._%+-]{5,}@[a-z]+\.(com)$/;
    var regPhone = /^01[0-9]{9}$/;
    var regPass = /^[A-Za-z0-9!@#$%^&*+=\-/.,]{6,}$/;

    if (!regName.test(name)) 
        { alert("Invalid name! Enter at least two words, each with at least 3 letters."); return; }
    if (!regEmail.test(email)) 
        { alert("Invalid email format! Please enter a valid email."); return; }
    if (!regPhone.test(phone)) 
        { alert("Phone number must start with 01 and be exactly 11 digits."); return; }
    if (!regPass.test(password)) 
        { alert("Invalid password! It must be at least 6 characters long."); return; }

 
    var users = JSON.parse(localStorage.getItem("users")) || [];

    var exists = users.find(u => u.email === email);
    if (exists) {
        alert("This email is already registered. Please login instead.");
        window.location.href = "../Login&register.html";
        return;
    }

   
    users.push({ name, email, phone, password });
    localStorage.setItem("users", JSON.stringify(users));

   
    setCookie("name", name);
    setCookie("email", email);
    setCookie("phone", phone);
    setCookie("pass", password);

    // set current user
    localStorage.setItem("currentUser", email);


    localStorage.setItem("cart_" + email, JSON.stringify([])); // cart_ahmed@gmail.com , from array to tring

    alert("Sign-up successful! Data saved.");
});

//=============== PHONE INPUT =================
document.getElementById("phone").addEventListener("keypress", function (event) {
    var regDigit = /[0-9]/;
    var input = event.target;

    if (!regDigit.test(event.key)) {
        event.preventDefault();
        return;
    }

    if (input.value.length >= 11) {
        event.preventDefault();
    }
});

//=============== LOGIN FORM =======================================
document.getElementById("login").addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("emaillogin").value.trim();
    var password = document.getElementById("passlogin").value.trim();

    var regEmail = /^[a-zA-Z0-9._%+-]{5,}@[a-z]+\.(com)$/;
    var regPass = /^[A-Za-z0-9!@#$%^&*+=\-/.,]{6,}$/;

    if (!regEmail.test(email)) 
        { alert("Invalid email format!"); return; }
    if (!regPass.test(password)) 
        { alert("Invalid password! Must be at least 6 characters."); return; }

    var users = JSON.parse(localStorage.getItem("users")) || [];
    var user = users.find(u => u.email === email && u.password === password);

    if (user) {
        alert("Login successful! Welcome back " + user.name);

        // set current user
        localStorage.setItem("currentUser", email);

       
        if (!localStorage.getItem("cart_" + email)) {
            localStorage.setItem("cart_" + email, JSON.stringify([]));
        }

        window.location.href = "./Home.html";
    } else {
        alert("Invalid email or password. Please try again.");
    }
});
