import React, { useContext, useEffect, useRef } from 'react';
import './TodoItem.scss';
import { TodoDispatchContext } from '../App';

function TodoItem({id,content,isDone,createDate}){
  console.log('todoItem update!!');
  const {onUpdate,onDelete}=useContext(TodoDispatchContext)
  const titleRef = useRef(null); // ✅ 실제 DOM에 연결할 ref
  useEffect(()=>{
    if(titleRef.current){
      if(isDone){
        titleRef.current.classList.add('isDone');
      }else{
        titleRef.current.classList.remove('isDone')
      }
    }
  },[isDone])
  const onChangeCheckbox =()=>{
    onUpdate(id)
  };
  const onClidckDelete=()=>{
    onDelete(id)
  }
  return(
    <div className="TodoItem">
      <div className="checkbox_col">
        <input 
          onChange={onChangeCheckbox}
          checked={isDone} 
          type="checkbox"  
        />
      </div>
      <div className="title_col" ref={titleRef}>{content}</div>
      <div className="date_col">
        {new Date(createDate).toLocaleDateString()}{/* toLocaleDateString는 문자열 */}
      </div>
      <div  className="btn_col">
        <button onClick={onClidckDelete}>삭제</button>
      </div>
    </div>
  )
}

export default React.memo(TodoItem);
//memo는 props로 전달된 함수 최적화X