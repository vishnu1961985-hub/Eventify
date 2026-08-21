// =========================================================
// EVENTIFY - EVENTS.JS
// Event creation, display, search and statistics
// =========================================================


// =========================================================
// EVENT DATA
// =========================================================

let events = [];


// =========================================================
// EVENT FORM
// =========================================================

const eventForm =
    document.getElementById("eventForm");


if (eventForm) {

    eventForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            createEvent();

        }
    );

}


// =========================================================
// CREATE EVENT
// =========================================================

function createEvent() {

    const name =
        document
            .getElementById("eventName")
            .value
            .trim();


    const date =
        document
            .getElementById("eventDate")
            .value;


    const members =
        parseInt(
            document
                .getElementById("eventMembers")
                .value
        );


    const location =
        document
            .getElementById("eventLocation")
            .value
            .trim();


    const description =
        document
            .getElementById("eventDescription")
            .value
            .trim();


    // -----------------------------------------
    // Validation
    // -----------------------------------------

    if (!name) {

        showToast(
            "Please enter an event name."
        );

        return;
    }


    if (!date) {

        showToast(
            "Please select an event date."
        );

        return;
    }


    if (!members || members < 1) {

        showToast(
            "Please enter a valid number of members."
        );

        return;
    }


    // -----------------------------------------
    // Prevent duplicate events
    // -----------------------------------------

    const duplicate =
        events.some(
            existingEvent =>
                existingEvent.name.toLowerCase() ===
                name.toLowerCase()
        );


    if (duplicate) {

        showToast(
            "An event with this name already exists."
        );

        return;
    }


    // -----------------------------------------
    // Create event object
    // -----------------------------------------

    const newEvent = {

        id: Date.now(),

        name: name,

        date: date,

        members: members,

        location:
            location || "Location not added",

        description:
            description ||
            "No description added.",

        createdAt:
            new Date().toISOString()

    };


    // Add to array
    events.push(newEvent);


    // Update UI
    renderEvents();

    updateEventStatistics();

    addActivity(
        `Created "${name}" event`
    );


    // Close modal
    closeCreateEventModal();


    // Show success message
    showToast(
        `"${name}" created successfully!`
    );

}


// =========================================================
// RENDER EVENTS
// =========================================================

function renderEvents() {

    const eventGrid =
        document.getElementById("eventGrid");


    const dashboardEvents =
        document.getElementById(
            "dashboardEvents"
        );


    // -----------------------------------------
    // Clear existing content
    // -----------------------------------------

    if (eventGrid) {

        eventGrid.innerHTML = "";

    }


    if (dashboardEvents) {

        dashboardEvents.innerHTML = "";

    }


    // -----------------------------------------
    // No events
    // -----------------------------------------

    if (events.length === 0) {

        renderEmptyEvents();

        return;
    }


    // -----------------------------------------
    // Sort by date
    // -----------------------------------------

    const sortedEvents =
        [...events].sort(
            (a, b) =>
                new Date(a.date) -
                new Date(b.date)
        );


    // -----------------------------------------
    // All Events Page
    // -----------------------------------------

    if (eventGrid) {

        sortedEvents.forEach(event => {

            eventGrid.appendChild(
                createEventCard(event)
            );

        });

    }


    // -----------------------------------------
    // Dashboard
    // Show first 3 events
    // -----------------------------------------

    if (dashboardEvents) {

        sortedEvents
            .slice(0, 3)
            .forEach(event => {

                dashboardEvents.appendChild(
                    createDashboardEvent(event)
                );

            });

    }

}


// =========================================================
// CREATE EVENT CARD
// =========================================================

function createEventCard(event) {

    const card =
        document.createElement("div");


    card.className =
        "event-card";


    const formattedDate =
        formatEventDate(event.date);


    card.innerHTML = `

        <div class="event-card-banner">

            <div
                class="absolute inset-0
                       flex items-end p-4">

                <span
                    class="relative z-10
                           px-2 py-1
                           bg-white/20
                           backdrop-blur-sm
                           rounded-lg
                           text-white
                           text-xs
                           font-medium">

                    UPCOMING EVENT

                </span>

            </div>

        </div>


        <div class="event-card-content">

            <h3 class="event-card-title">
                ${escapeHTML(event.name)}
            </h3>


            <p class="event-card-description">
                ${escapeHTML(event.description)}
            </p>


            <div class="event-card-meta">

                <span>
                    📅 ${formattedDate}
                </span>

                <span>
                    👥 ${event.members} members
                </span>

                <span>
                    📍 ${escapeHTML(event.location)}
                </span>

            </div>


            <div class="event-card-footer">

                <span
                    class="text-xs
                           font-medium
                           text-slate-500">

                    Event #${event.id.toString().slice(-4)}

                </span>


                <button
                    onclick="openEventDetails(${event.id})"
                    class="text-sm
                           font-semibold
                           text-indigo-600
                           hover:text-indigo-800">

                    Open Event →

                </button>

            </div>

        </div>

    `;


    return card;

}


// =========================================================
// DASHBOARD EVENT CARD
// =========================================================

