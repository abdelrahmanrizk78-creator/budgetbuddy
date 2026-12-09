# BudgetBuddy

## 1. Team

| # | Name | Student ID | Tutorial group | GitHub username |
|---|------|------------|----------------|-----------------|
| 1 | Abdelrahman Mohamed Rizk Mohamed Abdo | 16004715 | T5 | abdelrahmanrizk78-creator |
| 2 | Mohamed Tamer Baheer Ahmed Nasser | 16002118 | T5 | [username] |
| 3 | Omar Mohamed Ibrahem Ahmed Salem | 16006577 | T4 | [username] |
| 4 | Rayan Ashraf Mohamed Hazem Mostafa Osman | 16007994 | T4 | [username] |
| 5 | Yehia Hossamelddin Zoaroban | 16007348 | T3 | [username] |

## 2. The idea

BudgetBuddy is a personal finance web app for students and young people who lose track of where their money goes. A user writes down every expense, puts each one in a category that has a budget (for example Food: 3000 EGP), and sees straight away how much of each budget is spent and which ones are over. They can also set savings goals, such as a new laptop, and put money aside for them until the goal is reached.

## 3. The product

### 3.1 The full product

Everything the complete product could do:

- Register, log in and log out
- *(not built in this course)* A profile page: change your name or password, delete your account
- Record expenses with a title, amount, date and category; edit and delete them
- Budget categories with a budget each, and a bar that shows how much is spent
- Savings goals: set a target, add money over time, see the progress
- *(not built in this course)* Monthly budgets that reset every month, with a history of past months
- *(not built in this course)* Income tracking, and "money left this month"
- *(not built in this course)* Charts of spending by category and by month
- *(not built in this course)* Recurring expenses (rent, subscriptions) added automatically
- *(not built in this course)* Shared budgets for roommates or families, splitting a bill
- *(not built in this course)* Reminders when a category is close to its budget
- *(not built in this course)* Linking a bank card or mobile wallet to import expenses
- *(not built in this course)* Export to Excel or PDF

### 3.2 Use cases

| # | Use case | What the user does | What the user sees | What is stored in the database |
|---|----------|--------------------|--------------------|--------------------------------|
| 1 | Register and log in | Fills in name, email and password on the Register page, or email and password on the Log in page. Can log out from the header. | They land on their pages, and the header says "Hi, name". A wrong password shows "Wrong email or password". Pages that need a login send a logged-out user to the Log in page. | Register creates a `User` document with name, email and the **bcrypt hash** of the password. Log in reads it. |
| 2 | Add an expense | On "Add an expense", types what they paid for, the amount, the date, and picks one of their categories. | The Expenses page, with the new expense as a card and the new total spent. | Creates an `Expense` document: title, amount, date, category id, owner id. |
| 3 | Edit or delete an expense | Clicks Edit on an expense card, changes any field, and saves. Or clicks Delete and confirms. | The Expenses page with the changed expense, or without the deleted one, and the new total. | Updates or deletes that `Expense` document. Only its owner may (403 otherwise). |
| 4 | Manage budget categories | On Categories, adds a category with a name and a budget; edits its name or budget; or deletes it. | Each category as a card: "spent X of Y EGP", a bar that turns red, and "Over budget by ..." when over. | Creates, updates or deletes a `Category` document. Deleting one also deletes its expenses. |
| 5 | Savings goals | On Goals, adds a goal with a title and a target amount. Types an amount on a goal's card and clicks "Add money". Can delete a goal. | Each goal as a card: "saved X of Y EGP", a progress bar, and "Goal reached!" at the end. | Creates a `Goal` (saved starts at 0); "Add money" updates its `saved`; Delete removes it. |

## 4. Who owns what

