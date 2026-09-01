const express = require("express");
const router = express.Router();

const homeController = require("../controllers/home.controller");

router.get("/", homeController.index);

router.get("/api/images", homeController.loadMore);

router.get('/blog' , function(req,res){
    res.render('blog/index')
})
router.get('/blog/chatgpt-vs-gemini-photo-editing' , function(req,res){
    res.render('blog/chatgpt-vs-gemini-photo-editing')
})
router.get('/blog/best-anime-style-prompts' , function(req,res){
    res.render('blog/best-anime-style-prompts')
})
router.get('/blog/gemini-photo-prompts-beginners-guide' , function(req,res){
    res.render('blog/gemini-photo-prompts-beginners-guide')
})

module.exports = router;