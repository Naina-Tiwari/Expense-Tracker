const form = document.getElementById('expense-form');
const list = document.getElementById('expense-list');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function renderExpenses() {
  list.innerHTML = '';
  expenses.forEach((expense, index) => {
    const li = document.createElement('li');
    li.textContent = `${expense.name} - ₹${expense.amount} (${expense.category})`;
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => {
      expenses.splice(index, 1);
      localStorage.setItem('expenses', JSON.stringify(expenses));
      renderExpenses();
    };
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('expense-name').value;
  const amount = document.getElementById('expense-amount').value;
  const category = document.getElementById('expense-category').value;

  expenses.push({ name, amount, category });
  localStorage.setItem('expenses', JSON.stringify(expenses));
  renderExpenses();
  form.reset();
});

renderExpenses();
