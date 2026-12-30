import { podcastData } from "./podcastContent.js";

const API_URL =
    "https://healthora.onrender.com/api/podcasts";


const params =
    new URLSearchParams(
        window.location.search
    );


const selectedId =
    params.get("id");


const selectedTitle =
    params.get("title");


const image =
    document.getElementById(
        "podcast-image"
    );


const category =
    document.getElementById(
        "podcast-category"
    );


const title =
    document.getElementById(
        "podcast-title"
    );


const host =
    document.getElementById(
        "podcast-host"
    );


const duration =
    document.getElementById(
        "podcast-duration"
    );


const content =
    document.getElementById(
        "podcast-content"
    );


const playButton =
    document.getElementById(
        "podcast-play"
    );


const podcastVideo =
    document.getElementById(
        "podcast-video"
    );


// =========================
// VIDEO FILES
// =========================

const videoFiles = {

    fitness:
        "fitness.mp4",

    meditation:
        "meditation.mp4",

    mental:
        "mental_health.mp4",

    mental_health:
        "mental_health.mp4",

    nutrition:
        "nutrition.mp4",

    workout:
        "workout.mp4",

    yoga:
        "yoga.mp4"

};


// =========================
// FIND VIDEO
// =========================

function getVideoFile(podcast) {

    const title =
        podcast.title
            .trim()
            .toLowerCase();


    // =========================
    // EXACT PODCAST MAPPING
    // =========================

    if (title === "the wellness way") {
        return "nutrition.mp4";
    }

    if (title === "healthy lifestyle") {
        return "fitness.mp4";
    }

    if (title === "mindful living") {
        return "meditation.mp4";
    }

    if (title === "the science of a healthy mindset") {
        return "mental_health.mp4";
    }


    // =========================
    // OTHER PODCASTS
    // =========================

    if (title.includes("fitness")) {
        return "fitness.mp4";
    }

    if (title.includes("meditation")) {
        return "meditation.mp4";
    }

    if (title.includes("mental")) {
        return "mental_health.mp4";
    }

    if (title.includes("nutrition")) {
        return "nutrition.mp4";
    }

    if (title.includes("workout")) {
        return "workout.mp4";
    }

    if (title.includes("yoga")) {
        return "yoga.mp4";
    }


    return null;
}


// =========================
// PODCASTS SHIPPED WITH THE SITE
// =========================

const normalizeTitle = (value) =>
    (value || "").replace(/\s+/g, " ").trim().toLowerCase();


function findBundledPodcast(name) {

    const match =
        Object.keys(podcastData).find(
            (item) =>
                normalizeTitle(item) ===
                normalizeTitle(name)
        );

    if (!match) {
        return null;
    }

    const { image: thumbnail, ...rest } =
        podcastData[match];

    return { title: match, thumbnail, ...rest };

}


function showPodcast(podcast) {

    // =========================
    // DISPLAY DATA
    // =========================

   image.src = podcast.thumbnail
? "/" + podcast.thumbnail.replace(/^src\/assets\//, "assets/")
: "";
    image.alt =
        podcast.title;


    category.textContent =
        (
            podcast.category ||
            "General"
        ).toUpperCase();


    title.textContent =
        podcast.title;


    host.textContent =
        `By ${
            podcast.host ||
            "Healthora Team"
        }`;


    duration.textContent =
        podcast.duration ||
        "00:00";


    content.innerHTML =
        podcast.content ||
        `<p>${podcast.description || ""}</p>`;


    // =========================
    // FIND VIDEO
    // =========================

    const videoFile =
        getVideoFile(podcast);


    console.log(
        "Podcast:",
        podcast.title
    );


    console.log(
        "Video:",
        videoFile
    );


    // =========================
    // PLAY PODCAST
    // =========================

    if (playButton) {

        playButton.onclick =
            function () {

                if (!videoFile) {

                    alert(
                        "Video for this podcast is not available."
                    );

                    return;

                }


                podcastVideo.src =
                   `https://healthora.onrender.com/videos/${videoFile}`


                podcastVideo.style.display =
                    "block";


                podcastVideo.load();


                podcastVideo.play();


                playButton.textContent =
                    "▶ Playing Podcast";

            };

    }

}


// =========================
// LOAD PODCAST
// =========================

async function loadPodcast() {

    // Show the bundled copy at once; the free backend can take a minute
    // to wake up.
    const bundled =
        findBundledPodcast(selectedTitle);

    if (bundled) {
        showPodcast(bundled);
    } else {
        title.textContent = "Loading podcast...";
        content.textContent =
            "This can take up to a minute the first time.";
    }

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const podcasts =
            (await response.json()).data || [];

        const podcast =
            podcasts.find(
                (item) => selectedId && item._id === selectedId
            ) ||
            podcasts.find(
                (item) =>
                    selectedTitle &&
                    normalizeTitle(item.title) ===
                    normalizeTitle(selectedTitle)
            );

        if (podcast) {

            showPodcast({
                ...podcast,
                content: findBundledPodcast(podcast.title)?.content
            });

        } else if (!bundled) {

            title.textContent = "Podcast Not Found";
            content.textContent =
                "Sorry, this podcast could not be found.";

        }

    } catch (error) {

        console.error("Podcast loading failed:", error);

        if (!bundled) {
            title.textContent = "Unable to Load Podcast";
            content.textContent =
                "The server did not respond. Please refresh in a minute.";
        }

    }

}


loadPodcast();
