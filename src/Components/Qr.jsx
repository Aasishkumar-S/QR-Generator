import React from 'react'
import './styleqr.css'
import { useState } from 'react'


const Qr = () => {
    const [img,setImage] = useState('')
    const [qr,setQr] =useState('')
    async function gen(){
        let image = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qr}` 
        setImage(image)
        
    }

    function down(){
        fetch(img)
        .then(res=>res.blob())
        .then(blob =>{
            const link = document.createElement('a')
            link.href = URL.createObjectURL(blob)
            link.download = 'qr.png'
            document.body.appendChild(link)
            link.click()
            document.removeChild(link)
        })
    }

  return (
    <div>
      
      <div className="container">
            <h1 style={{fontStyle: "italic"}}>QR Generator</h1>
            {img && <img src={img} alt="image not found" />}
            
            <input type="text" value={qr} name="" id="" onChange={e => setQr(e.target.value)}
            placeholder='enter a message'/>
            <p>{qr}</p>
            <div className="btn">
                <button onClick={gen}>Generate</button>
                <button onClick={down}>Download</button>
            </div>
        </div>
    </div>
  )
}

export default Qr
