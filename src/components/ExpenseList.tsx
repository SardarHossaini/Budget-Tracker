import React, { useContext } from 'react'
import ExpenseItem from './ExpenseItem'
import { AppContext } from '../context/AppContext'
type Expenses = {
  id: number
  name: string
  cost: number
}
function ExpenseList() {
  const { expenses } = useContext(AppContext)

  return (
    <ul className="list-group">
      {expenses.map((expense) => (
        <ExpenseItem expense={expense} />
      ))}
    </ul>
  )
}

export default ExpenseList
