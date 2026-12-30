const {
    initializeApp,
    cert,
    getApps
} = require("firebase-admin/app");

const {
    getAuth
} = require("firebase-admin/auth");

function loadServiceAccount() {
    if (process.env.FIREBASE_SERVICE_ACCOUNT_B64) {
        return JSON.parse(
            Buffer.from(
                process.env.FIREBASE_SERVICE_ACCOUNT_B64,
                "base64"
            ).toString("utf8")
        );
    }

    return require("./serviceAccountKey.json");
}

let firebaseApp = null;
let auth = null;

// Articles, podcasts and the AI chat work without Firebase, so a missing key
// must not stop the whole server.
try {
    firebaseApp =
        getApps()[0] ||
        initializeApp({
            credential: cert(loadServiceAccount())
        });

    auth = getAuth(firebaseApp);
} catch (error) {
    console.error(
        "Firebase is not set up (FIREBASE_SERVICE_ACCOUNT_B64):",
        error.message
    );
}

module.exports = {
    firebaseApp,
    auth
};
