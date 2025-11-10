const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Team = require('../models/Team');
const Task = require('../models/Task');

// Get all tasks for a project including team
router.get('/projects/:id/tasks', async (req, res) => {
  const tasks = await Task.find({ project: req.params.id })
    .populate('assignedTeam', 'name members')
    .lean();
  res.json(tasks);
});

// Get all teams working on a project
router.get('/projects/:id/teams', async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('teams', 'name members')
    .lean();
  res.json(project?.teams || []);
});

// Get detailed task info (project + team)
router.get('/tasks/:id/detail', async (req, res) => {
  const task = await Task.findById(req.params.id)
    .populate('project', 'name description')
    .populate({
      path: 'assignedTeam',
      select: 'name members'
    })
    .lean();
  res.json(task);
});

module.exports = router;
