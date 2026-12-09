
// Navigate between pages

function goTo(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Login form

document.getElementById("loginForm").addEventListener(
    "submit", function(e) {
        e.preventDefault();
        goTo("welcome");
    }
);

// Registration form

document.getElementById("registerForm").addEventListener(
    "submit", function(e) {
        e.preventDefault();
        goTo("thank");
    }
);
