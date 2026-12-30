// Plain messages for Firebase sign-in errors. Returns "" when the person
// simply closed the popup.
export function authErrorMessage(error) {

    switch (error?.code) {

        case "auth/popup-closed-by-user":
        case "auth/cancelled-popup-request":
            return "";

        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
        case "auth/invalid-login-credentials":
            return "Email or password is incorrect. If you signed up with Google or GitHub, use that button, or choose Forgot password.";

        case "auth/invalid-email":
            return "Please enter a valid email address.";

        case "auth/email-already-in-use":
            return "This email is already registered. Please log in.";

        case "auth/weak-password":
            return "Password should be at least 6 characters.";

        case "auth/user-disabled":
            return "This account has been disabled.";

        case "auth/too-many-requests":
            return "Too many attempts. Please wait a few minutes or reset your password.";

        case "auth/network-request-failed":
            return "Network problem. Check your internet connection and try again.";

        case "auth/popup-blocked":
            return "Your browser blocked the login popup. Allow popups for this site and try again.";

        case "auth/unauthorized-domain":
            return "Google and GitHub login are not enabled for this web address yet. Add it in Firebase > Authentication > Settings > Authorized domains.";

        case "auth/operation-not-allowed":
            return "This login method is turned off in Firebase > Authentication > Sign-in method.";

        case "auth/account-exists-with-different-credential":
            return "This email is already registered with another login method. Please log in with that method.";

        default:
            return "Something went wrong: " + (error?.message || "please try again.");

    }

}
