const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  duration: {
    type: Number,
    required: true,
    min: 1,
    max: 1440
  },
  date: {
    type: Date,
    default: Date.now,
    get: function(date) {
      return date.toDateString(); // Format "Mon Jan 01 1990"
    }
  }
}, { _id: false });

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  log: {
    type: [exerciseSchema],
    default: []
  }
}, { 
  timestamps: true,
  toJSON: { getters: true, virtuals: true }
});

// Virtual pour le count (exigence 10)
userSchema.virtual('count').get(function() {
  return this.log ? this.log.length : 0;
});

module.exports = mongoose.model('User', userSchema);