import React from 'react'

function Contacts() {
  return (
    <>
     <section style={{minHeight:'370', backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4iS68HIR3GJ951x3aR6rOB88WNGSo7WgricyJjB-ibg&s=10)',
        backgroundPosition:"center",
        backgroundSize:'cover',
        backgroundRepeat:'no-repeat',
        height:'250px',
        width:'100%',
        boxSizing:'border-box',
        alignItems:'center',
        justifyContent:'center'

    }}>
<h1 style={{fontSize:'50px', textAlign:'center', margin:'25px',color:'white'}}>Contacts </h1>

<p style={{fontSize:'25px',textAlign:'center'}}> Home / Page /
     <span style={{color:'red'}}> Contacts </span>
     </p>

    </section>



    <section style={{display:'grid',  gridTemplateColumns: '1fr 1fr',  width: '90%',  margin: '40px auto'
,gap:'30px', alignItems:'start'
}}>
            <div style={{padding:'30px',borderRadius: '10px',
backgroundColor:'white' }}>

          <h1 style={{color:'red'}}> Contact Us </h1>
<h2>We’d Love to Hear From You!</h2>
        
        {/* <div style={{display:'grid',gridTemplateColumns: 'repeat(1,1fr)'}}> */}
          <h2>Looking for us as a business partner or vendor?</h2>
          
            <h2>Call </h2>          
          <p>Got questions? Speak directly with our team. We’re just a phone call away.
Phone: +91-XXXX-XXXXXX</p>

  <h2>Email Us</h2>
  <p>Prefer writing? Drop us an email, and we’ll get back to you promptly.
Email: hr@ommehklin.com</p>

  <h2>Visit Us</h2>
<p>We’d love to meet you! Stop by our office for a personalized consultation.
  Gurugram, Haryana - 122002</p>

</div>
        



<div style={{padding:'30px', backgroundColor:"white", borderRadius:'10px' 
}}>        
          <h1 style={{color:'red'}}> Send Us Your Query</h1>

    <form style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>

      <div>
          <input type='text'
          placeholder='Your Name' style={{width: '100%', padding: '15px', boxSizing: 'border-box'}}></input>
        </div>
        <div>
          <input type='text'
          placeholder='Your Email' style={{width: '100%', padding: '15px', boxSizing: 'border-box'}}></input>
        </div>
          <div>
          <input type='text'
          placeholder='Your Phone Number' style={{width: '100%', padding: '15px',  boxSizing: 'border-box'}}></input>
        </div>
          <div>
          <input type='text'
          placeholder='Your Company Name' style={{width: '100%', padding: '15px', boxSizing: 'border-box'}}></input>
        </div>
          <div>
          <input type='text'
          placeholder='Massage'style={{width: '100%', padding: '15px', boxSizing: 'border-box', height:'130px'}}></input>
        </div>
<button style={{
      backgroundColor: 'red',
      color: 'white',
      padding: '15px 30px',
      border: 'none',
      borderRadius: '5px',
      marginTop: '15px'}}> Send Massage </button>
      
      </form>
      </div>
    </section>
    </>
  )
}

export default Contacts