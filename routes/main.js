const express = require('express');
const router = express.Router();


// Define the full portfolio data array
const portfolio = [
    { id: 1, img: "/images/art1.jpg" },
    { id: 2, img: "/images/art2.jpg" },
    { id: 3, img: "/images/art3.jpg" },
    { id: 4, img: "/images/art4.jpg" },
    { id: 5, img: "/images/art5.jpg" },
    { id: 6, img: "/images/art6.jpg" },
    { id: 7, img: "/images/art7.jpg" },
    { id: 8, img: "/images/art8.jpg" },
    { id: 9, img: "/images/art8.jpg" },
    { id: 10, img: "/images/art0.jpg" }
];

router.get('/', (req, res) => {
    const pageData = {
        artistName: "YASEN GOUDA ",
        title: "The Quiet Space of Art.",
        portfolio: portfolio 
    };
    res.render('index', { data: pageData });
});

module.exports = router;