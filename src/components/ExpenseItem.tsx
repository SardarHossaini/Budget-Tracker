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
        <span className='badge badge-primary badge-pill mr-3'>
          ${expense.cost}
          <button>delete</button>
        </span>
      </div>
    </li>
  )
}

export default ExpenseItem
