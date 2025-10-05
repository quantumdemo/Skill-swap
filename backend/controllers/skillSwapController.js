const SkillSwap = require('../models/SkillSwap');

const createSkillSwap = async (req, res) => {
  const { responder, skillOffered, skillRequested } = req.body;
  try {
    const newSkillSwap = new SkillSwap({
      requester: req.user.id,
      responder,
      skillOffered,
      skillRequested,
    });
    const skillSwap = await newSkillSwap.save();
    res.json(skillSwap);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

const getSkillSwaps = async (req, res) => {
  try {
    const skillSwaps = await SkillSwap.find({
      $or: [{ requester: req.user.id }, { responder: req.user.id }],
    }).populate('requester responder', 'name');
    res.json(skillSwaps);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

const updateSkillSwapStatus = async (req, res) => {
  const { status } = req.body;
  try {
    let skillSwap = await SkillSwap.findById(req.params.id);
    if (!skillSwap) {
      return res.status(404).json({ msg: 'Skill swap not found' });
    }
    if (skillSwap.responder.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    skillSwap.status = status;
    await skillSwap.save();
    res.json(skillSwap);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

module.exports = {
  createSkillSwap,
  getSkillSwaps,
  updateSkillSwapStatus,
};