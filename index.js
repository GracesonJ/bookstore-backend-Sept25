// 7. import dotenv
require("dotenv").config()

// 1. import express
const express = require("express")

// import router
const router = require("./router")

// 5. import cors
const cors = require("cors")
const applicationMiddleware = require("./middlewares/applicationMiddleware")

// import connecting file
require("./connection")

// 2. to create server
const BookStoreServer = express()

// 6. tell server to use CORS
BookStoreServer.use(cors())

// 8. parse data - middleware
BookStoreServer.use(express.json())
// BookStoreServer.use(applicationMiddleware)

// tell server to use port
BookStoreServer.use(router)

BookStoreServer.use("/uploadImages", express.static("./imageUploads"))


// 3. Port
const PORT = 3000

// 4. tell server to listen 
BookStoreServer.listen(PORT, () => {
    console.log(`Bookstore Server started at PORT ${PORT}, and waiting for client Request`);
})

BookStoreServer.get("/", (req, res) => {
    res.status(200).send("Bookstore Server Started and waiting for client Request")
})

BookStoreServer.post("/", (req, res) => {
    res.status(200).send("This is POST Request")
})