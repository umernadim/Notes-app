import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, detail });
    setTask(copyTask);

    setTitle('');
    setDetail('');
  }
  const deleteTask = (idx) =>{
    const copyTask = [...task];
    copyTask.splice(idx, 1)
    setTask(copyTask);
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form
        onSubmit={(e) => {
          submitHandler(e)
        }}
        className='flex p-10 lg:w-1/2 items-start gap-4 flex-col'>
        <h1 className='text-2xl font-bold'>Add Notes</h1>

        <input
          className='px-5 py-2 w-full outline-none border-2 rounded'
          type="text" placeholder='Enter title'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <textarea
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value);
          }}
          className='px-5 py-2 w-full outline-none h-25 border-2 rounded' placeholder='Enter details...'></textarea>

        <button
          className='bg-white active:bg-gray-300 outline-none w-full text-black px-5 py-2 rounded'>Add Note</button>
      </form>
      <div className="p-10 lg:w-1/2 lg:border-l-2">
        <h1 className='text-2xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-full'>
          {task.map(function (elem, idx) {
            return (<div
              key={idx}
              className='flex justify-between flex-col items-start h-45 w-35 p-4 rounded-2xl bg-white text-black'>
              <div>
                <h3 className='font-bold text-xl leading-tight'>{elem.title}</h3>
                <p className='mt-2 leading-tight font-medium text-gray-500'>{elem.detail}</p>
              </div>
              <button 
              onClick = {(idx)=>{
                deleteTask(idx)
              }}
              className='cursor-pointer active:bg-red-600 w-full text-xs py-1 rounded-2xl bg-red-500 text-white'>Delete
              </button>
            </div>)
          })}

        </div>
      </div>
    </div>
  )
}

export default App