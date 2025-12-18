import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'

function AddExpenseFrom() {
  const { dispatch } = useContext(AppContext)!
  const [name, setName] = useState<string>('' as string)
  const [cost, setCost] = useState<string>('' as string)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const expense = {
      id: Date.now(),
      name: name,
      cost: parseInt(cost),
    }
    dispatch({
      type: 'ADD_EXPENSE',
      payload: expense,
    })
  }
  return (
    <form onSubmit={(e) => onSubmit(e)}>
      <div className="row">
        <div className="col-sm">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="col-sm">
          <label htmlFor="cost">Cost</label>
          <input
            type="text"
            name="cost"
            id="cost"
            required
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="col-sm">
          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </div>
      </div>
    </form>
  )
}

export default AddExpenseFrom
