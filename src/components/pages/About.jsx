import React, { useState } from 'react'

const About = () => {

  const [count, setcount] = useState(0)
  const [text, settext] = useState("")

  const changeHanlder = (event) => {
    settext(event.target.value)
  }

  const uppercase = ()=>{

    let changeUpperCase = text.toUpperCase();
    settext(changeUpperCase);
    alert("chnage to uppercase")

  }

  const clearText = ()=>{

    let emptytext = "";
    settext(emptytext);
    alert("Clear Text")
    
  }

  const copy = ()=> {
    navigator.clipboard.writeText(text);
    alert("Copied Text")
  }

  const undo = ()=> {

    settext(text.slice (0, -1));
  }

  
  return (

    <>
      <div className="container p-5">
        <h1><b><u>Counter: {count}</u></b></h1>
        <button className='btn btn-warning' onClick={() => setcount(count + 1)}>Click To increase Count</button>

        <br /><br /><br />
        <label htmlFor="">Type Your Message</label>
        <textarea placeholder='Type here...' className='form-control mt-3' onChange={changeHanlder} value={text}></textarea>
        

        <button className='btn btn-warning m-2' onClick={uppercase}>Convert to Uppercase</button>
        <button className='btn btn-warning m-2' onClick={copy}>Convert to Copy</button>
        <button className='btn btn-warning m-2' onClick={clearText}>Convert to Clear</button>
        <button className='btn btn-warning m-2' onClick={undo}>undo</button>

        <h5 className='mt-2'><b><u>Character:{text.length}</u></b></h5>


        <h3 className='mt-2'><b><u>Preview:</u></b></h3>
        <p className='mt-3'>{text}</p>

      </div>
      <br /><br /><br /><br />

    </>
  )
}

export default About

