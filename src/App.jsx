import React, { useCallback, useMemo, useReducer, useRef } from 'react'
import './App.scss';
import Header from './components/Header';
import TodoEditor from './components/TodoEditor';
import TodoList from './components/TodoList';


function reducer(state, action){
  switch(action.type){
    case "ONCREATE" :{
      return [action.newItme, ...state]
    }
    case 'ONUPDATE' :{
      return state.map((it)=>{
        return it.id === action.targetId
        ? {
          ...it, 
          isDone : !it.isDone
        }
        :it
      })
    }
    case 'ONDELETE' :{
      return state.filter(it => it.id !== action.targetId) 
    }
    default:
      return state;
  }
};

const mockTodo=[
  {
    id:0,
    isDone:false,
    content:'React 공부하기',
    createDate:new Date().getTime()
  },
  {
    id:1,
    isDone:false,
    content:'영화 보기',
    createDate:new Date().getTime()
  },
  {
    id:2,
    isDone:false,
    content:'노래 연습하기',
    createDate:new Date().getTime()
  },
];

export const TodoContext = React.createContext()
export const TodoDispatchContext = React.createContext()

function App(){
  const[todo,dispatch]=useReducer(reducer,mockTodo);
  const idRef = useRef(3)
  
  const onCreate = (content)=>{
    dispatch({
      type: 'ONCREATE',
      newItme: {
        id:idRef.current,
        content,
        isDone : false,
        createDate:new Date().getTime()
      }
    })
    idRef.current += 1;
  }
  const onUpdate = useCallback((targetId)=>{
    dispatch({
      type:"ONUPDATE",
      targetId
    })
  },[])
  const onDelete =useCallback((targetId)=>{
    dispatch({
      type:"ONDELETE",
      targetId
    })
  },[])

  const memoizeDispatches = useMemo(()=>{
    return {onCreate,onUpdate,onDelete}
  },[]);
  

  return(
    <section className='App'>
      <Header />
      <TodoContext.Provider value={{todo}}>
        <TodoDispatchContext.Provider value={memoizeDispatches} >
          <TodoEditor />
          <TodoList />
        </TodoDispatchContext.Provider>
      </TodoContext.Provider>
    </section>
  )
}
export default App;
