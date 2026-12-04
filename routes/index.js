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

// Limits for comment submissions
const MAX_NAME_LENGTH = 50;
const MAX_COMMENT_LENGTH = 1000;

// Retrieve comments and render the comments page
function showComments(req, res, options = {}) {
    const {
        status = 200,
        errorMessage = null,
        name = '',
        comment = ''
    } = options;

    const sql = `
        SELECT id, name, comment, created_at
        FROM comments
        ORDER BY created_at DESC
        LIMIT 10
    `;

    req.db.query(sql, (err, results) => {
        if (err) {
            console.error('Error retrieving comments:', err);

            return res.status(503).render('comments', {
                title: 'Customer Comments',
                page: 'comments',
                comments: [],
                errorMessage: 'Comments are temporarily unavailable. Please try again later.',
                name,
                comment
            });
        }

        res.status(status).render('comments', {
            title: 'Customer Comments',
            page: 'comments',
            comments: results,
            errorMessage,
            name,
            comment
        });
    });
}