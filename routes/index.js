var express = require('express');
var router = express.Router();

/* Home page */
router.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

/* About page */
router.get('/about', (req, res) => {
  res.render('about', { title: 'About Us' });
});

/* Contact page */
router.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact' });
});



/* Shipment detail pages */
router.get('/shipment1', (req, res) => {
  res.render('shipment1', { title: 'Shipment 1 Details' });
});
router.get('/shipment2', (req, res) => {
  res.render('shipment2', { title: 'Shipment 2 Details' });
});
router.get('/shipment3', (req, res) => {
  res.render('shipment3', { title: 'Shipment 3 Details' });
});
router.get('/shipment4', (req, res) => {
  res.render('shipment4', { title: 'Shipment 4 Details' });
});

/* Quote page */
router.get('/quote', (req, res) => {
  res.render('quote', { title: 'Get a Quote' });
});


router.get('/advantages', (req, res) => {
  res.render('advantages', { title: 'Advantages' });
});

router.get('/solutions', (req, res) => {
  res.render('solutions', { title: 'Solutions' });
});

router.get('/effectiveness', (req, res) => {
  res.render('effectiveness', { title: 'Effectiveness' });
});

module.exports = router;
