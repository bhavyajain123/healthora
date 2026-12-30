const User = require("../models/User");
const Article = require("../models/Article");


// GitHub can hide the email, but every account here needs a unique one.
const emailOf = (firebaseUser) =>
  (
    firebaseUser.email ||
    `${firebaseUser.uid}@no-email.healthora`
  ).toLowerCase();


// Finds the database user for a Firebase login, or creates it.
const findOrCreateUser = async (firebaseUser) => {

  const { uid } = firebaseUser;
  const email = emailOf(firebaseUser);

  let user =
    await User.findOne({ firebaseUid: uid });

  if (user) {
    return user;
  }

  // Existing user ko Firebase UID se link karo
  user =
    await User.findOne({ email });

  if (user) {
    user.firebaseUid = uid;
    return user.save();
  }

  try {

    return await User.create({
      firebaseUid: uid,
      name:
        (firebaseUser.name || "").trim() ||
        email.split("@")[0],
      email,
      profileImage: firebaseUser.picture || "",
      role: "user"
    });

  } catch (error) {

    // Another request from the same page created it a moment earlier.
    if (error.code === 11000) {
      const created =
        await User.findOne({ firebaseUid: uid });

      if (created) {
        return created;
      }
    }

    throw error;

  }

};


// =========================
// GET CURRENT USER PROFILE
// =========================

const getProfile = async (req, res) => {

  try {

    const user =
      await findOrCreateUser(req.user);

    return res.status(200).json({

      success: true,

      data: {
        ...user.toObject(),
        email: req.user.email ? user.email : ""
      }

    });

  }

  catch (error) {

    console.error(
      "❌ Get profile error:",
      error
    );

    return res.status(500).json({

      success: false,

      message: "Failed to fetch profile"

    });

  }

};


// =========================
// UPDATE PROFILE
// =========================

const updateProfile = async (req, res) => {

  try {

    const {
      name,
      profileImage
    } = req.body;


    const user =
      await findOrCreateUser(req.user);


    if (
      typeof name === "string" &&
      name.trim() !== ""
    ) {

      user.name =
        name.trim();

    }


    if (
      typeof profileImage === "string"
    ) {

      user.profileImage =
        profileImage;

    }


    await user.save();


    return res.status(200).json({

      success: true,

      message:
        "Profile updated successfully",

      data: {

        id:
          user._id,

        firebaseUid:
          user.firebaseUid,

        name:
          user.name,

        email:
          user.email,

        profileImage:
          user.profileImage,

        role:
          user.role

      }

    });

  }

  catch (error) {

    console.error(
      "❌ Update profile error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Failed to update profile",

      error:
        error.message

    });

  }

};



// =========================
// GET SAVED ARTICLES
// =========================

const getSavedArticles = async (req, res) => {

    try {

        const user =
            await User.findOne({
                firebaseUid: req.user.uid
            }).populate("savedArticles");

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        return res.status(200).json({
            success: true,
            count: user.savedArticles.length,
            data: user.savedArticles
        });

    } catch (error) {

        console.error(
            "❌ Get saved articles error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch saved articles",
            error: error.message
        });

    }

};


// =========================
// SAVE ARTICLE
// =========================

const saveArticle = async (req, res) => {

    try {

        const user =
            await User.findOne({
                firebaseUid: req.user.uid
            });

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }


        const article =
            await Article.findById(
                req.params.articleId
            );

        if (!article) {

            return res.status(404).json({
                success: false,
                message: "Article not found"
            });

        }


        const alreadySaved =
            user.savedArticles.some(
                (id) =>
                    id.toString() ===
                    article._id.toString()
            );


        if (!alreadySaved) {

            user.savedArticles.push(
                article._id
            );

            await user.save();

        }


        return res.status(200).json({

            success: true,

            message:
                alreadySaved
                    ? "Article already saved"
                    : "Article saved successfully",

            data: article

        });

    } catch (error) {

        console.error(
            "❌ Save article error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to save article",

            error:
                error.message

        });

    }

};


// =========================
// REMOVE SAVED ARTICLE
// =========================

const removeSavedArticle = async (req, res) => {

    try {

        const user =
            await User.findOne({
                firebaseUid: req.user.uid
            });

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }


        user.savedArticles =
            user.savedArticles.filter(
                (id) =>
                    id.toString() !==
                    req.params.articleId
            );


        await user.save();


        return res.status(200).json({

            success: true,

            message:
                "Article removed from saved articles"

        });

    } catch (error) {

        console.error(
            "❌ Remove saved article error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to remove saved article",

            error:
                error.message

        });

    }

};

module.exports = {
    getProfile,
    updateProfile,
    getSavedArticles,
    saveArticle,
    removeSavedArticle
};

