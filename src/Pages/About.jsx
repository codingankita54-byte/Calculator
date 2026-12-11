import React from 'react'

function About() {
  return (
    <section>
 <div style={{color:'black',
  display:'flex',
  flexDirection:'row',
  alignItems:'center',
   gap:'30px',
    width:'100%',
   border:'2px solid black'
   }}> 
    <div style={{width:'50%'}}>       
            <h1 style={{textAlign:'center', color:'black'}}>About </h1>
            
          <h1 style={{textAlign:'center', color:'red'}}>Uptech
Automation</h1>
<p>Empowering learners worldwide through innovative education. We believe in transforming lives through accessible, high-quality learning experiences that shape the future.</p>

<button style={{backgroundColor:'green', padding:'10px', borderRadius:'20px',marginTop:'20px'}}> Our Story

</button>

<button style={{backgroundColor:'green', padding:'10px', borderRadius:'20px',marginTop:'20px'}}> Our Story

</button>
    </div>
  

    <div style={{width:'25%'}}>
      <img src='https://gratisography.com/wp-content/uploads/2025/05/gratisography-moon-robot-800x525.jpg' 
      alt='About Uptech Automation'
      style={{width:'100%', height:'auto',borderRadius:'12px',display:'black'}}>

      </img>


    </div>


    </div>
    </section>
    
  )
}

export default About ;
