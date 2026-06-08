# MongoDB Get Started

## What is MongoDB?

MongoDB is a **NoSQL document database**. Instead of rows/tables, it stores JSON-like documents.

```
SQL (MySQL)                 MongoDB
─────────────────────       ─────────────────────
Database                    Database
  └── Table                   └── Collection
        └── Row                     └── Document
              └── Column                  └── Field

users table:                users collection:
┌────┬──────┬──────┐        { _id: ObjectId,
│ id │ name │ age  │          name: "Kibria",
├────┼──────┼──────┤          age: 25,
│  1 │Kibria│  25  │          skills: ["JS","Node"] ← nested!
└────┴──────┴──────┘        }
```

## Why MongoDB?

- **Flexible schema** — no rigid column structure
- **JSON native** — perfect for JS/Node.js
- **Scalable** — easy horizontal scaling
- **Embedded documents** — store related data together
- **Fast reads** — denormalized data

## Install MongoDB (Ubuntu/WSL)

```bash
# MongoDB 4.4 (AVX-free, works on older CPUs)
wget -qO - https://www.mongodb.org/static/pgp/server-4.4.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/4.4 multiverse" | \
  sudo tee /etc/apt/sources.list.d/mongodb-org-4.4.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo service mongod start
sudo service mongod status
```

## MongoDB Shell

```bash
mongosh         # modern shell
mongo           # legacy shell

> show dbs                   # list databases
> use myapp                  # switch/create db
> show collections           # list collections
> db.users.find()            # query collection
> exit
```

## MongoDB Compass (GUI)

Connect to: `mongodb://localhost:27017`

```
Compass
  └── localhost:27017
        └── myapp (database)
              ├── users (collection)
              ├── products (collection)
              └── orders (collection)
```

## Document Structure

```json
{
  "_id": "ObjectId('64a1f2b3c4d5e6f7a8b9c0d1')",
  "name": "Kibria",
  "email": "kibria@example.com",
  "age": 25,
  "address": {
    "city": "Lahore",
    "country": "Pakistan"
  },
  "skills": ["JavaScript", "Node.js", "MongoDB"],
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

## MongoDB vs SQL Summary

| Concept | SQL | MongoDB |
|---------|-----|---------|
| Store | Table | Collection |
| Record | Row | Document |
| Column | Column | Field |
| Query | SELECT | find() |
| Join | JOIN | $lookup / populate |
| Schema | Rigid | Flexible |

## Summary

```
MongoDB = NoSQL document database
Document = JSON object with _id
Collection = group of documents
No schema required (but use one in Mongoose)

Start: sudo service mongod start
Shell: mongosh → use myapp → db.users.find()
```
