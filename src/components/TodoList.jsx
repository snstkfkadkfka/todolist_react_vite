import React, { useContext, useMemo, useState } from 'react';
import './TodoList.scss';
import TodoItem from './TodoItem';
import {TodoContext} from '../App';

function TodoList(){
    const {todo} = useContext(TodoContext)
  const [search, setSearch]=useState("")
  const onChangeSearch=(e)=>{
    setSearch(e.target.value);
  };
  const getSearchResult =()=>{
    return search=== ''
    ?todo
    :todo.filter((it)=> it.content.toLowerCase().includes(search.toLowerCase()))
  };
  
  const analyzeToto= useMemo(()=>{//useMemo데이터형식 {콜백,위존성 배열}
    console.log('analyzeToto 함수 호출');
    const totalCount = todo.length;
    const doneCount = todo.filter(it=>it.isDone).length;
    const notDoneCount = totalCount - doneCount;
    return{
      totalCount,doneCount,notDoneCount
    }
  },[todo]);

  const{totalCount, doneCount, notDoneCount}=analyzeToto;

  return(
    <div className="TodoLIst">
      <h4>Toto LIst 📝</h4>
      <div className="dataCount">
        <p>총 개수: {totalCount}</p>
        <p>완료된 할일: {doneCount}</p>
        <p>아직 완료되지 않은 할일: {notDoneCount}</p>
      </div>
      <input 
        value={search}
        onChange={onChangeSearch}
        className='searchbar' 
        placeholder='검색어를 입력하세요!' 
        />
      <div className="list_wrapper">
        {
          getSearchResult().map( it => {
            return <TodoItem 
            key={it.id} {...it} 
            />
          })
        }
      </div>
    </div>
  )
};


export default TodoList;