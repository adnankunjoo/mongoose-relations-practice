const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('../models/Project');
const Team = require('../models/Team');
const Task = require('../models/Task');

dotenv.config();

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await Project.deleteMany({});
  await Team.deleteMany({});
  await Task.deleteMany({});

  const teamA = await Team.create({ name: 'Alpha Team' });
  const teamB = await Team.create({ name: 'Beta Team' });

  const project = await Project.create({
    name: 'AI Development',
    description: 'Build AI backend',
    teams: [teamA._id, teamB._id]
  });

  await teamA.updateOne({ $push: { projects: project._id } });
  await teamB.updateOne({ $push: { projects: project._id } });

  await Task.create([
    { title: 'Design Database', project: project._id, assignedTeam: teamA._id },
    { title: 'Build API', project: project._id, assignedTeam: teamB._id },
    { title: 'Testing', project: project._id, assignedTeam: teamA._id }
  ]);

  console.log('Seed completed!');
  await mongoose.disconnect();
}

seed();
