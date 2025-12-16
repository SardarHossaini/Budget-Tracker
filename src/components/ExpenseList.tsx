import React from 'react'
import ExpenseItem from './ExpenseItem'
type Expenses = {
  id: number
  name: string
  cost: number
}
function ExpenseList() {
  const expenses: Expenses[] = [
    {
      id: 1,
      name: 'Shopping',
      cost: 50,
    },
    {
      id: 2,
      name: 'Holiday',
      cost: 300,
    },
    {
      id: 3,
      name: 'Transportaion',
      cost: 70,
    },
    {
      id: 4,
      name: 'Fual',
      cost: 40,
    },
    {
      id: 5,
      name: 'Child care',
      cost: 500,
    },
  ]
  return (
    <ul className="list-group">
      {expenses.map((expense) => (
        <ExpenseItem expense={expense} />
      ))}
    </ul>
  )
}

export default ExpenseList
