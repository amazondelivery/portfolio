if (localStorage.getItem('fancy') === null) {
    localStorage.setItem('fancy', 'false');
}

if (localStorage.getItem('fancy') === "true") {
    document.getElementById("pagestyle").href = "fancystyle.css";
} else {
    document.getElementById("pagestyle").href = "style.css";
}

document.getElementById("buttonBottom").onclick = function() {
    let fancy = (localStorage.getItem('fancy') === "true");
    if (fancy) {
        document.getElementById("pagestyle").href = "style.css";
        localStorage.setItem('fancy', "false");
    } else {
        document.getElementById("pagestyle").href = "fancystyle.css";
        localStorage.setItem('fancy', 'true');
    }
};