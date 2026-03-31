const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/create', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).send(user);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .send({ message: 'There was a problem trying to create a user' });
  }
});

router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).send(users);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .send({ message: 'There was a problem trying to get users' });
  }
});

router.get('/id/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }

    res.status(200).send(user);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .send({ message: 'There was a problem trying to get the user' });
  }
});

router.put('/id/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });

    if (!updatedUser) {
      return res.status(404).send({ message: 'User not found' });
    }

    res.status(200).send(updatedUser);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .send({ message: 'There was a problem trying to update the user' });
  }
});

router.delete('/id/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).send({ message: 'User not found' });
    }

    res.status(200).send({ message: 'User deleted successfully' });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .send({ message: 'There was a problem trying to delete the user' });
  }
});

module.exports = router;
