 let input = prompt("Yoshingizni kiriting:");

if (input === null || isNaN(input) || input.trim() === "" || input <= 0) {
    alert("Raqamdan foydalan");
    window.location.href ="eror.html"
}
else if (input >= 18) {
    alert("xush kelibsiz");
    window.location.href = "welcome.html";
}

else {

    document.body.innerHTML = "<h1>yoshingniz yetarli emas🤬</h1>"
    alert("yoshingniz yetarli emas🤬");
    window.location.href ="http://www.google.com"
    document.body.style.textAlign = "center";
    document.body.style.marginTop = "50px";
    document.body.style.color ="white"
}
