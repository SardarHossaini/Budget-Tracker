import { createContext, useReducer } from 'react'

type InitialState = {
  budget: number
  expenses: {
    id: number
    name: string
    cost: number
  }[]
}

type AppProviderType = {
  children: React.ReactNode
}
type ActionType =
  | { type: 'ADD_EXPENSE'; payload: { id: number; name: string; cost: number } }
  | { type: 'DELETE_EXPENSE'; payload: number }

type AppContextType = {
  budget: number
  expenses: InitialState['expenses']
  dispatch: React.Dispatch<ActionType>
}

function AppReducer(state: InitialState, action: ActionType) {
  switch (action.type) {
    case 'ADD_EXPENSE':
      return {
        ...state,
        expenses: [...state.expenses, action.payload],
      }
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter(
          (expense) => expense.id !== action.payload
        ),
      }
    default:
      return state
  }
}

const initialState: InitialState = {
  budget: 1000,
  expenses: [
    { id: 1, name: 'shopping', cost: 40 },
    { id: 2, name: 'holiday', cost: 400 },
    { id: 3, name: 'football', cost: 100 },
  ],
}

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext<AppContextType | null>(null)

export const AppProvider = ({ children }: AppProviderType) => {
  const [state, dispatch] = useReducer(AppReducer, initialState)
  return (
    <AppContext.Provider
      value={{
        budget: state.budget,
        expenses: state.expenses,
        dispatch,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
