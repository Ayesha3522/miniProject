const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const db = `mongodb+srv://RESUME:RESUME@resume-collections.uk1cbik.mongodb.net/`
router.get("/",(req,res) => {
    res.send("This is from API Routes");
});
