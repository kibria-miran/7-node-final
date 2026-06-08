# MongoDB Create a Database

## Databases are Created Automatically

```bash
# In mongosh
use myapp        # switches to (or creates) "myapp" db
                 # doesn't actually create until you insert data

db.users.insertOne({ name: "Kibria" })
# Now "myapp" database actually exists
```

## Via Node.js / Mongoose

```js
// Mongoose creates the DB on first write
mongoose.connect('mongodb://localhost:27017/myapp');
// DB "myapp" created when first document is saved
```

## List & Drop Databases

```bash
# mongosh
show dbs                     # list all databases
db                           # current database name
db.dropDatabase()            # drop current database
```

```js
// Node.js native driver
const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');
await client.connect();

const adminDb = client.db().admin();
const { databases } = await adminDb.listDatabases();
databases.forEach(db => console.log(db.name));
```

## Database Naming

```
✅  myapp
✅  mern_quest
✅  ecommerce2024
❌  my app       ← no spaces
❌  $myapp       ← no $ prefix
❌  system.*     ← reserved
```

## Summary

```
use dbname          → select/create DB (mongosh)
mongoose.connect()  → auto-creates on first insert
show dbs            → list databases
db.dropDatabase()   → delete current DB
```
