// =========================================================
// EVENTIFY - APP.JS
// General application functionality
// =========================================================


// =========================================================
// START EVENTIFY
// =========================================================

function startEventify() {

    const landingPage =
        document.getElementById("landingPage");

    const mainApplication =
        document.getElementById("mainApplication");


    if (!landingPage || !mainApplication) {

        console.error(
            "Eventify: Landing page or main application not found."
        );

        return;
    }


    // Fade out landing page
    landingPage.style.transition =
        "opacity 0.35s ease, transform 0.35s ease";

    landingPage.style.opacity = "0";
    landingPage.style.transform = "scale(0.98)";


    setTimeout(() => {

        // Hide landing page
        landingPage.classList.add("hidden");


        // Show main application
        mainApplication.classList.remove("hidden");


        // Reset landing page styles
        landingPage.style.opacity = "";
        landingPage.style.transform = "";


        // Open dashboard
        showPage("dashboard");


        // Make sure page starts at top
        window.scrollTo({
            top: 0,
            behavior: "instant"
        });


    }, 350);

}

// =========================================================
// PAGE CONFIGURATION
// =========================================================

const pageConfig = {
    dashboard: {
        title: "Dashboard",
        element: "dashboardPage"
    },

    events: {
        title: "My Events",
        element: "eventsPage"
    },

    budget: {
        title: "Budget",
        element: "budgetPage"
    },

    tasks: {
        title: "Tasks",
        element: "tasksPage"
    },

    polls: {
        title: "Polls",
        element: "pollsPage"
    },

    settings: {
        title: "Settings",
        element: "settingsPage"
    }
};


// =========================================================
// PAGE NAVIGATION
// =========================================================

function showPage(pageName, clickedButton = null) {

    const page = pageConfig[pageName];

    if (!page) {
        console.warn(`Page "${pageName}" does not exist.`);
        return;
    }


    // Hide every page
    document
        .querySelectorAll(".page-section")
        .forEach(section => {

            section.classList.add("hidden");

        });


    // Show selected page
    const selectedPage =
        document.getElementById(page.element);

    if (selectedPage) {

        selectedPage.classList.remove("hidden");

    }


    // Update header title
    const pageTitle =
        document.getElementById("pageTitle");

    if (pageTitle) {

        pageTitle.textContent = page.title;

    }


    // Remove active state from all navigation buttons
    document
        .querySelectorAll(".nav-item")
        .forEach(button => {

            button.classList.remove("active");

        });


    // Add active state to selected button
    if (clickedButton) {

        clickedButton.classList.add("active");

    } else {

        // Find matching navigation button
        const navButtons =
            document.querySelectorAll(".nav-item");

        navButtons.forEach(button => {

            const buttonText =
                button.textContent
                    .trim()
                    .toLowerCase();

            if (buttonText === pageName.toLowerCase()) {

                button.classList.add("active");

            }

        });

    }


    // Close mobile sidebar after navigation
    closeSidebar();

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =========================================================
// SHOW PAGE BY ID
// Used by dashboard quick actions
// =========================================================

function showPageById(pageName) {

    const navButton =
        Array.from(
            document.querySelectorAll(".nav-item")
        ).find(button => {

            return button.textContent
                .trim()
                .toLowerCase()
                .replace(/\s+/g, "-") === pageName;

        });


    showPage(pageName, navButton || null);
}


// =========================================================
// MOBILE SIDEBAR
// =========================================================

function toggleSidebar() {

    const sidebar =
        document.getElementById("sidebar");

    const overlay =
        document.getElementById("sidebarOverlay");


    if (!sidebar || !overlay) {
        return;
    }


    const isClosed =
        sidebar.classList.contains("-translate-x-full");


    if (isClosed) {

        // Open sidebar
        sidebar.classList.remove("-translate-x-full");

        overlay.classList.remove("hidden");

        document.body.classList.add("overflow-hidden");

    } else {

        // Close sidebar
        closeSidebar();

    }

}


function closeSidebar() {

    const sidebar =
        document.getElementById("sidebar");

    const overlay =
        document.getElementById("sidebarOverlay");


    if (!sidebar || !overlay) {
        return;
    }


    // Only apply mobile state
    if (window.innerWidth < 768) {

        sidebar.classList.add("-translate-x-full");

        overlay.classList.add("hidden");

        document.body.classList.remove("overflow-hidden");

    }

}


// =========================================================
// EVENT MODAL
// =========================================================

function openCreateEventModal() {

    const modal =
        document.getElementById("eventModal");

    if (!modal) {
        return;
    }


    modal.classList.remove("hidden");

    document.body.classList.add("overflow-hidden");


    // Focus event name field
    setTimeout(() => {

        const input =
            document.getElementById("eventName");

        if (input) {
            input.focus();
        }

    }, 100);

}


function closeCreateEventModal() {

    const modal =
        document.getElementById("eventModal");

    if (!modal) {
        return;
    }


    modal.classList.add("hidden");

    document.body.classList.remove("overflow-hidden");


    // Reset form
    const form =
        document.getElementById("eventForm");

    if (form) {
        form.reset();
    }

}


// =========================================================
// EXPENSE MODAL
// =========================================================

function openExpenseModal() {

    const modal =
        document.getElementById("expenseModal");

    if (!modal) {
        return;
    }


    modal.classList.remove("hidden");

    document.body.classList.add("overflow-hidden");


    setTimeout(() => {

        const input =
            document.getElementById("expenseItem");

        if (input) {
            input.focus();
        }

    }, 100);

}


function closeExpenseModal() {

    const modal =
        document.getElementById("expenseModal");

    if (!modal) {
        return;
    }


    modal.classList.add("hidden");

    document.body.classList.remove("overflow-hidden");


    const form =
        document.getElementById("expenseForm");

    if (form) {
        form.reset();
    }

}


// =========================================================
// TOAST NOTIFICATION
// =========================================================

let toastTimeout;


function showToast(message, duration = 2500) {

    const toast =
        document.getElementById("toast");

    if (!toast) {
        return;
    }


    // Clear previous timeout
    clearTimeout(toastTimeout);


    toast.textContent = message;

    toast.classList.remove("hidden");


    toastTimeout =
        setTimeout(() => {

            toast.classList.add("hidden");

        }, duration);

}


// =========================================================
// ESC KEY
// Close modals/sidebar with Escape
// =========================================================

document.addEventListener("keydown", event => {

    if (event.key !== "Escape") {
        return;
    }


    closeCreateEventModal();

    closeExpenseModal();

    closeSidebar();

});


// =========================================================
// WINDOW RESIZE
// =========================================================

window.addEventListener("resize", () => {

    // If screen becomes desktop,
    // remove mobile sidebar restrictions

    if (window.innerWidth >= 768) {

        const sidebar =
            document.getElementById("sidebar");

        const overlay =
            document.getElementById("sidebarOverlay");


        if (sidebar) {

            sidebar.classList.remove(
                "-translate-x-full"
            );

        }


        if (overlay) {

            overlay.classList.add("hidden");

        }


        document.body.classList.remove(
            "overflow-hidden"
        );

    }

});


// =========================================================
// INITIALIZE APP
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    // Start on Dashboard
    showPage("dashboard");


    console.log(
        "Eventify initialized successfully."
    );

});