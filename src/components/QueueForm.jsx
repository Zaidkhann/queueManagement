import { useState } from "react"
import { FaUserPlus } from 'react-icons/fa'
import ValidationError from "../errors/Validtion.error.jsx"
export default function QueueForm({onAdd}){
    const [name, setName] = useState('')
    const [service, setService] = useState('')

    const handleSubmit = (e)=>{
        e.preventDefault()
        if(!name.trim()|| !service.trim()) return 
        onAdd({name,service})
        //check        
        setName("")
        setService("")
    }



    
    return (
        <>
        <div className='w-92 h-64 bg-gray-800 border border-purple-700 rounded-2xl ml-12 mt-24 p-4'>
            <h3 className='text-purple-500 font-mono font-bold ml-4 mt-2 mb-6 text-2xl'>Add to queue</h3>
            
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <input
                type='text'
                placeholder='Customer Name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                className='w-xs text-gray-200 h-8 px-2 bg-gray-900 border border-gray-700 rounded'
              />
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className='w-xs text-gray-200 h-8 px-2 bg-gray-900 border border-gray-700 rounded'
              >
                <option value=''className='bg-gray-600 text-white'>Select Services</option>
                <option value='consultation' className='bg-gray-600 text-white'>consultation</option>
                <option value='payment'className='bg-gray-600 text-white'>payment</option>
                <option value='support'className='bg-gray-600 text-white'>support</option>
              </select>
              <button type="submit" className='w-xs flex justify-center p-1 gap-2 text-white font-semibold h-8 bg-purple-500 rounded-lg cursor-pointer'>
                <FaUserPlus className = 'm-1'/> Add Customer
              </button>
            </form>
         
        </div>
        
        </>
    )
}