import React, { useState } from 'react'

function Registration() {
  const[name,setName]=useState("")
    const[mail,setMail]=useState("")
  const[password,setPassword]=useState("")
    const [mobile, setMobile] = useState("")
  const [confirm, setConfirm] = useState("")
    const [show, setShow] = useState(false)




const loginkro=(e)=>{
    e.preventDefault();
 if (name === "" || mail === "" || password === "" || mobile === "") {
      alert("Please fill all fields");
}
        else if (password !== confirm) {
             alert("Password match nahi ho raha");
        }
            else {
    alert("login ho gya "+name);
console.log(name);
console.log(mail);
console.log(password);
console.log(mobile);
console.log(show);
}
}
 const resetkro = () => {
    
    setName("");
    setLastname("");
    setMail("");
    setMobile("");
    setPassword("");
    setConfirm("");
    setGender("");
    setShow(false);
  }

  return (
    <div style={{width:'350px', margin:'30px auto', padding:'20px', background:'#85beef', borderRadius:'10px'}}>
      <form onSubmit={loginkro}>
      <h2>Registration Form</h2>

        <label> First name</label>
        <input type='text' value={name} placeholder='enter your name' onChange={(e)=>setName(e.target.value)}/>
                <br/><br/>

        <label> Email</label>
        <input type='text' value={mail} placeholder='enter your mail' onChange={(e)=>setMail(e.target.value)}/>
                <br/><br/>

<label>mobile</label>
<input type="text" value={mobile} placeholder='enter your mobile no' onChange={(e)=>setMobile(e.target.value)}/>
        <br/><br/>

        <label>Password</label>
        <input type="password" value={password} placeholder="12345" onChange={(e)=>setPassword(e.target.value)}/>
        <br/><br/>


       <label>Confirm Password</label>
     <input type={show?"text":password} value={confirm} placeholder='confirm password' onChange={(e)=>setConfirm(e.target.value)}/>
<button type='button' onClick={() => setShow(!show)} style={{backgroundColor:"red", color:'white',padding:'8px', borderRadius:"5px",marginRight:'15px'}}> 
            {show ? "Hide Password" : "Show Password"}

</button>

        <button type='submit' style={{backgroundColor:"red", color:'white',padding:'8px', borderRadius:"5px"}}> Login </button>
                <button type='button' onClick={resetkro} style={{backgroundColor:"red", color:'white',padding:'8px', borderRadius:"5px", marginLeft:'15px'}}> Reset </button>

      </form>
    </div>
  )
}

export default Registration;
