
/* CAMPUS RESOURCES */

const resources = [

    /* QUICK ACCESS */

    {
        name: "D2L",
        keywords: "classes assignments grades brightspace",
        link: "https://savstate.view.usg.edu/d2l/login"
    },

    {
        name: "PAWS Portal",
        keywords: "student portal registration account",
        link: "https://savannahstate.edu/registrar/paws/"
    },

    {
        name: "Scholarships",
        keywords: "money grants funding",
        link: "https://savannahstate.edu/bursar/scholarships/"
    },


    /* STUDENT RESOURCES */

    {
        name: "Academic Support",
        keywords: "tutoring studying advising academic help",
        link: "#academic-support"
    },

    {
        name: "Financial Aid & Billing",
        keywords: "fafsa tuition money payments",
        link: "#financial-aid-billing"
    },

    {
        name: "Career Development",
        keywords: "resume jobs internships interview",
        link: "#career-development"
    },

    {
        name: "Campus Life",
        keywords: "clubs activities events engagement",
        link: "#campus-life"
    },

    {
        name: "Student Services",
        keywords: "student support wellness campus services",
        link: "#student-services"
    },

    {
        name: "Athletics",
        keywords: "sports football basketball tickets teams",
        link: "#athletics"
    },


    /* ADDITIONAL RESOURCES */

    {
        name: "Campus Times & Locations",
        keywords: "directory hours offices buildings",
        link: "times-location.html"
    },

    {
        name: "Academic Calendar",
        keywords: "dates deadlines holidays semester",
        link: "#calendar"
    },

    {
        name: "Technology Resources",
        keywords: "wifi computers internet tech support",
        link: "#technology"
    },


    /* CAMPUS DIRECTORY */

    {
        name: "Mail Center / Mail Room",
        keywords: "mail packages pickup post office",
        link: "times-location.html#mail-room"
    },

    {
        name: "Asa H. Gordon Library",
        keywords: "library books study research",
        link: "times-location.html#library"
    },

    {
        name: "Dining Services & Meal Plans",
        keywords: "food dining hall cafeteria meals lunch dinner breakfast",
        link: "times-location.html#dining"
    },

    {
        name: "University Bookstore",
        keywords: "textbooks supplies books store",
        link: "times-location.html#bookstore"
    },

    {
        name: "Office of the Registrar",
        keywords: "registrar transcripts registration records",
        link: "times-location.html#registrar"
    },

    {
        name: "Office of Financial Aid",
        keywords: "financial aid fafsa grants loans",
        link: "times-location.html#financial-aid"
    },

    {
        name: "Bursar's Office / Student Accounts",
        keywords: "tuition billing payments fees balance",
        link: "times-location.html#bursar"
    },

    {
        name: "Career Services",
        keywords: "jobs internships resumes employment",
        link: "times-location.html#career-services"
    },

    {
        name: "Student Programs & Organizations",
        keywords: "clubs activities organizations",
        link: "times-location.html#student-organizations"
    },

    {
        name: "Office of Accommodations & Access Services",
        keywords: "disability accessibility accommodations",
        link: "times-location.html#access-services"
    },

    {
        name: "Counseling Center",
        keywords: "counseling mental health wellness",
        link: "times-location.html#counseling"
    },

    {
        name: "ID Card Services / Tiger Card",
        keywords: "student id identification tiger card",
        link: "times-location.html#id-card"
    },

    {
        name: "Parking Services",
        keywords: "parking cars permits vehicles",
        link: "times-location.html#parking"
    },

    {
        name: "Campus Shuttle & Bus Services",
        keywords: "bus shuttle transportation rides",
        link: "times-location.html#shuttle"
    },

    {
        name: "Housing & Residence Life",
        keywords: "housing dorms dormitory residence halls",
        link: "times-location.html#housing"
    },

    {
        name: "Office of Admissions",
        keywords: "apply application admissions enrollment",
        link: "times-location.html#admissions"
    },

    {
        name: "Veterans Resource Center",
        keywords: "military veterans benefits",
        link: "times-location.html#veterans"
    }

];


/* SEARCH ELEMENTS */

