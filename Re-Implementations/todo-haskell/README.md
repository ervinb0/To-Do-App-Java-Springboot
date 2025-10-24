# Todo Filtering (Haskell)

This project is a standalone Haskell reimplementation of the todo filtering and grouping logic from a full-stack React + Java todo application. It focuses specifically on:

- Filtering todos by completion status.
- Filtering todos by priority level.
- Filtering todos by both completion status and priority level.
- Grouping todos by folder name.
- Checking if todos are overdue or due soon.

---

## 🚀 Features

- `filterByStatusString`: Filter todos by completion status (`"all"`, `"completed"`, or `"incomplete"`).
- `filterByPriority`: Filter todos by priority level (`"none"`, `"high"`, `"medium"`, or `"low"`).
- `filterByFolder`: Filter todos by folder name.
- `isOverdue` & `isDueSoon`: Checking if todos are overdue or due soon.
  These filters simulate the filtering and checking logic of the original Java app.

---

## 📋 Project Structure

- `src/Todo.hs`: Core logic module defining `Todo` and the filtering/checking functions.
- `app/Main.hs`: Example executable demonstrating usage.
- `test/TodoTest.hs`: Test script with sample todos and test cases.

---

## ⚙️ Prerequisites

- Install [GHC (Glasgow Haskell Compiler)](https://www.haskell.org/ghcup/)
- Install [Stack](https://docs.haskellstack.org/en/stable/README/) (recommended for dependency management and building)

---

## 💻 Running the Project

### Using Stack (Recommended)

1. Make sure your project has the following structure:

   - `src/Todo.hs`
   - `app/Main.hs`
   - `test/TodoTest.hs`

2. Ensure your `package.yaml` or `.cabal` file includes the `time` and `base` dependencies.

3. To build the project:

```bash
   stack build
```

4. To run the example executable (Main.hs):

```bash
   stack run
```

5. To run the test file interactively:

```bash
stack ghci test/TodoTest.hs
```

6. Or simply run tests with:

```bash
stack test
```

### Using `runghc`

If you prefer not to set up Stack and have all required packages installed globally, you can run your files directly:

```bash
runghc src/Todo.hs
runghc test/TodoTest.hs
```

Note: This method may require manually managing dependencies.

## 🧪 Testing

The test/TodoTest.hs file includes test cases that verify the filtering logic based on completion status.
To run it:

```bash
stack runghc test/TodoTest.hs
```

## 📦 Dependencies

- time (for date handling)
- base (for basic Haskell functionality)
- text (for string manipulation)
- containers (for list manipulation)
  Ensure all of these are listed in your .cabal or package.yaml under build-depends.

## 📖 Additional Notes

- The module naming must match the file names (Todo in Todo.hs, Main in Main.hs, etc.).
