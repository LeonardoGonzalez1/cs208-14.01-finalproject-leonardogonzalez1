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

// Display the comments page
router.get('/comments', (req, res) => {
    showComments(req, res);
});

// Get and save a customer comment
router.post('/comments', (req, res) => {
    const name = typeof req.body.name === 'string'
        ? req.body.name.trim()
        : '';

    const comment = typeof req.body.comment === 'string'
        ? req.body.comment.trim()
        : '';

    // Server-side validation
    if (!name || !comment) {
        return showComments(req, res, {
            status: 400,
            errorMessage: 'Please enter both your name and a comment.',
            name,
            comment
        });
    }

    if (name.length > MAX_NAME_LENGTH) {
        return showComments(req, res, {
            status: 400,
            errorMessage: 'Your name must be 50 characters or fewer.',
            name,
            comment
        });
    }

    if (comment.length > MAX_COMMENT_LENGTH) {
        return showComments(req, res, {
            status: 400,
            errorMessage: 'Your comment must be 1,000 characters or fewer.',
            name,
            comment
        });
    }

     // Parameterized query protects against SQL injection
    const sql = `
        INSERT INTO comments (name, comment)
        VALUES (?, ?)
    `;

    req.db.query(sql, [name, comment], (err) => {
        if (err) {
            console.error('Error saving comment:', err);

            return showComments(req, res, {
                status: 503,
                errorMessage: 'We could not submit your comment right now. Please try again later.',
                name,
                comment
            });
        }

        // Redirect after successful submission
        res.redirect('/comments');
    });
});
