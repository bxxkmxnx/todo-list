function TodoItem({todoItem, dispatch}) {

    return (
        <li 
            // style={{opacity: todoItem.done ? "0.5": "1"}}
            className={todoItem.done ? "todo-item done" : "todo-item"}
            onClick={() => dispatch ({"type":"DONE", id:todoItem.id})}
          >
            {/* {todoItem.id} */}
            {todoItem.text}
            <button
              type="button" 
              onClick={(e) => {
                e.stopPropagation(); //삭제버튼 눌러도 li에 onClick 이벤트 실행돼서 이벤트가 부모로 올라가는 걸 막는 함수
                dispatch({"type":"DEL", id: todoItem.id})
              }}
            >
              삭제~
            </button>
            {
              // 삭제버튼 클릭하면 dispatch 에 맞게 reducer 실행
              // 실행 내용 : 해당 id 제외하고 새로운 배열 생성
              // 화면 다시 렌더링
              // 리스트에서 사라짐
            }
        </li>
    )
}

export default TodoItem;