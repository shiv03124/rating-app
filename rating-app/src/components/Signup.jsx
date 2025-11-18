import { useState } from "react";

function Signup(){
  const [formData,setFormData]=useState({
    name:'',
    email:'',
    password:'',
    address:'',
    role:'USER'
  })
  const[messsgae,setMessage]=useState('');

  const handleChange=(e)=>{
    const {id,value}=e.target;
    setFormData(prevstate=>({...prevstate,[id]:value}))
  }

  const handleDropdown=(role)=>{
    setFormData(prevstate=>({...prevstate,role})) 
  }

  const handlesubmit=async(e)=>{
    e.preventDefault();
    setMessage("wait for few second")
    try {
      const response=await fetch('http://localhost:5000/api/auth/signup',{
        method:'post',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(formData)
      })

      const data=await response.json();
      console.log(formData);
      
      if (response.ok) {
        setMessage("Signup successful!");
        setFormData({
          name: "",
          email: "",
          password: "",
          address: "",
          role: "USER",
        })
        setTimeout(() => {
  window.location.href = "/login";
}, 1000);

      }else{
         setMessage(data.message || 'Signup failed. Please try again.');
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
      console.error('Signup error:', error);
    } 
  }
  return (<><div className="p-5">
    <form onSubmit={handlesubmit}>
      <div className="mb-3">
    <label htmlFor="name" className="form-label">Name</label>
    <input type="text" className="form-control" onChange={handleChange} id="name" aria-describedby="name"/>
  </div>
  <div className="mb-3">
    <label htmlFor="email" className="form-label">Email address</label>
    <input type="email" className="form-control" onChange={handleChange} id="email" />
  </div>
  <div className="mb-3">
    <label htmlFor="password" className="form-label">Password</label>
    <input type="password" onChange={handleChange} className="form-control" id="password"/>
  </div>
  <div className="dropdown">
  <button className="btn btn-secondary dropdown-toggle"  type="button" data-bs-toggle="dropdown" aria-expanded="false">
    {formData.role}
  </button>
   
  <ul className="dropdown-menu">
    <li><a className="dropdown-item" onClick={(e)=>{e.preventDefault();
      handleDropdown('USER')
    }} >user</a></li>
    <li><a className="dropdown-item" onClick={(e)=>{e.preventDefault();
      handleDropdown('ADMIN')
    }} >admin</a></li>

    
  </ul>
  
</div>
  
  <div className="form-floating">
  <textarea className="form-control" onChange={handleChange} placeholder="Leave a comment here" id="address" style={{height:'100px'}}></textarea>
  <label htmlFor="address">Address</label>
  <br />
</div>
  
  
  <button type="submit" className="btn btn-primary">Submit</button>
</form></div>
<p className="mt-3 text-primary">{messsgae}</p>

</>)
}

export default Signup;