import React, { useState } from 'react';
import './styles.css';
import leafImg1 from "../assets/IOP_4.png";
   
function AddStudent() {
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('0');
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    let tempErrors = {};

    if (!name.trim()) tempErrors.name = "Name is required";
    if (!email.trim()) tempErrors.email = "Email is required";
    if (!department.trim()) tempErrors.department = "Department is required";

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
        setSuccessMessage("Student Added Successfully");
    
      setName('');
      setEmail('');
      setDepartment('');
      setYear('1');
    } else {
      setSuccessMessage('');
    }
  };

  return (
    <div className='add-student-page'>

    <div className="leaf-right">
  <img src={leafImg1} alt="leaf" />
</div>

         <div className='welcome'>
     <h2>🎓 Student Management Portal</h2>
               <h1>Add New Student</h1>
     </div>
     
      {successMessage &&( <div className='success'> <p >{successMessage}</p> </div>)}
       
      <div className='form-preview-wrapper'>
      <form className='form-card' onSubmit={handleSubmit}>
        <h3 className='live'>Add Students Details </h3>
        <div className='final'>
          <label>Student Name:</label><br />
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          {errors.name && <p  className='error'>{errors.name}</p>}
        </div>

        <div className='final'>
          <label>Email:</label><br />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {errors.email && <p  className='error'>{errors.email}</p>}
        </div>

        <div className='final'>
          <label>Department:</label><br />
          <select value={department} onChange={(e) => setDepartment(e.target.value)} >
            <option value="1">Select Dept</option>
            <option value="IT">IT</option>
             <option value="EEE">EEE</option>
              <option value="MECH">MECH</option>
               <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
            </select>
          {errors.department && <p  className='error'>{errors.department}</p>}
          
        </div>

        <div className='final'>
          <label>Year:</label><br />
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">Select Year</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
           
          </select>
        </div>

        <br />
        <button type="submit" className='submition'>Submit</button>
      </form>
     
      <div className='preview'>
        <h3 className="live">Live Preview Section</h3>
        <p>Name 👤 : {name}</p>
        <p>Email 📧 : {email}</p>
        <p>Department 🏢 : {department}</p>
        <p>Year 🎓: {year}</p>
      </div>
    </div>
    </div>
  );
}
export default AddStudent;
