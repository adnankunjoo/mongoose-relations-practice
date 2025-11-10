const mongoose = require('mongoose');
const { Schema } = mongoose;

const MemberSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  role: String
}, { _id: false });

const TeamSchema = new Schema({
  name: { type: String, required: true },
  members: [MemberSchema],
  projects: [{ type: Schema.Types.ObjectId, ref: 'Project' }]
}, { timestamps: true });

module.exports = mongoose.model('Team', TeamSchema);
