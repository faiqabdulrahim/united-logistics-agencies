const express = require('express');
const router = express.Router();

// Home page
router.get('/', (req, res) => {
  res.render('index');
});

// Exports page
router.get('/exports', (req, res) => {
  res.render('exports');
});

// Imports page
router.get('/imports', (req, res) => {
  res.render('imports');
});

// Sales page
router.get('/sales', (req, res) => {
  res.render('sales');
});

// Accounts page
router.get('/accounts', (req, res) => {
  res.render('accounts');
});

// Information page
router.get('/information', (req, res) => {
  res.render('information');
});

// Team page
router.get('/team', (req, res) => {
  res.render('team');
});

// Our Advantages page
router.get('/advantages', (req, res) => {
  res.render('advantages');
});

// Our Solutions page
router.get('/solutions', (req, res) => {
  res.render('solutions');
});

// Our Effectiveness page
router.get('/effectiveness', (req, res) => {
  res.render('effectiveness');
});

module.exports = router;
