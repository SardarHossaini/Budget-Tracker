import React from 'react'

type Expense = {
  expense: {
    id: number
    name: string
    cost: number
  }
}

function ExpenseItem({ expense }: Expense) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      {expense.name}
      <div>
        <span className="badge bg-primary rounded-pill me-3">
          ${expense.cost}
        </span>
        <button className="btn btn-danger">delete</button>
      </div>
    </li>
  )
}

export default ExpenseItem
