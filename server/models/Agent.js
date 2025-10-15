const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Agent name is required'],
    trim: true
  },
  specialty: {
    type: String,
    required: [true, 'Agent specialty is required'],
    enum: ['design', 'development', 'research'],
    trim: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'inactive'
  },
  performance: {
    type: Number,
    default: 85,
    min: 0,
    max: 100
  },
  avatar: {
    type: String,
    default: function() {
      // Generate avatar URL based on name
      const encodedName = encodeURIComponent(this.name.replace(' ', '+'));
      const backgroundColor = this.specialty === 'design' ? '6366f1' :
                              this.specialty === 'development' ? '22c55e' :
                              'ef4444';
      return `https://ui-avatars.com/api/?name=${encodedName}&background=${backgroundColor}&color=fff`;
    }
  },
  description: {
    type: String,
    required: [true, 'Agent description is required'],
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

const Agent = mongoose.model('Agent', agentSchema);

module.exports = Agent;