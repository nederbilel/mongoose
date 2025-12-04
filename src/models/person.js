// models/person.js
// Purpose: Define the Person schema and model according to the requirements.
// Fields: name (required string), age (number), favoriteFoods (array of strings).
// Extras: Add simple validators and defaults for demonstration.

import mongoose from '../../config/db.js';

const { Schema } = mongoose;

// Define the schema using basic types and validators
const PersonSchema = new Schema({
  name: {
    type: String,
    required: true, // name is required
    trim: true,
    minlength: 1,
  },
  age: {
    type: Number,
    min: 0,
    max: 120,
  },
  favoriteFoods: {
    type: [String], // explicitly an array of strings
    default: [],
  },
}, {
  timestamps: true, // keep creation and update timestamps
});

// Export the model
export const Person = mongoose.model('Person', PersonSchema);
