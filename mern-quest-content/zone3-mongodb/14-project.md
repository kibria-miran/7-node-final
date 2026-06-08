# MongoDB $project

## $project — Shape Output Fields

Like SELECT in SQL. Include, exclude, rename, or compute new fields.

```js
// Include specific fields (1 = include)
{ $project: { name: 1, email: 1, _id: 0 } }

// Exclude specific fields (0 = exclude)
{ $project: { password: 0, __v: 0 } }
```

## Rename Fields

```js
{ $project: {
  username: "$name",       // rename name → username
  contact:  "$email",      // rename email → contact
  _id: 0
}}
```

## Computed Fields

```js
{ $project: {
  name: 1,
  // Full name from first + last
  fullName: { $concat: ["$firstName", " ", "$lastName"] },
  // Price with tax
  priceWithTax: { $multiply: ["$price", 1.2] },
  // Age from birthdate
  age: {
    $dateDiff: {
      startDate: "$birthDate",
      endDate: "$$NOW",
      unit: "year"
    }
  }
}}
```

## String Operators in $project

```js
{ $project: {
  nameUpper: { $toUpper: "$name" },
  nameLower: { $toLower: "$name" },
  shortBio:  { $substr: ["$bio", 0, 100] },        // first 100 chars
  tag:       { $concat: ["#", "$category"] }
}}
```

## Conditional Fields

```js
{ $project: {
  name: 1,
  status: {
    $cond: {
      if:   { $gte: ["$score", 80] },
      then: "pass",
      else: "fail"
    }
  },
  discount: {
    $ifNull: ["$discountPercent", 0]  // use 0 if field missing
  }
}}
```

## Summary

```
{ $project: { field: 1 } }          → include
{ $project: { field: 0 } }          → exclude
{ $project: { alias: "$field" } }   → rename
{ $project: { new: { $op: [...] } } } → compute
```
