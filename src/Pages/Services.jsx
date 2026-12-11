import React from 'react'

function Services() {
  return (
    <>
    <li>
        <select>
                <Link to="/services">Services</Link>
        <option value="/bpo">BPO</option>
        <option value="/bpo">IT Hiring</option>

        </select>
    </li>
<section style={{minHeight:'370', backgroundImage:'url(https://images.openai.com/static-rsc-4/AVeAqdo1rPoGU-xCpDRCZj-5014mbIK_4zSMq6p_1rhSrlKqbreKaQkJ-QaR0lF2M1SE-03RNIjCltk-LVf1gxp91RyQVsAy8gRxJgcsEXDz-L6MB-Xr6KWUCjTrFN3CL9MHAt7GGDkn9KEygtkKJkVnEe4XW7eIAqVc5Yk-NazKjAenNsXAsqkgWnbyK-Ci?purpose=fullsize)',
        backgroundPosition:"center",
        backgroundSize:'cover',
        backgroundRepeat:'no-repeat',
        height:'250px',
        width:'100%',
        boxSizing:'border-box',
        alignItems:'center',
        justifyContent:'center'

    }}>
        
<h1 style={{fontSize:'50px', textAlign:'center', margin:'25px', color:'white'}}> BPO</h1>

<p style={{fontSize:'25px',textAlign:'center', color:'white'}}> Home / Servives /
     <span style={{color:'red'}}> BPO </span>
     </p>
     </section>

 <section style={{marginTop:'5%',marginBottom:'5%',display:'flex'}}>
        <div style={{display:'flex',marginTop:'20px',marginLeft:'2%',gap:'20%'
        }}>
            <div style={{border:'solid 2px red', width:'300px',height:'400px'}}>
            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5SH2LcQvvUksava9iCheREuJ7JZkKZAxLywiK3Q-IYA&s=10'
             style={{width:'300px', height:'400px', margin:'30px' ,marginLeft:'30%'}}>
            </img>
</div>

       
        <div style={{color:'black', fontSize:'15px',lineHeight:"1.2", alignItems:'center',fontSize:'15px'}}>
            <span style={{color:'red'}}>Skill</span>
            <h1>Exceptional BPO Staffing
 <br/>Solutions for Every Need</h1>
                <p style={{width:'80%'}}>At Mekhlin Human Capital Consulting Networks, we understand the fast-paced and ever-evolving demands of the BPO industry. Whether you're managing national or international processes, require work-from-home agents, in-office teams, or hybrid setups, we provide customized staffing solutions to ensure your operations run seamlessly.</p>
         <p style={{width:'80%'}}>Our team of experts is dedicated to providing you with the best talent in the market, ensuring that your business runs smoothly and efficiently. We are committed to delivering the highest quality of service, and our innovative approach to staffing solutions ensures that you get the best results every time.</p>


        </div>
        </div>
    </section>
    <section>
        <div style={{width:'50%'}}>
            <h2 style={{color:'red'}}>Workforce Solutions</h2>
            <h1>Comprehensive BPO <br/>Staffing Services</h1>
            <p>our solutions are designed to cater to every facet of your business process outsourcing needs. We specialize in:</p>
                    </div>
      {/* Progress Bar 1 */}
     <div style={{marginTop:'30px'}}>
<div style={{display:'flex',justifyContent:'space- between',fontSize:'22px',marginBottom:'12px'}}>
<span>Customer Support Agents:</span>
<span>95%</span>
<div  style={{width:'100%',height:'7px',borderRadius:'10px',background:'#e9ecef',}}>
    <div style={{width:'95%', height:'7px',background:'#eb0b16',borderRadius:'10px',}}>
    </div>
</div>
</div>
          {/* Progress Bar 2 */}
          <div style={{marginTop:'35px'}}>
            <div style={{display:'flex',justifyContent:'space- between',fontSize:'22px',marginBottom:'12px'}}>
<span>Technical Support Specialists</span>
<span>95%</span>
</div>
<div  style={{width:'100%',height:'7px',borderRadius:'10px',background:'#e9ecef',}}>
    <div style={{width:'95%', height:'7px',background:'#eb0b16',borderRadius:'10px',}}>
        </div>
</div>
            </div>
               {/* Progress Bar 3 */}
<div style={{marginTop:'35px'}}>
                <div style={{display:'flex',justifyContent:'space- between',fontSize:'22px',marginBottom:'12px'}}>
<span>Sales Professionals</span>
<span>95%</span>
</div>
<div  style={{width:'100%',height:'7px',borderRadius:'10px',background:'#e9ecef',}}>
    <div style={{width:'95%', height:'7px',background:'#eb0b16',borderRadius:'10px',}}>
</div>
</div>
    </div>       
              {/* Progress Bar 4 */}
<div style={{marginTop:'35px'}}>
                <div style={{display:'flex',justifyContent:'space- between',fontSize:'22px',marginBottom:'12px'}}>
<span>Back-End Operations Staff</span>
<span>95%</span>
</div>
<div  style={{width:'100%',height:'7px',borderRadius:'10px',background:'#e9ecef',}}>
    <div style={{width:'95%', height:'7px',background:'#eb0b16',borderRadius:'10px',}}>
</div>
</div>
    </div> 


                    </div>    
    </section>

    <section>

    </section>
    </>
  )
}

export default Services