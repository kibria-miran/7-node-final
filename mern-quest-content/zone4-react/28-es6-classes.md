# ES6 Classes in React

## ES6 Class Basics

```js
class Animal {
  constructor(name, sound) {
    this.name  = name
    this.sound = sound
  }

  speak() {
    return `${this.name} says ${this.sound}!`
  }

  static create(name, sound) {
    return new Animal(name, sound)
  }
}

const dog = new Animal('Rex', 'woof')
dog.speak()         // Rex says woof!
Animal.create(...)  // static method
```

## Inheritance

```js
class Dog extends Animal {
  constructor(name) {
    super(name, 'woof')   // call parent constructor
    this.tricks = []
  }

  learn(trick) {
    this.tricks.push(trick)
  }

  speak() {
    return `${super.speak()} (a dog)`  // call parent method
  }
}

const dog = new Dog('Buddy')
dog.speak()         // Buddy says woof! (a dog)
dog.learn('sit')
```

## Class in React (Component)

```jsx
class Counter extends React.Component {
  // Class field (modern syntax)
  state = { count: 0 }

  // Arrow function class field — 'this' always bound
  increment = () => {
    this.setState(prev => ({ count: prev.count + 1 }))
  }

  decrement = () => {
    this.setState(prev => ({ count: prev.count - 1 }))
  }

  render() {
    return (
      <div>
        <p>{this.state.count}</p>
        <button onClick={this.increment}>+</button>
        <button onClick={this.decrement}>-</button>
      </div>
    )
  }
}
```

## Getters and Setters

```js
class Temperature {
  #celsius   // private field

  constructor(celsius) {
    this.#celsius = celsius
  }

  get fahrenheit() {
    return this.#celsius * 9/5 + 32
  }

  set fahrenheit(f) {
    this.#celsius = (f - 32) * 5/9
  }

  get celsius() { return this.#celsius }
  set celsius(c) { this.#celsius = c }
}

const temp = new Temperature(25)
temp.fahrenheit         // 77
temp.fahrenheit = 100
temp.celsius            // 37.7...
```

## Private Fields (#)

```js
class BankAccount {
  #balance = 0

  deposit(amount) {
    if (amount <= 0) throw new Error('Invalid amount')
    this.#balance += amount
  }

  get balance() { return this.#balance }
}

const account = new BankAccount()
account.deposit(100)
account.balance      // 100
account.#balance     // ❌ SyntaxError — private!
```

## Classes vs Functions for React

```
Class Components:
  ✅ Error boundaries (unique use case)
  ✅ Legacy codebase compatibility
  ❌ More verbose
  ❌ 'this' binding issues

Function Components:
  ✅ Simpler, less code
  ✅ Hooks (useState, useEffect...)
  ✅ Easier to test
  ✅ Modern React standard

→ Always use function components for new code
```

## Summary

```js
class Name extends Parent {
  #privateField = value         // private
  publicField = value           // public class field

  constructor(args) {
    super(args)                 // required if extending
  }

  method() { ... }
  arrowMethod = () => { ... }  // 'this' always bound
  static staticMethod() { ... }

  get prop() { return this.#val }
  set prop(v) { this.#val = v }
}

new Name(args)      → create instance
instance.method()   → call method
Name.staticMethod() → call static
```
