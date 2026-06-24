import { StrictMode } from "react";
import { useState,useEffect } from "react";
import './styles.css';
import {useNavigate } from "react-router-dom";
import heroImage from "../assets/hero-section.png";
function Home(){
  const navigate =useNavigate();
  const [studentCount, setStudentCount] = useState(0);
  const [deptCount, setDeptCount] = useState(0);
  const [yearCount, setYearCount] = useState(0);

    useEffect( ()=> {
      let studentStart =0;
      const studentEnd = 50;
      const studentTimer = setInterval(()=> {
        studentStart += 1;
        setStudentCount(studentStart);
        if (studentStart=== studentEnd) clearInterval (studentTimer);
      },30);
    
        let deptStart = 0;
        const deptEnd = 5;
        const deptTimer = setInterval(() => {
            deptStart += 1;
            setDeptCount(deptStart);
            if (deptStart === deptEnd) clearInterval(deptTimer); 
        }, 200); 

        
        let yearStart = 0;
        const yearEnd = 3;
        const yearTimer = setInterval(() => {
            yearStart += 1;
            setYearCount(yearStart);
            if (yearStart === yearEnd) clearInterval(yearTimer); 
        }, 300);

       
        return () => {
            clearInterval(studentTimer);
            clearInterval(deptTimer);
            clearInterval(yearTimer);
        };
    }, []);

    return(
        <>
        <div className="hero">

  <div className="hero-content">

    <h1>
      Welcome To Students Management Portal
    </h1>

    <p>
      Manage Students Record Efficiently
    </p>

    <div className="hero-buttons">

      <button className="view-btn" onClick={( )=> navigate('/students')}>View Students</button>

      <button className="add-btn" onClick={()=> navigate ('/AddStudents') }>Add Student</button>

    </div>

  </div>

  <div className="hero-image">

    <img src={heroImage} alt="student"/>

  </div>

</div>
        
         <div className="dashboard-grid1 ">
        <div className='dashboard'>
        <span className="icon">👨‍🎓</span>
        <div className="count">{studentCount}</div>
        <div className="lable"> Students</div>

        </div>
        <div className='dashboard'>
        <span className="icon">🏢</span>
        <div className="count">{ deptCount}</div>
        <div className="lable">Department</div>
        </div>

        <div className='dashboard'>
        <span className="icon">🎓</span>
        <div className="count">{yearCount}</div>
        <div className="lable">Acadamic Year</div>
        </div>
          </div>
          
          </>
        
    );
    
}
export default Home;
      