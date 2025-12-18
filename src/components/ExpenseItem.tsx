import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

type Expense = {
  expense: {
    id: number
    name: string
    cost: number
  }
}

function ExpenseItem({ expense }: Expense) {
  const { dispatch } = useContext(AppContext)!
  const handleDeleteExpense = () => {
    dispatch({
      type: 'DELETE_EXPENSE',
      payload: expense.id,
    })
  }
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      {expense.name}
      <div>
        <span className="badge bg-primary rounded-pill me-3">
          ${expense.cost}
        </span>
        <button className="btn btn-danger" onClick={handleDeleteExpense}>
          delete
        </button>
      </div>
    </li>
  )
}

export default ExpenseItem
