# BudgetBuddy

**Course:** Electronic Business Development (BINF 503) · Winter 2026
**Instructor:** Dr. Nourhan Hamdi
**Teaching Assistants:** Mr. Nour Gaser, Mr. Omar Alaa, Ms. Mariam Khalid, Mr. Younes Zied, Mr. Mahmoud Hani

## 1. Team

| Name | Student ID | Tutorial group | GitHub username |
|---|---|---|---|
| Abdelrahman Mohamed Rizk Mohamed Abdo | 16004715 | T5 | abdelrahmanrizk78-creator |
| Mohamed Tamer Baheer Ahmed Nasser | 16002118 | T5 | Mohamedbaheer487 |
| Omar Mohamed Ibrahem Ahmed Salem | 16006577 | T4 | – |
| Rayan Ashraf Mohamed Hazem Mostafa Osman | 16007994 | T4 | rayanashrafutube-blip |
| Yehia Hossamelddin Zoaroban | 16007348 | T3 | – |

## 2. The idea

BudgetBuddy is a personal finance web app for students and young people who lose track of where their money goes. A user writes down every expense, puts each one in a category that has a budget (for example Food: 3000 EGP), and sees straight away how much of each budget is spent and which ones are over. They can also set savings goals, such as a new laptop, and put money aside for them until the goal is reached.

## 3. Features

### 3.1 The full product

- Register, log in and log out
- Record expenses with a title, amount, date and category
- Edit and delete expenses
- Budget categories, each with a budget and a bar that shows how much is spent
- Savings goals: set a target, add money over time, see the progress
- A profile page: change your name or password, delete your account
- Monthly budgets that reset every month, with a history of past months
- Income tracking, and "money left this month"
- Charts of spending by category and by month
- Recurring expenses (rent, subscriptions) added automatically
- Shared budgets for roommates or families, splitting a bill
- Reminders when a category is close to its budget
- Linking a bank card or mobile wallet to import expenses
- Export to Excel or PDF

### 3.2 The use cases we will build

| # | Use case | What the user does | What they see | What is stored |
|---|---|---|---|---|
| 1 | Registration and login | Registers with name, email and password; logs in with email and password; logs out from the header | Their pages, with "Hi, name" in the header. A wrong password shows "Wrong email or password". Pages that need a login send a logged-out user to the log in page | A User, with the password hashed with bcrypt |
| 2 | Add an expense | On "Add an expense", types what they paid for, the amount and the date, and picks one of their categories | The Expenses page, with the new expense as a card and the new total spent | An Expense: title, amount, date, category, owner |
| 3 | Edit or delete an expense | Clicks Edit on an expense, changes it and saves; or clicks Delete | The Expenses page with the changed expense, or without the deleted one | The Expense is updated or deleted (only by its owner) |
| 4 | Manage budget categories | On Categories, adds a category with a name and a budget; edits its name or budget; or deletes it | Each category as a card: "spent X of Y EGP", a bar that turns red, and "Over budget by ..." when over | A Category is created, updated or deleted. Deleting one also deletes its expenses |
| 5 | Savings goals | On Goals, adds a goal with a title and a target; types an amount and clicks "Add money"; can delete a goal | Each goal as a card: "saved X of Y EGP", a progress bar, and "Goal reached!" at the end | A Goal is created (saved starts at 0), its saved amount updated, or deleted |

## 4. Who owns what

| Member | Use case |
|---|---|
| Abdelrahman Mohamed Rizk Mohamed Abdo | 1. Registration and login |
| Mohamed Tamer Baheer Ahmed Nasser | 2. Add an expense |
| Omar Mohamed Ibrahem Ahmed Salem | 3. Edit or delete an expense (not built) |
| Rayan Ashraf Mohamed Hazem Mostafa Osman | 4. Manage budget categories |
| Yehia Hossamelddin Zoaroban | 5. Savings goals (not built) |

Omar and Yehia did not take part in the project and could not be reached. As our TA instructed, the rest of the team did not build their use cases (3 and 5).

## 5. Data model

### User

```js
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // stored hashed, never as plain text
});
```

### Category

```js
const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  budget: { type: Number, required: true }, // how much the user plans to spend
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
```

### Expense

```js
const expenseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
```

### Goal

```js
const goalSchema = new mongoose.Schema({
  title: { type: String, required: true },
  target: { type: Number, required: true }, // how much the user wants to save
  saved: { type: Number, default: 0 }, // how much they have saved so far
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
```

## 6. Run it locally

### Back end

```bash
cd backend
npm install
# create backend/.env from backend/.env.example (see the table below)
npm start
```

The API runs on http://localhost:3000.

| Variable in `.env` | What it is |
|---|---|
| `MONGODB_URI` | The connection string of your MongoDB Atlas database |
| `JWT_SECRET` | Any long random text, used to sign login tokens |

### Front end

```bash
cd frontend
npm install
npm run dev
```

The app runs on http://localhost:5173.
