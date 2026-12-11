import React from 'react'

function Footer() {
  return (
    <section style={{ backgroundColor:"black", color:"White",marginTop:'5%'}}>
        <ul style = {{ display:"flex" , gap : "40px", border : "10px solid Blue" , padding : "50px"}} >
            <ul style={{fontSize:'20px', fontWeight:'bold'}}> company 
              <li> Company Name </li>
              <li>Display</li>
            
            </ul>
           <ul style={{ fontSize: '20px', fontWeight:'bold'}}> services
<li> Graphics Desing</li>
<li>Web Design</li>
<li>UX/UI</li>
<li>Digital Marketing</li>

           </ul>
<ul  style={{ fontSize: '20px', fontWeight:'bold'}}> Contact 
  <li>123455678</li>
  <li> 132563748</li>
  </ul>          
<ul style={{ fontSize: '20px', fontWeight:'bold'}}>  page
<li>About</li>
<li>Contact</li>
<li>Services</li>
<li>Home</li>
</ul>
        </ul>
        <hr style={{ width:"100%",height:'40px', color:"white"}}>
        </hr>

  </section>
    
  )
}

export default Footer