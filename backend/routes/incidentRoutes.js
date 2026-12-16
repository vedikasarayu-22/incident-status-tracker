const express = require('express');
const router = express.Router();
const {
  getIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
} = require('../controllers/incidentController');

router.route('/').get(getIncidents).post(createIncident);
router.route('/:id').patch(updateIncident).delete(deleteIncident);

module.exports = router;
