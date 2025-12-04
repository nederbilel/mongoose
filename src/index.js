// index.js
// Purpose: Minimal runner to demonstrate the Mongoose operations.
// Usage: Run with flags to execute different operations. See README for examples.
// Note: Ensure your `.env` has MONGO_URI set in quotes.

import { connectDB } from '../config/db.js';
import {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  addHamburgerAndSave,
  setAgeByName,
  deletePersonById,
  removeManyMary,
  queryBurritoLovers,
} from './ops.js';

// Simple CLI flag parsing for demonstration
const args = process.argv.slice(2);

async function main() {
  try {
    await connectDB();
    const flag = args[0] || 'help';

    switch (flag) {
      case 'create-one': {
        // Create a single person and save
        const personData = { name: 'John Doe', age: 30, favoriteFoods: ['pizza', 'salad'] };
        createAndSavePerson(personData, (err, data) => {
          if (err) console.error('Error:', err);
          else console.log('Created person:', data);
          process.exit(0);
        });
        break;
      }
      case 'create-many': {
        // Create several people using Model.create
        const arrayOfPeople = [
          { name: 'Mary', age: 25, favoriteFoods: ['burrito', 'pasta'] },
          { name: 'John', age: 40, favoriteFoods: ['sushi'] },
          { name: 'Alice', age: 19, favoriteFoods: ['hamburger'] },
        ];
        createManyPeople(arrayOfPeople, (err, docs) => {
          if (err) console.error('Error:', err);
          else console.log('Created people:', docs.length);
          process.exit(0);
        });
        break;
      }
      case 'find-by-name': {
        const name = args[1] || 'John';
        findPeopleByName(name, (err, docs) => {
          if (err) console.error('Error:', err);
          else console.log('Found people:', docs);
          process.exit(0);
        });
        break;
      }
      case 'find-one-by-food': {
        const food = args[1] || 'burrito';
        findOneByFood(food, (err, doc) => {
          if (err) console.error('Error:', err);
          else console.log('Found one by food:', doc);
          process.exit(0);
        });
        break;
      }
      case 'find-by-id': {
        const id = args[1];
        if (!id) throw new Error('Provide an _id as second arg');
        findPersonById(id, (err, doc) => {
          if (err) console.error('Error:', err);
          else console.log('Found by id:', doc);
          process.exit(0);
        });
        break;
      }
      case 'add-hamburger': {
        const id = args[1];
        if (!id) throw new Error('Provide an _id as second arg');
        addHamburgerAndSave(id, (err, updated) => {
          if (err) console.error('Error:', err);
          else console.log('Updated person:', updated);
          process.exit(0);
        });
        break;
      }
      case 'set-age-20': {
        const name = args[1] || 'John';
        setAgeByName(name, (err, updated) => {
          if (err) console.error('Error:', err);
          else console.log('Age set to 20:', updated);
          process.exit(0);
        });
        break;
      }
      case 'delete-by-id': {
        const id = args[1];
        if (!id) throw new Error('Provide an _id as second arg');
        deletePersonById(id, (err, removed) => {
          if (err) console.error('Error:', err);
          else console.log('Removed person:', removed);
          process.exit(0);
        });
        break;
      }
      case 'remove-mary': {
        removeManyMary((err, result) => {
          if (err) console.error('Error:', err);
          else console.log('Remove result:', result);
          process.exit(0);
        });
        break;
      }
      case 'burrito-query': {
        queryBurritoLovers((err, data) => {
          if (err) console.error('Error:', err);
          else console.log('Burrito lovers (limited):', data);
          process.exit(0);
        });
        break;
      }
      default: {
        console.log('Usage:');
        console.log('  node src/index.js create-one');
        console.log('  node src/index.js create-many');
        console.log('  node src/index.js find-by-name <name>');
        console.log('  node src/index.js find-one-by-food <food>');
        console.log('  node src/index.js find-by-id <id>');
        console.log('  node src/index.js add-hamburger <id>');
        console.log('  node src/index.js set-age-20 <name>');
        console.log('  node src/index.js delete-by-id <id>');
        console.log('  node src/index.js remove-mary');
        console.log('  node src/index.js burrito-query');
        process.exit(0);
      }
    }
  } catch (e) {
    console.error('Startup error:', e);
    process.exit(1);
  }
}

main();
