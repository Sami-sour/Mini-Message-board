const express = require("express");
const {handleHomePageMessage, handleNewMessage, handleFormSubmission} = require("../controllers/message");
const router = express.Router();


router.get("/", handleHomePageMessage);
router.get("/new", handleNewMessage);
router.post("/new", handleFormSubmission)



module.exports = router;