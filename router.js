const express = require("express")
const { registerController, loginController, updateUserProfileController, updateAdminProfileController, getAllUsersController, googleLoginController } = require("./controller/userController")
const { addBookController, getHomeBooksController, getAllBooksController, getAllUserAddedBooksController, removeUserAddedBook, getUserBoughtBookController, viewBookController, approveBookController, makePaymentController } = require("./controller/bookController")
const jwtMiddleware = require("./middlewares/jwtMiddleware")
const multerConfig = require("./middlewares/imageMulterMiddleware")
const adminjwtMiddleware = require("./middlewares/AdminJWTMiddleware")
const router = express.Router()

// Register
router.post("/register", registerController)

// login
router.post("/login", loginController)

// google login
router.post("/google-login", googleLoginController)

// add Book
router.post("/add-book", jwtMiddleware, multerConfig.array("uploadImages", 3), addBookController)

// get home books
router.get("/home-books", getHomeBooksController)

// get all books
router.get("/all-books", jwtMiddleware, getAllBooksController)

// get all user added books
router.get("/user-books", jwtMiddleware, getAllUserAddedBooksController)

// remove user added books
router.delete("/remove-book/:id", jwtMiddleware, removeUserAddedBook)

// get user brought book 
router.get("/user-boughtbook", jwtMiddleware, getUserBoughtBookController
)

// view book details
router.get("/view-book/:id", jwtMiddleware, viewBookController)

// update user profile
router.put("/update-profile", jwtMiddleware, multerConfig.single("profileImage"), updateUserProfileController)


// payment
router.post("/make-payment", jwtMiddleware, makePaymentController)


// ------------ admin ------------------

// all books - admin
router.get("/admin-allbooks", adminjwtMiddleware, getAllBooksController)

// update Book Status
router.put("/admin-updatebook/:id", adminjwtMiddleware, approveBookController)

// update Admin Profile
router.put("/admin-updateprofile", adminjwtMiddleware, multerConfig.single("profileImage"), updateAdminProfileController)

// get all users
router.get("/admin-allusers", adminjwtMiddleware, getAllUsersController)


module.exports = router