function createDashboardEvent(event) {

    const card =
        document.createElement("div");


    card.className =
    "p-4 border border-slate-200 rounded-xl " +
    "hover:border-indigo-200 hover:bg-indigo-50/30 transition";


    card.innerHTML = `

        <div
            class="flex flex-col sm:flex-row
                   sm:items-center
                   sm:justify-between
                   gap-4">

            <div class="flex items-start gap-3">

                <div
                    class="w-11 h-11
                           rounded-xl
                           bg-indigo-100
                           text-indigo-600
                           flex items-center
                           justify-center
                           font-bold">

                    E

                </div>


                <div>

                    <h3
                        class="font-semibold
                               text-slate-900">

                        ${escapeHTML(event.name)}

                    </h3>


                    <p
                        class="text-xs
                               text-slate-500
                               mt-1">

                        📅 ${formatEventDate(event.date)}

                        &nbsp; • &nbsp;

                        👥 ${event.members} members

                    </p>

                </div>

            </div>


            <button
                onclick="openEventDetails(${event.id})"
                class="text-sm
                       font-semibold
                       text-indigo-600
                       hover:underline">

                Open Event →

            </button>

        </div>

    `;


    return card;

}


// =========================================================
// EMPTY EVENT STATE
// =========================================================

function renderEmptyEvents() {

    const eventGrid =
        document.getElementById("eventGrid");


    const dashboardEvents =
        document.getElementById(
            "dashboardEvents"
        );


    if (eventGrid) {

        eventGrid.innerHTML = `

            <div
                class="col-span-full
                       empty-state
                       bg-white
                       border
                       border-slate-200
                       rounded-2xl">

                <div class="empty-icon">
                    ◫
                </div>

                <h3>
                    No events yet
                </h3>

                <p>
                    Create your first event
                    and start planning.
                </p>

                <button
                    onclick="openCreateEventModal()"
                    class="secondary-btn">

                    Create Event

                </button>

            </div>

        `;

    }


    if (dashboardEvents) {

        dashboardEvents.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    ◫
                </div>

                <h3>
                    No events yet
                </h3>

                <p>
                    Create your first event
                    to get started.
                </p>

                <button
                    onclick="openCreateEventModal()"
                    class="secondary-btn">

                    Create your first event

                </button>

            </div>

        `;

    }

}


// =========================================================
// EVENT STATISTICS
// =========================================================

function updateEventStatistics() {

    const totalEvents =
        document.getElementById(
            "totalEvents"
        );


    const upcomingEvents =
        document.getElementById(
            "upcomingEvents"
        );


    if (totalEvents) {

        totalEvents.textContent =
            events.length;

    }


    if (upcomingEvents) {

        const today =
            new Date();

        today.setHours(
            0, 0, 0, 0
        );


        const upcoming =
            events.filter(event => {

                const eventDate =
                    new Date(event.date);

                return eventDate >= today;

            });


        upcomingEvents.textContent =
            upcoming.length;

    }

}


// =========================================================
// SEARCH EVENTS
// =========================================================

const eventSearch =
    document.getElementById(
        "eventSearch"
    );


if (eventSearch) {

    eventSearch.addEventListener(
        "input",
        function () {

            searchEvents(
                this.value
            );

        }
    );

}


function searchEvents(query) {

    const search =
        query
            .trim()
            .toLowerCase();


    const eventGrid =
        document.getElementById(
            "eventGrid"
        );


    if (!eventGrid) {
        return;
    }


    const results =
        events.filter(event => {

            return (

                event.name
                    .toLowerCase()
                    .includes(search)

                ||

                event.location
                    .toLowerCase()
                    .includes(search)

                ||

                event.description
                    .toLowerCase()
                    .includes(search)

            );

        });


    eventGrid.innerHTML = "";


    if (results.length === 0) {

        eventGrid.innerHTML = `

            <div
                class="col-span-full
                       empty-state
                       bg-white
                       border
                       border-slate-200
                       rounded-2xl">

                <div class="empty-icon">
                    🔍
                </div>

                <h3>
                    No matching events
                </h3>

                <p>
                    Try searching with a different
                    event name or location.
                </p>

            </div>

        `;

        return;

    }


    results.forEach(event => {

        eventGrid.appendChild(
            createEventCard(event)
        );

    });

}


// =========================================================
// EVENT DETAILS
// Temporary until Phase 2
// =========================================================

function openEventDetails(eventId) {

    const event =
        events.find(
            item => item.id === eventId
        );


    if (!event) {
        return;
    }


    showToast(
        `${event.name} • ${event.members} members`
    );

}


// =========================================================
// FORMAT DATE
// =========================================================

function formatEventDate(dateString) {

    if (!dateString) {
        return "Date not set";
    }


    const date =
        new Date(
            `${dateString}T00:00:00`
        );


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


// =========================================================
// HTML SAFETY
// =========================================================

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


// =========================================================
// ACTIVITY
// =========================================================

function addActivity(message) {

    const activityList =
        document.getElementById(
            "activityList"
        );


    if (!activityList) {
        return;
    }


    // Remove empty state
    const emptyState =
        activityList.querySelector(
            ".empty-state"
        );


    if (emptyState) {
        emptyState.remove();
    }


    const activity =
        document.createElement("div");


    activity.className =
        "flex items-center gap-3 py-3";


    activity.innerHTML = `

        <div
            class="w-9 h-9
                   rounded-full
                   bg-indigo-100
                   text-indigo-600
                   flex items-center
                   justify-center">

            ✓

        </div>


        <div>

            <p
                class="text-sm
                       font-medium
                       text-slate-800">

                ${escapeHTML(message)}

            </p>


            <p
                class="text-xs
                       text-slate-400">

                Just now

            </p>

        </div>

    `;


    activityList.prepend(
        activity
    );

}