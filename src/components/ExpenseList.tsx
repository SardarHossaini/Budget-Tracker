import React, { useContext } from 'react'
import ExpenseItem from './ExpenseItem'
import { AppContext } from '../context/AppContext'

function ExpenseList() {
  const { expenses } = useContext(AppContext)!

  return (
    <ul className="list-group">
      {expenses.map((expense) => (
        <ExpenseItem expense={expense} />
      ))}
    </ul>
  )
}

export default ExpenseList
