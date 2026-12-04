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

// About Us page
router.get('/about', (req, res) => {
    res.render('about', {
        title: 'About Us',
        page: 'about'
    });
});

// Limits for comment and pagination
const MAX_NAME_LENGTH = 50;
const MAX_COMMENT_LENGTH = 1000;
const COMMENTS_PER_PAGE = 10;

// Retrieve comments and render the comments page
function showComments(req, res, options = {}) {
    const {
        status = 200,
        errorMessage = null,
        name = '',
        comment = ''
    } = options;

    // Determine which page the visitor wants to see
    const requestedPage = Number(req.query.page);

    const page = Number.isSafeInteger(requestedPage) && requestedPage > 0
        ? requestedPage
        : 1;

    // Count the total number of comments
    const countSql = 'SELECT COUNT(*) AS total FROM comments';

    req.db.query(countSql, (countError, countResults) => {
        if (countError) {
            console.error('Error counting comments:', countError);

            return res.status(503).render('comments', {
                title: 'Customer Comments',
                page: 'comments',
                comments: [],
                errorMessage: 'Comments are temporarily unavailable. Please try again later.',
                name,
                comment,
                currentPage: 1,
                totalPages: 1,
                hasPreviousPage: false,
                hasNextPage: false
            });
        }

        const totalComments = Number(countResults[0].total);
        const totalPages = Math.max(
            1,
            Math.ceil(totalComments / COMMENTS_PER_PAGE)
        );

        // Keep the requested page within the available pages
        const currentPage = Math.min(page, totalPages);

        // Calculate how many comments to skip
        const offset = (currentPage - 1) * COMMENTS_PER_PAGE;

        // Retrieve only the comments needed for this page
        const sql = `
            SELECT id, name, comment, created_at
            FROM comments
            ORDER BY created_at DESC, id DESC
            LIMIT ? OFFSET ?
        `;

        req.db.query(sql, [COMMENTS_PER_PAGE, offset], (err, results) => {
            if (err) {
                console.error('Error retrieving comments:', err);

                return res.status(503).render('comments', {
                    title: 'Customer Comments',
                    page: 'comments',
                    comments: [],
                    errorMessage: 'Comments are temporarily unavailable. Please try again later.',
                    name,
                    comment,
                    currentPage: 1,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false
                });
            }

            res.status(status).render('comments', {
                title: 'Customer Comments',
                page: 'comments',
                comments: results || [],
                errorMessage,
                name,
                comment,
                currentPage,
                totalPages,
                hasPreviousPage: currentPage > 1,
                hasNextPage: currentPage < totalPages
            });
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

module.exports = router;