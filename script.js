/* I want to hijack the right click function so i can

1. Use my own icon for the right click and
2. Have a nice chill little right click menu that can unlock some more
    site functionality
*/
if (localStorage.getItem('fancy') === null) {
    localStorage.setItem('fancy', 'false');
}

if (localStorage.getItem('fancy') === "true") {
    document.getElementById("pagestyle").href = "fancystyle.css";
} else {
    document.getElementById("pagestyle").href = "style.css";
}

let rightClick = document.getElementById("rightClickContainer"); 
rightClick.style.display = "none";

let Xbutton = document.getElementById("X");
Xbutton.addEventListener("click", (event) => {
    if (localStorage.getItem("fancy") === "true") {
        return;
    }

    rightClick.style.display = "none";
    document.body.style.cursor = 'url("assets/normal_select.cur"), auto';
});

/* Credits to 
https://developer.mozilla.org/en-US/docs/Web/API/Element/contextmenu_event */
document.addEventListener("contextmenu", (event) => {

    if (localStorage.getItem("fancy") === "true") {
        return;
    }

    // This basically prevents the "default" event from happening which stops it from opening the system ui right click menu
    event.preventDefault();

    // changes the cursor 
    document.body.style.cursor = 'url("assets/help_select.cur"), auto';

    //make it so the div appears exactly where the user clicked
    // Credits to https://www.kirupa.com/snippets/move_element_to_click_position.htm
    rightClick.style.left = `${window.scrollX + event.clientX + 2}px`;
    rightClick.style.top = `${window.scrollY + event.clientY + 0}px`;
    rightClick.style.display = "block";
});

document.getElementById("profileIcon").onclick = function() {
    if (localStorage.getItem("fancy") === "true") {
        return;
    }
    document.getElementById("textBox").style.display = "inline";
}; 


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

