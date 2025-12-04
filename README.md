# Mongoose Checkpoint

This project demonstrates common MongoDB/Mongoose tasks: connecting, creating, querying, updating, deleting, and chaining query helpers.

## Setup

1. Install dependencies:

```powershell
npm install
```

2. Create your `.env` from the example and set `MONGO_URI` in quotes with no spaces around `=`:

```powershell
Copy-Item .env.example .env
# Edit .env and set your Atlas URI like:
# MONGO_URI="mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/myDatabase?retryWrites=true&w=majority"
```

## Run

Use the CLI flags to run specific operations:

```powershell
# Create a single person
node src/index.js create-one

# Create several people
node src/index.js create-many

# Find by name
node src/index.js find-by-name John

# Find one by favorite food
node src/index.js find-one-by-food burrito

# Find by _id
node src/index.js find-by-id <id>

# Add "hamburger" to favoriteFoods for a person
node src/index.js add-hamburger <id>

# Set age to 20 for a person by name
node src/index.js set-age-20 John

# Delete person by _id
node src/index.js delete-by-id <id>

# Remove all people named Mary
node src/index.js remove-mary

# Burrito lovers: find, sort by name, limit 2, hide age
node src/index.js burrito-query
```

## Notes

- Connection uses `mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })` as requested.
- The `Person` schema uses basic types: `name` (required `String`), `age` (`Number`), `favoriteFoods` (`[String]`).
- All operations are implemented with Node-style callbacks and include comments in code.
- Ensure your Atlas cluster IP access rules allow connections from your environment.
