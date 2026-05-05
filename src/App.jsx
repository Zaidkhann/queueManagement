import { useState } from 'react'
import './App.css'
import QueueForm from './components/QueueForm.jsx'
import QueueDisplay from './components/QueueDisplay.jsx'

function App() {
  const [queue,setQueue] = useState([])

 const addToQueue = (customer)=>(
        setQueue([...queue,{...customer, id:Date.now(), status:"waiting"}])
 )
   

  const updateStatus = (id,newStatus) =>{
    setQueue(queue.map(customer=>
      customer.id === id? {...customer , status:newStatus} : customer
    ))
    //
  }
  const removeFromQueue = (id)=>{
    setQueue(queue.filter(customer=>customer.id!==id))
  }


  return (
    <>
      <div className='bg-gray-900 min-h-screen w-full '>
           
        <h1 className='text-green-500 text-center text-4xl py-4 font-mono font-bold'>Queue Management System</h1>
        <p className='text-center text-green-200 font-sans font-semibold'>Manage your customer</p>
        <div className='flex gap-12'>
       
          <QueueForm onAdd = {addToQueue} className='flex flex-col gap-12 items-center'/>
          <QueueDisplay 
          queue = {queue}
          onUpdate = {updateStatus}
          removeQueue = {removeFromQueue}
          />
          
          </div>
        </div>
    </>
  )

}
export default App
