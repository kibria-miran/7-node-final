# Node.js MongoDB Sort

```js
// Ascending: 1, Descending: -1
const users = await User.find().sort({ name: 1 });
const latest = await Post.find().sort({ createdAt: -1 });
const sorted = await Product.find().sort({ price: -1, name: 1 });
```

## sort() + limit() = Top N

```js
const topProducts = await Product
  .find({ inStock: true })
  .sort({ sales: -1 })
  .limit(5);
```