| # | Use case | Owner | Their files |
|---|----------|-------|-------------|
| 1 | Register and log in | Abdelrahman Mohamed Rizk | `backend/models/User.js`, `controllers/authController.js`, `routes/authRoutes.js`, `middleware/auth.js`; `frontend/src/api/auth.js`, `api/authHeader.js`, `pages/LoginPage.jsx`, `pages/RegisterPage.jsx`, `components/Header.jsx`, `App.jsx` |
| 2 | Add an expense | Mohamed Tamer | `backend/models/Expense.js`, `controllers/expenseController.js` (`handleGetMine`, `handleCreate`), `routes/expenseRoutes.js`; `frontend/src/api/expenses.js`, `pages/ExpensesPage.jsx`, `pages/AddExpensePage.jsx` |
| 3 | Edit or delete an expense | Omar Mohamed (assigned) · built by Mohamed Tamer | `backend/controllers/expenseController.js` (`handleGetOne`, `handleUpdate`, `handleDelete`); `frontend/src/pages/EditExpensePage.jsx`, `components/ExpenseCard.jsx` |
| 4 | Manage budget categories | Rayan Ashraf | `backend/models/Category.js`, `controllers/categoryController.js`, `routes/categoryRoutes.js`; `frontend/src/api/categories.js`, `pages/CategoriesPage.jsx`, `components/CategoryCard.jsx`, `components/ProgressBar.jsx` |
| 5 | Savings goals | Yehia Zoaroban (assigned) · built by Abdelrahman Mohamed Rizk | `backend/models/Goal.js`, `controllers/goalController.js`, `routes/goalRoutes.js`; `frontend/src/api/goals.js`, `pages/GoalsPage.jsx`, `components/GoalCard.jsx` |

**Note:** Omar Mohamed Ibrahem Ahmed Salem and Yehia Hossamelddin Zoaroban have not taken part in the project so far and could not be reached. So that the application is complete, the other members built their use cases: use case 3 by Mohamed Tamer, and use case 5 by Abdelrahman Mohamed Rizk. The commit history shows who wrote each file.

## 5. Data model

Four models. Create, read, update and delete work on `Expense`, `Category` and `Goal`.

```js
// backend/models/User.js
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    // unique: MongoDB refuses two users with the same email
    email: { type: String, required: true, unique: true },
    // Never the password itself: a bcrypt hash of it
    password: { type: String, required: true },
});
```

```js
// backend/models/Category.js
const categorySchema = new mongoose.Schema({
    name: { type: String, required: true },
    // How much the user plans to spend in this category
    budget: { type: Number, required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
```

```js
// backend/models/Expense.js
const expenseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
```

```js
// backend/models/Goal.js
const goalSchema = new mongoose.Schema({
    title: { type: String, required: true },
    // How much the user wants to save
    target: { type: Number, required: true },
    // How much they have saved so far
    saved: { type: Number, default: 0 },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
```

## 6. Run it locally

You need Node.js 20.6 or newer, and a MongoDB Atlas cluster.

### The back end

1. In `backend/`, copy `.env.example` to a new file named exactly `.env`, and fill in both values:

   | Variable | What it is for |
   |----------|----------------|
   | `MONGODB_URI` | The connection string of your MongoDB Atlas cluster, with your database password in it. The API saves everything in the database `budgetbuddy` there. |
   | `JWT_SECRET` | A long random text that signs the login tokens. Make one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |

2. Start it:

   ```bash
   cd backend
   npm install
   npm start
   ```

   The API runs on http://localhost:3000. Check http://localhost:3000/api/health: it answers `{"status":"ok"}`.
   While coding, `npm run dev` restarts it on every save.

### The front end

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the `Local:` link Vite prints (http://localhost:5173). Keep both terminals open.

### The API

| Method | Path | Login needed | Use case |
|--------|------|--------------|----------|
| GET | `/api/health` | no | – |
| POST | `/api/auth/register` | no | 1 |
| POST | `/api/auth/login` | no | 1 |
| GET | `/api/expenses` | yes | 2 |
| POST | `/api/expenses` | yes | 2 |
| GET | `/api/expenses/:id` | yes | 3 |
| PUT | `/api/expenses/:id` | yes | 3 |
| DELETE | `/api/expenses/:id` | yes | 3 |
| GET | `/api/categories` | yes | 4 |
| POST | `/api/categories` | yes | 4 |
| PUT | `/api/categories/:id` | yes | 4 |
| DELETE | `/api/categories/:id` | yes | 4 |
| GET | `/api/goals` | yes | 5 |
| POST | `/api/goals` | yes | 5 |
| PUT | `/api/goals/:id/add` | yes | 5 |
| DELETE | `/api/goals/:id` | yes | 5 |
