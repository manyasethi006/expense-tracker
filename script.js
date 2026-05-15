const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");
const forgotBtn = document.getElementById("forgotBtn");
const logoutBtn = document.getElementById("logoutBtn");
const themeBtn = document.getElementById("themeBtn");

const email = document.getElementById("email");
const password = document.getElementById("password");

const authSection = document.getElementById("auth-section");
const appSection = document.getElementById("app-section");

const expenseForm = document.getElementById("expenseForm");

const title = document.getElementById("title");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const date = document.getElementById("date");
const notes = document.getElementById("notes");

const list = document.getElementById("list");

const balance = document.getElementById("balance");
const totalExpense = document.getElementById("totalExpense");
const monthlySpending = document.getElementById("monthlySpending");
const highestCategory = document.getElementById("highestCategory");

const searchTitle = document.getElementById("searchTitle");
const searchCategory = document.getElementById("searchCategory");
const searchDate = document.getElementById("searchDate");
const minAmount = document.getElementById("minAmount");
const maxAmount = document.getElementById("maxAmount");
const searchBtn = document.getElementById("searchBtn");

let total = 0;

let expenses = [];

let categoryTotals = {
  Food: 0,
  Travel: 0,
  Shopping: 0,
  Bills: 0
};

// SIGN UP
signupBtn.addEventListener("click", function () {

  localStorage.setItem("email", email.value);

  localStorage.setItem("password", password.value);

  alert("Signup Successful");

});

// LOGIN
loginBtn.addEventListener("click", function () {

  const savedEmail =
    localStorage.getItem("email");

  const savedPassword =
    localStorage.getItem("password");

  if (
    email.value === savedEmail &&
    password.value === savedPassword
  ) {

    authSection.style.display = "none";

    appSection.style.display = "block";

  } else {

    alert("Wrong Email or Password");

  }

});

// FORGOT PASSWORD
forgotBtn.addEventListener("click", function () {

  alert(
    "Password: " +
    localStorage.getItem("password")
  );

});

// LOGOUT
logoutBtn.addEventListener("click", function () {

  authSection.style.display = "block";

  appSection.style.display = "none";

});

// DARK MODE
themeBtn.addEventListener("click", function () {

  document.body.classList.toggle("dark");

});

// ADD EXPENSE
expenseForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const expenseData = {
    title: title.value,
    amount: Number(amount.value),
    category: category.value,
    date: date.value,
    notes: notes.value
  };

  expenses.push(expenseData);

  const li = document.createElement("li");

  li.innerHTML = `
  
    <strong>${title.value}</strong><br><br>

    Amount: ₹${amount.value}<br>

    Category: ${category.value}<br>

    Date: ${date.value}<br>

    Notes: ${notes.value}<br><br>

    <button class="delete">
      Delete
    </button>

  `;

  list.appendChild(li);

  total += Number(amount.value);

  balance.innerText =
    "Balance: ₹" + total;

  totalExpense.innerText =
    "₹" + total;

  monthlySpending.innerText =
    "₹" + total;

  categoryTotals[category.value] +=
    Number(amount.value);

  let highest = "Food";

  for (let item in categoryTotals) {

    if (
      categoryTotals[item] >
      categoryTotals[highest]
    ) {

      highest = item;

    }

  }

  highestCategory.innerText = highest;

  const deleteBtn =
    li.querySelector(".delete");

  deleteBtn.addEventListener(
    "click",
    function () {

      total -= Number(amount.value);

      balance.innerText =
        "Balance: ₹" + total;

      totalExpense.innerText =
        "₹" + total;

      monthlySpending.innerText =
        "₹" + total;

      li.remove();

    }
  );

  title.value = "";
  amount.value = "";
  notes.value = "";
  date.value = "";

});

// SEARCH
searchBtn.addEventListener("click", function () {

  list.innerHTML = "";

  const filtered = expenses.filter(
    function (expense) {

      const matchesTitle =
        expense.title
          .toLowerCase()
          .includes(
            searchTitle.value.toLowerCase()
          );

      const matchesCategory =
        searchCategory.value === "" ||
        expense.category ===
          searchCategory.value;

      const matchesDate =
        searchDate.value === "" ||
        expense.date === searchDate.value;

      const matchesMin =
        minAmount.value === "" ||
        expense.amount >=
          Number(minAmount.value);

      const matchesMax =
        maxAmount.value === "" ||
        expense.amount <=
          Number(maxAmount.value);

      return (
        matchesTitle &&
        matchesCategory &&
        matchesDate &&
        matchesMin &&
        matchesMax
      );

    }
  );

  filtered.forEach(function (expense) {

    const li = document.createElement("li");

    li.innerHTML = `
    
      <strong>${expense.title}</strong><br><br>

      Amount: ₹${expense.amount}<br>

      Category: ${expense.category}<br>

      Date: ${expense.date}<br>

      Notes: ${expense.notes}
    
    `;

    list.appendChild(li);

  });

});