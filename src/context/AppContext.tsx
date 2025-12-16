import { createContext, useReducer } from "react"
import Budget from "../components/Budget"

type InitialState={
  budget:number,
  expenses:{
    id:number,
    name:string,
    cost:number
  }[]
}

type AppProviderType={
  children:React.ReactNode
}

const AppReducer=(state,action)=>[
  switch(action.type){

  }
]

const initialState:InitialState={
  budget:2000,
  expenses:[
    {id:12,name:"shopping",cost:40},
    {id:13,name:"holiday",cost:400},
  ]
}


export const AppContext=createContext(null);

export const AppProvider=({children}:AppProviderType)=>{
  const [state,dispatch]=useReducer(AppReducer, initialState);
  return (
    <AppContext.Provider value={{
      budget:state.budget,
      expense: state.expense,
      dispatch
    }}>{children}</AppContext.Provider>
  )
}