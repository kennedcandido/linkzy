/* Config */
const useGithubAvatar = false; // true = GitHub avatar | false = local image
const githubUsername = "kennedcandido";
const localImagePath = "assets/images/profile.jpg";

/* Profile picture */
const profilePicture = document.getElementById("profile-picture");

if (profilePicture) {
    profilePicture.src = useGithubAvatar
        ? `https://github.com/${githubUsername}.png`
        : localImagePath;
}

/* Subtle Interactive Tilt Effect for Desktop Devices */
const container = document.querySelector(".container");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (container && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    let rafId = null;

    container.addEventListener("mouseenter", () => {
        container.classList.add("is-tilting");
    });

    container.addEventListener("mousemove", (e) => {
        if (rafId) return;

        rafId = window.requestAnimationFrame(() => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const rotateX = (-y / rect.height) * 6;
            const rotateY = (x / rect.width) * 6;
            container.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
            rafId = null;
        });
    });

    container.addEventListener("mouseleave", () => {
        if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
        }
        container.classList.remove("is-tilting");
        container.style.transform = "";
    });
}

/* Copy email to clipboard */
document.querySelectorAll(".copy-btn").forEach((btn) => {
    let resetTimer = null;

    btn.addEventListener("click", async () => {
        const value = btn.dataset.copy;
        if (!value || !navigator.clipboard) return;

        try {
            await navigator.clipboard.writeText(value);
            btn.classList.add("is-copied");
            btn.setAttribute("aria-label", "Email copied");

            if (resetTimer) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
                btn.classList.remove("is-copied");
                btn.setAttribute("aria-label", "Copy email address");
            }, 2000);
        } catch {
            // Clipboard access denied or unavailable
        }
    });
});
