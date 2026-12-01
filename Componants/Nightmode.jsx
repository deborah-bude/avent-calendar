"use client";
import { useLayoutEffect } from "react";

function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
}

export default function NightModeToggle() {
    useLayoutEffect(() => {
        let theme = null;
        try {
            theme = localStorage.getItem("theme");
        } catch { }
        if (theme !== "light" && theme !== "dark") {
            theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        }
        applyTheme(theme);
    }, []);

    function toggle() {
        const next = getTheme() === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
            localStorage.setItem("theme", next);
        } catch { }
    }

    // Les deux icônes sont rendues et le CSS (variante dark:) choisit laquelle afficher,
    // ce qui évite tout décalage entre le rendu serveur et le navigateur.
    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Changer de mode jour / nuit"
            title="Changer de mode jour / nuit"
            className="night-mode-toggle fixed right-4 top-4 z-40 flex h-10 w-10 sm:h-12 sm:w-12 cursor-pointer items-center justify-center rounded-full border-2 border-secondary bg-background-one text-xl sm:text-2xl shadow-md transition-colors hover:bg-primary dark:border-secondary-dark dark:bg-caseCalendar-one-dark dark:hover:bg-primary-dark"
        >
            <span className="dark:hidden" aria-hidden="true">☀️</span>
            <span className="hidden dark:inline" aria-hidden="true">🌙</span>
        </button>
    );
}
