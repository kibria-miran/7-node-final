# Node.js MongoDB Create Database

In MongoDB, databases and collections are **created automatically** on first use.

```js
// Just connect to a database name — it gets created when data is inserted
mongoose.connect('mongodb://localhost:27017/mernquest');
// "mernquest" database created automatically ✅
```

```
No SQL needed:
CREATE DATABASE mernquest ← NOT needed in MongoDB
Just use it and it exists
```

## List Databases (Native Driver)

```js
const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb://localhost:27017');
await client.connect();

const admin = client.db().admin();
const dbs = await admin.listDatabases();
console.log(dbs.databases);

await client.close();
```
