## Reflection Questions

### Q1. Why is a pure function easier to test in a banking application?

A pure function gives the same output for the same input every time. It does not change outside data, such as account balances or global variables. Since there are no side effects, we can easily test it with different inputs and check the expected results.

### Q2. When would you choose `bind()` instead of calling the method directly?

I would use `bind()` when passing a method as a callback or event handler and I need to keep `this` pointing to the correct object. When a method is passed separately, it can lose its original `this` context. Calling the method directly works fine when it is called through its object.

### Q3. What is the difference between a first-class function and a higher-order function?

A first-class function means JavaScript treats functions like regular values. We can store them in variables, pass them as arguments, or return them from other functions.
A higher-order function is a function that takes another function as an argument or returns a function.

### Q4. What is the difference between currying and `bind()`? When would you use each one?

Currying breaks a function into smaller functions that accept arguments one at a time, such as `createFeeCalculator(0.015)(1000)`.
`bind()` creates a new function with a fixed `this` context and can also pre-fill arguments.
I would use currying to create reusable calculators or helper functions, while `bind()` is useful when I need to preserve `this` in callbacks.

### Q5. Why do teams prefer composition over deep inheritance hierarchies in permission systems?

Employees often need different combinations of roles, such as viewing accounts and checking audit logs. Creating separate classes for every role combination can make the code complicated and difficult to maintain.Composition allows us to combine small, reusable capabilities based on what each employee needs without creating a large class hierarchy.