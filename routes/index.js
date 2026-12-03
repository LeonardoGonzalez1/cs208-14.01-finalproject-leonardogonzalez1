const express = require('express');
const router = express.Router();

// Landing page
router.get('/', (req, res) => {
    res.render('index', {
        title: 'Home',
        page: 'home'
    });
});

// Menu page
router.get('/menu', (req, res) => {
    res.render('menu', {
        title: 'Menu',
        page: 'menu'
    });
});

module.exports = router;

// About Us page
router.get('/about', (req, res) => {
    res.render('about', {
        title: 'About Us',
        page: 'about'
    });
});

// Customer Comments page
router.get('/comments', (req, res) => {
    res.render('comments', {
        title: 'Customer Comments',
        page: 'comments'
    });
});