const input = document.getElementById("resource-search");
const form = document.getElementById("resource-search-form");
const suggestions = document.getElementById("search-suggestions");
const loading = document.getElementById("search-loading");
const message = document.getElementById("search-message");

let timer;
let loadingTimer;


/* FUZZY SEARCH */

let fuse = null;

if (typeof Fuse !== "undefined") {

    fuse = new Fuse(resources, {
        keys: ["name", "keywords"],
        threshold: 0.4,
        ignoreLocation: true
    });

}


/* FIND MATCHING RESOURCES */

function findResources(text) {

    text = text.toLowerCase().trim();

    if (text === "") {
        return [];
    }

    /* SEARCH WITH SPELLING CORRECTION */

    if (fuse !== null) {

        const matches = fuse.search(text);
        const results = [];

        for (let match of matches) {
            results.push(match.item);
        }

        return results;

    }

    /* BACKUP SEARCH */

    return resources.filter(function(resource) {

        const words = resource.name + " " + resource.keywords;

        return words.toLowerCase().includes(text);

    });

}


/* CLEAR SEARCH */

function clearSearch() {

    clearTimeout(timer);
    clearTimeout(loadingTimer);

    suggestions.innerHTML = "";
    suggestions.hidden = true;

    loading.hidden = true;
    message.textContent = "";

}


/* DISPLAY SEARCH RESULTS */

function showResults() {

    clearSearch();

    const text = input.value.trim();

    if (text === "") {
        return;
    }

    const results = findResources(text);

    /* NO RESULTS */

    if (results.length === 0) {

        message.textContent = "No resources found. Try another keyword.";

        return;

    }

    /* DISPLAY FIRST SEVEN RESULTS */

    for (let resource of results.slice(0, 7)) {

        const link = document.createElement("a");

        link.textContent = resource.name;
        link.href = resource.link;
        link.className = "search-suggestion";

        /* EXTERNAL WEBSITES */

        if (resource.link.startsWith("https://")) {

            link.target = "_blank";
            link.rel = "noopener noreferrer";

        }

        link.addEventListener("click", function() {

            suggestions.hidden = true;

        });

        suggestions.appendChild(link);

    }

    suggestions.hidden = false;

}


/* SEARCH WHILE TYPING */

input.addEventListener("input", function() {

    clearSearch();

    if (input.value.trim() === "") {
        return;
    }

    /* SHOW LOADING MESSAGE */

    loadingTimer = setTimeout(function() {

        loading.hidden = false;

    }, 150);

    /* DISPLAY SEARCH RESULTS */

    timer = setTimeout(showResults, 250);

});


/* SEARCH BUTTON */

form.addEventListener("submit", function(event) {

    event.preventDefault();

    clearSearch();

    const text = input.value.trim();

    if (text === "") {

        message.textContent = "Please enter a resource.";

        return;

    }

    const results = findResources(text);

    if (results.length === 0) {

        message.textContent = "No resources found.";

        return;

    }

    /* OPEN BEST MATCH */

    const link = results[0].link;

    if (link.startsWith("https://")) {

        window.open(link, "_blank", "noopener,noreferrer");

    } else {

        window.location.href = link;

    }

});


/* KEYBOARD NAVIGATION */

form.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        clearSearch();
        input.focus();

        return;

    }

    const links = Array.from(suggestions.querySelectorAll("a"));

    if (suggestions.hidden || links.length === 0) {
        return;
    }

    const current = links.indexOf(document.activeElement);

    if (event.key === "ArrowDown") {

        event.preventDefault();

        const next = (current + 1) % links.length;

        links[next].focus();

    }

    if (event.key === "ArrowUp") {

        event.preventDefault();

        if (current <= 0) {

            links[links.length - 1].focus();

        } else {

            links[current - 1].focus();

        }

    }

});


/* CLOSE SEARCH WHEN CLICKING OUTSIDE */

document.addEventListener("click", function(event) {

    if (!form.contains(event.target)) {

        clearSearch();

    }

});


/* REOPEN SEARCH SUGGESTIONS */

input.addEventListener("click", function() {

    if (input.value.trim() !== "") {

        showResults();

    }

});
