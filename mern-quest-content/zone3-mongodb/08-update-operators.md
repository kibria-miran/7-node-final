# MongoDB Update Operators

## All Update Operators Reference

### Field Update Operators

```js
// $set — add or overwrite fields
await Product.updateOne({ _id: id }, {
  $set: {
    name: "New Name",
    "specs.ram": "32GB",    // ← dot notation for nested
    updatedAt: new Date()
  }
});

// $unset — delete fields
await User.updateOne({ _id: id }, {
  $unset: {
    resetToken: "",      // value doesn't matter, field is deleted
    resetExpiry: ""
  }
});

// $inc — increment/decrement numbers
await Post.updateOne({ _id: id }, {
  $inc: {
    views: 1,         // views + 1
    likes: 1,
    balance: -100     // balance - 100
  }
});

// $mul — multiply
await Product.updateOne({ _id: id }, {
  $mul: { price: 0.9 }   // 10% discount
});

// $min / $max — conditional update
await Game.updateOne({ _id: id }, {
  $max: { highScore: newScore }  // only updates if newScore > current
});

// $rename — rename a field
await User.updateMany({}, {
  $rename: { "fname": "firstName", "lname": "lastName" }
});
```

### Array Update Operators

```js
// $push — append to array
await Post.updateOne({ _id: id }, {
  $push: { comments: { user: "Alice", text: "Great post!" } }
});

// $push with modifiers
await User.updateOne({ _id: id }, {
  $push: {
    recentSearches: {
      $each: ["nodejs", "express"],   // add multiple
      $slice: -10,                     // keep last 10 only
      $position: 0                     // add at beginning
    }
  }
});

// $addToSet — add only if not in array (like a Set)
await User.updateOne({ _id: id }, {
  $addToSet: { roles: "moderator" }
});

// $pull — remove elements matching condition
await Post.updateOne({ _id: id }, {
  $pull: { tags: "draft" }
});

// Remove objects from array matching condition
await Order.updateOne({ _id: id }, {
  $pull: { items: { productId: "abc123" } }
});

// $pop — remove first or last
await User.updateOne({ _id: id }, {
  $pop: { notifications: -1 }  // remove oldest (first)
});
```

### Positional Operators

```js
// $ — update first matching array element
await Order.updateOne(
  { _id: orderId, "items.productId": "abc" },
  { $set: { "items.$.qty": 3 } }  // update matched item's qty
);

// $[] — update all array elements
await Post.updateOne({ _id: id }, {
  $set: { "comments.$[].approved": true }  // approve all comments
});

// $[identifier] — filtered array update
await Post.updateOne(
  { _id: id },
  { $set: { "comments.$[elem].approved": true } },
  { arrayFilters: [{ "elem.userId": userId }] }
);
```

## Practical Examples

```js
// Track last 5 logins
await User.findByIdAndUpdate(userId, {
  $push: {
    loginHistory: {
      $each: [{ ip: req.ip, time: new Date() }],
      $slice: -5   // keep last 5 entries
    }
  }
});

// Like/unlike a post
const post = await Post.findById(postId);
const hasLiked = post.likedBy.includes(userId);

await Post.findByIdAndUpdate(postId, hasLiked
  ? { $pull: { likedBy: userId }, $inc: { likes: -1 } }
  : { $addToSet: { likedBy: userId }, $inc: { likes: 1 } }
);
```

## Summary

```
Field:  $set $unset $inc $mul $min $max $rename
Array:  $push $pull $addToSet $pop
Array+: $each $slice $position $[elem]
```
