import { moreArticles } from "./moreArticles.js";

const API_URL = "https://healthora.onrender.com/api/articles";


const params = new URLSearchParams(
    window.location.search
);

const title = params.get("title") || "";


const image = document.getElementById(
    "article-image"
);

const category = document.getElementById(
    "article-category"
);

const articleTitle = document.getElementById(
    "article-title"
);

const time = document.getElementById(
    "article-time"
);

const content = document.getElementById(
    "article-content"
);


function normalizeTitle(value) {

    return value
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();

}


// /articleContent.js (loaded before this file) holds the main articles.
const bundledArticles = {
    ...moreArticles,
    ...(typeof articleData === "undefined" ? {} : articleData)
};


function findBundledArticle() {

    const wanted = normalizeTitle(title);

    const match = Object.keys(bundledArticles).find(
        (name) => normalizeTitle(name) === wanted
    );

    if (!match) {
        return null;
    }

    const { time, ...rest } = bundledArticles[match];

    return { title: match, readingTime: time, ...rest };

}


function showArticle(article) {

    if (article.image) {
        image.src =
            "/" + article.image.replace(/^\/?src\/assets\//, "assets/");
        image.alt = article.title;
        image.style.display = "";
    } else {
        image.style.display = "none";
    }

    category.textContent = article.category || "General";
    articleTitle.textContent = article.title;
    time.textContent = article.readingTime || "5 min read";
    content.innerHTML = article.content || "";

}


async function loadArticle() {

    // Show the copy that ships with the site at once; the free backend can
    // take a minute to wake up.
    const bundled = findBundledArticle();

    if (bundled) {
        showArticle(bundled);
    } else {
        articleTitle.textContent = "Loading article...";
        content.innerHTML =
            "<p>This can take up to a minute the first time.</p>";
    }

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const articles = (await response.json()).data || [];

        const article = articles.find(
            (item) => normalizeTitle(item.title) === normalizeTitle(title)
        );

        if (article) {
            showArticle(article);
            return;
        }

        if (bundled) {
            return;
        }

        articleTitle.textContent = "Article Not Found";
        content.innerHTML = "<p>Sorry, this article could not be found.</p>";

    } catch (error) {

        console.error("Article loading failed:", error);

        if (bundled) {
            return;
        }

        articleTitle.textContent = "Unable to Load Article";
        content.innerHTML =
            "<p>The server did not respond. Please refresh in a minute.</p>";

    }

}


loadArticle();
