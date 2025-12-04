// ops.js
// Purpose: Implement the series of CRUD operations requested using Mongoose.
// Each function follows the specified behavior and uses Node-style callbacks.

import { Person } from './models/person.js';

// Create and Save a Record of a Model
// Creates a Person document and saves it, invoking callback(err, data)
export function createAndSavePerson(personData, callback) {
  // Validate input shape matches schema types (basic assumption here)
  const person = new Person(personData);
  person.save(function(err, data) {
    // Pass any error or the saved document to the callback
    return callback(err, data);
  });
}

// Create Many Records with Model.create(arrayOfPeople)
export function createManyPeople(arrayOfPeople, callback) {
  Person.create(arrayOfPeople, function(err, docs) {
    // docs is an array of created documents
    return callback(err, docs);
  });
}

// Use model.find() to Search Your Database
// Find all people having a given name
export function findPeopleByName(name, callback) {
  Person.find({ name }, function(err, docs) {
    return callback(err, docs);
  });
}

// Use model.findOne() to Return a Single Matching Document from Your Database
// Find one person who has a certain food in favoriteFoods
export function findOneByFood(food, callback) {
  Person.findOne({ favoriteFoods: food }, function(err, doc) {
    return callback(err, doc);
  });
}

// Use model.findById() to Search Your Database By _id
export function findPersonById(personId, callback) {
  Person.findById(personId, function(err, doc) {
    return callback(err, doc);
  });
}

// Perform Classic Updates by Running Find, Edit, then Save
// Add "hamburger" to favoriteFoods for a person by id, then save
export function addHamburgerAndSave(personId, callback) {
  Person.findById(personId, function(err, person) {
    if (err) return callback(err);
    if (!person) return callback(null, null);

    // Push the new food and save
    person.favoriteFoods.push('hamburger');
    // Since favoriteFoods is [String], no need to markModified
    person.save(function(saveErr, updated) {
      return callback(saveErr, updated);
    });
  });
}

// Perform New Updates on a Document Using model.findOneAndUpdate()
// Find a person by name and set age to 20; return updated doc
export function setAgeByName(personName, callback) {
  Person.findOneAndUpdate(
    { name: personName },
    { $set: { age: 20 } },
    { new: true },
    function(err, updated) {
      return callback(err, updated);
    }
  );
}

// Delete One Document Using model.findByIdAndRemove
export function deletePersonById(personId, callback) {
  Person.findByIdAndRemove(personId, function(err, removed) {
    return callback(err, removed);
  });
}

// MongoDB and Mongoose - Delete Many Documents with model.remove()
// Delete all people whose name is "Mary"
export function removeManyMary(callback) {
  Person.remove({ name: 'Mary' }, function(err, result) {
    // result is a JSON object with operation outcome
    return callback(err, result);
  });
}

// Chain Search Query Helpers to Narrow Search Results
// Find people who like burritos, sort by name, limit to 2, hide age
export function queryBurritoLovers(callback) {
  Person.find({ favoriteFoods: 'burrito' })
    .sort({ name: 1 })
    .limit(2)
    .select({ age: 0 }) // exclude age
    .exec(function(err, data) {
      return callback(err, data);
    });
}
