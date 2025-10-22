import React from 'react'
import { useState } from 'react'

const Fetch = () => {
    const [name,setName] = useState('')
  return (
    <div>
        <input type="text" onChange={e => setName(e.target.value)} name="" id="" />
        <p>{name}</p>
      
    </div>
  )
}

export default Fetch
