const express = require('express');
const router = express.Router();
const {
  createSkillSwap,
  getSkillSwaps,
  updateSkillSwapStatus,
} = require('../controllers/skillSwapController');
const auth = require('../middleware/auth');

router.post('/', auth, createSkillSwap);
router.get('/', auth, getSkillSwaps);
router.put('/:id', auth, updateSkillSwapStatus);

module.exports = router;