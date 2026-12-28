export function initThemeToggle() {
    const buttons = document.querySelectorAll("[data-theme-toggle]");

    const syncButtons = () => {
        const theme = document.documentElement.dataset.theme || "dark";
        const nextTheme = theme === "dark" ? "light" : "dark";

        buttons.forEach((button) => {
            button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
            button.setAttribute("aria-label", `Ativar modo ${nextTheme === "dark" ? "escuro" : "claro"}`);
            button.title = `Ativar modo ${nextTheme === "dark" ? "escuro" : "claro"}`;

            const icon = button.querySelector("i");
            if (icon) {
                icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
            }
        });
    };

    buttons.forEach((button) => {
        if (button.dataset.themeBound === "true") return;
        button.dataset.themeBound = "true";
        button.addEventListener("click", () => {
            const current = document.documentElement.dataset.theme || "dark";
            const next = current === "dark" ? "light" : "dark";
            document.documentElement.dataset.theme = next;
            localStorage.setItem("lamp-theme", next);
            syncButtons();
            window.dispatchEvent(new CustomEvent("lamp-theme-change", { detail: { theme: next } }));
        });
    });

    syncButtons();
}

const savedTheme = (() => {
    try {
        return localStorage.getItem("lamp-theme");
    } catch {
        return null;
    }
})();

document.documentElement.dataset.theme = savedTheme === "light" ? "light" : "dark";
initThemeToggle();
