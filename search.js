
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

    {
        name: "Campus Map",
        keywords: "map campus buildings directions",
        link: "https://savannahstate.edu/wp-content/uploads/2025/07/ssu_campus-map-colored-digital.pdf"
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

const ssuWebsite = "https://savannahstate.edu/";

let timer;
let loadingTimer;


/* COMMON SEARCH WORDS */

const commonWords = [
    "a", "an", "the", "is", "of", "for",
    "to", "where", "how", "can", "i",
    "find", "my", "at", "in", "and"
];


/* SEARCH WORDS */

function getWords(text) {

    return text.toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter(function(word) {

            return word !== "" && !commonWords.includes(word);

        });

}


/* FIND MATCHING RESOURCES */

function findResources(text, predictive) {

    const searchWords = getWords(text);
    const results = [];

    if (searchWords.length === 0) {
        return results;
    }

    for (let resource of resources) {

        const resourceWords = getWords(
            resource.name + " " + resource.keywords
        );

        let score = 0;
        let matched = true;

        /* CHECK EACH SEARCH WORD */

        for (let word of searchWords) {

            /* EXACT WORD MATCH */

            if (resourceWords.includes(word)) {

                score += 3;

            }

            /* PREDICTIVE MATCH */

            else if (
                predictive &&
                resourceWords.some(function(item) {
                    return item.startsWith(word);
                })
            ) {

                score += 2;

            }

            /* MISSPELLED WORD MATCH */

            else if (
                typeof Fuse !== "undefined" &&
                word.length >= 4
            ) {

                const similarWords = new Fuse(resourceWords, {
                    threshold: 0.3,
                    ignoreLocation: false,
                    distance: 0
                });

                const matches = similarWords.search(word);

                if (matches.length > 0) {

                    score += 1;

                } else {

                    matched = false;
                    break;

                }

            } else {

                matched = false;
                break;

            }

        }

        /* ONLY KEEP COMPLETE MATCHES */

        if (matched) {

            results.push({
                resource: resource,
                score: score
            });

        }

    }

    /* PUT THE BEST MATCHES FIRST */

    results.sort(function(a, b) {

        return b.score - a.score;

    });

    return results;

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


/* NO MATCHING RESOURCES */

function showNoResults() {

    message.textContent =
        "No matching resources found on this website. ";

    const link = document.createElement("a");

    link.textContent = "Visit Savannah State University";
    link.href = ssuWebsite;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.style.color = "white";
    link.style.textDecoration = "underline";
    link.style.fontWeight = "bold";

    message.appendChild(link);

}


/* DISPLAY SEARCH RESULTS */

function showResults(predictive) {

    clearSearch();

    const text = input.value.trim();

    if (text === "") {
        return;
    }

    const results = findResources(text, predictive);

    /* NO RESULTS */

    if (results.length === 0) {

        showNoResults();
        return;

    }

    /* DISPLAY FIRST SEVEN RESULTS */

    for (let result of results.slice(0, 7)) {

        const resource = result.resource;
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

    /* LOADING MESSAGE */

    loadingTimer = setTimeout(function() {

        loading.hidden = false;

    }, 150);

    /* PREDICTIVE SEARCH */

    timer = setTimeout(function() {

        showResults(true);

    }, 250);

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

    const results = findResources(text, false);

    /* NO MATCHING RESOURCES */

    if (results.length === 0) {

        showNoResults();
        return;

    }

    const bestMatch = results[0];
    const searchWords = getWords(text);

    /* CHECK FOR ONE EXACT MATCH */

    if (
        results.length === 1 &&
        bestMatch.score === searchWords.length * 3
    ) {

        const link = bestMatch.resource.link;

        if (link.startsWith("https://")) {

            window.open(link, "_blank", "noopener,noreferrer");

        } else {

            window.location.href = link;

        }

    } else {

        /* LET THE STUDENT CHOOSE A RESULT */

        showResults(false);

        message.textContent =
            "Select the resource you are looking for.";

    }

});


/* KEYBOARD NAVIGATION */

form.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        clearSearch();
        input.focus();
        return;

    }

    const links = Array.from(
        suggestions.querySelectorAll("a")
    );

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

    if (
        !form.contains(event.target) &&
        !message.contains(event.target)
    ) {

        clearSearch();

    }

});


/* REOPEN SEARCH SUGGESTIONS */

input.addEventListener("click", function() {

    if (input.value.trim() !== "") {

        showResults(true);

    }

});
