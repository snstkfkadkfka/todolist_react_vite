import React, { useContext, useRef, useState } from 'react';
import './TodoEditor.scss'
import { TodoDispatchContext } from '../App';

function TodoEditor(){
  const {onCreate} = useContext(TodoDispatchContext);
  const [content,setContent]=useState('');
  const inputRef = useRef();

  const onChangeContent = (e)=>{
    setContent(e.target.value)
  };
  const onSubnit=()=>{
    if(!content){
      inputRef.current.focus();
      return;
    };
    onCreate(content);
    setContent('');//useRef로 쓰면 이걸러 빈값 사용
  }
  const onKeyDownHandler =(e)=>{
    if(e.keyCode === 13){//13번은 엔터
      onSubnit()
    }
  }
  return(
    <div className="TodoEditor">
      <h4>새로운 Todo 작성하기 🖊</h4>
      <div className="editor_wrapper">
        <input 
          ref={inputRef}
          value={content}
          onChange={onChangeContent}
          placeholder='새로운 Todo...'
          onKeyDown={onKeyDownHandler}
        />
        <button
        onClick={onSubnit}
        
        >추가</button>
      </div>
    </div>
  )
}

export default TodoEditor;