import "./App.css";
import {useRef, useReducer, useEffect} from "react";
import TodoItem from "./components/TodoItem";

//useReducer
//useReducer로 state/dispatch 만들기
//dispatch로 요청 보내기
//reducer가 처리해서 새 state 반환

function todoListReducer (state, action) {
  switch(action.type){

    case "INIT":
      return action.data; //기존 state 버리고 action.data로 교체~

    case "ADD" :
      return [
        ...state, {
          id : Date.now(), //id값 안겹치고 싶어서 일단 그냥 date쓰고 나중에 useRef로 따로 관리해야한데
          text : action.text,
          done : false,
        }
      ];
    
    case "DEL" :
      return state.filter((todoItem) => todoItem.id !== action.id); // 해당 id 빼고 나머지만 남김

    case "DONE" :
      return state.map((todoItem) => {
        //클릭한 애 id값 체크
        if(todoItem.id === action.id) {
          return {
            ...todoItem,
            done: !todoItem.done, //값 반대로~
          }
        }
        // 아니면 그대로
        return todoItem;
      });

    default:
      return state;
  }

}

function App() {
  const fisetRender = useRef(true); //Ref는 값저장도 되고~
  //새로고침할때 로컬스토리지에서 값 가져와야하는데
  //처음 렌더링 때 []가 먼저 저장되는 막으려고 첫번째 랜더링 체크하기로함..

  const todoListInput = useRef(null); //DOM 연결도 되고
  const [todoList, dispatch] = useReducer(todoListReducer, []);

  useEffect(() => {
    const savedTodoList = localStorage.getItem("todos");

    if (savedTodoList) {
      dispatch({
        type: "INIT",
        data: JSON.parse(savedTodoList), //문자열로 저장된거 배열로 복구
      });
    }
  }, []);

  useEffect(() => {

    if (fisetRender.current) { //처음 랜더링하는거 체크해서 저장안하기..
      fisetRender.current = false;
      return;
    }

    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);
  //useEffect(()=>{실행코드}, [관찰대상]); 관찰대상 변경 된 후 코드 실행~


  const addTodo = () => {
    const todoListData = todoListInput.current.value;

    if (todoListData === "") {
      alert("입력 해야지");
      todoListInput.current.focus(); // 커서 다시 input으로
      return;
    }

    dispatch({
      "type" : "ADD",
      "text" : todoListData,
    });

    // 추가 한다음에 input 초기화 해주기
    todoListInput.current.value = "";
  };

  return (
    <div>
      <input placeholder="할 일을 입력하세요~" ref={todoListInput}/>
      <button type="button" onClick={addTodo}>추가</button>
      <ul>
        {todoList.map((todoItem) => (
          <TodoItem
            key={todoItem.id}
            todoItem={todoItem}
            dispatch={dispatch}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;