import React, { useState } from 'react'
import { Plus } from 'lucide-react'

// const todo = [
//   {
//     "id":1,
//     "task":'this is something'
//   },
//   {
//     "id":2,
//     "task":'fhiasffasf nfian'
//   }
// ]


const Index = () => {
  const [todos, setTodos] = useState<string>('')
  const [todoTask, setTodoTask] = useState([])
    
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTodos(e.target.value);
  }

  const handleAdd = () => {
    setTodoTask(todos)
    setTodos('')
  }
  return (
    <>
      <div className='max-w-4xl mx-auto p-4'>
        <div className='flex items-center justify-center gap-2'>
          <input
            type="text"
            value={todos}
            onChange={handleChange}
            className='border border-gray-200 rounded-md w-90 px-2 py-1.5'
          />
          <button
            onClick={handleAdd}
            className='bg-gray-800 text-white flex gap-2 items-center p-2 rounded-md text-sm'
          >
            <Plus size={15} />Add
          </button>
        </div>
        <div className='bg-gray-400 p-2 m-2'>
          {todoTask && (
            <p>
              {todoTask}
            </p>
          )}
        </div>
      </div>
    </>
  )
}

export default Index