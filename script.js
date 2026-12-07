document.addEventListener("DOMContentLoaded", () => {
    const loginButton = document.getElementById("login-button");
    const closeWindowButton = document.getElementById("close-button");
    const welcomeScreen = document.getElementById("welcome-screen");
    const accountScreen = document.getElementById("account-screen");

    // Account and password stuff
    const accountListView = document.getElementById("account-list-view");
    const passwordView = document.getElementById("password-view");
    const drogoButton = document.getElementById("account-drogo");
    const backButton = document.getElementById("back-to-accounts");
    const windowTitle = document.querySelector(".window-title");
    const passwordInput = document.getElementById("drogo-password-input");
    const passwordError = document.getElementById("password-error");
    const sydneyButton = document.getElementById("account-sydney");
    const desktopScreen = document.getElementById(".desktop-on-screen")

    function resetAccountWindow() {
        passwordView.classList.remove("active");
        accountListView.style.display = "flex";
        windowTitle.textContent = "Select your account";
        passwordInput.value = "";
        passwordError.classList.remove("visible");
    }

    if (loginButton) {
        loginButton.addEventListener("click", () => {
            welcomeScreen.classList.add("fade-out");

            setTimeout(() => {
                welcomeScreen.style.display = "none";
                accountScreen.classList.add("active");
            }, 400);
        });
    }

    if (closeWindowButton) {
        closeWindowButton.addEventListener("click", () => {
            if (passwordView.classList.contains("active")) {
                resetAccountWindow();
            } else {
                accountScreen.classList.remove("active");
                resetAccountWindow();

                welcomeScreen.style.display = "flex";
                requestAnimationFrame(() => {
                    welcomeScreen.classList.remove("fade-out");
                });
            }
        });
    }

    if (sydneyButton){
        sydneyButton.addEventListener("click", () => {
            localStorage.setItem("novusUser", "Sydney");
            if (desktopScreen){
                desktopScreen.style.transition = "opacity 0.5s ease";
                desktopScreen.style.opacity = "0";
            }
            setTimeout(() => {
                window.location.href = "desktop.html";
            }, 400);
        });
    }

    if (drogoButton) {
        drogoButton.addEventListener("click", () => {
            accountListView.style.display = "none";
            passwordView.classList.add("active");
            windowTitle.textContent = "Enter Password";
            passwordError.classList.remove("visible");
            passwordInput.focus();
        });
    }

    if (backButton) {
        backButton.addEventListener("click", () => {
            resetAccountWindow();
        });
    }

    if (passwordView) {
        passwordView.addEventListener("submit", (e) => {
            e.preventDefault();
            const enteredPassword = passwordInput.value;

            if (enteredPassword === "leviathan" || enteredPassword === "Leviathan" || enteredPassword === "LEVIATHAN") {
                passwordError.classList.remove("visible");
                alert("Welcome back, Drogo!");
            } else {
                passwordError.classList.add("visible");
                passwordInput.value = "";
                passwordInput.focus();
            }
        });
    }
});