import { StrictMode } from "react";
import leafImg  from "../assets/OIP.jpg";


function Students(){
    const students =[{id:1,name:"Ramesh",department :"CSE",year:3},
        {id:2,name:"Ram",department:"ECE",year :2},{id:3,name:"Esai",department:"IT",year:3},
        {id:4,name:"kumar",department:"EEE",year:3},{id:5,name:"Saran",department:"Mech",year:2},
        {id:6,name:"Sanjay",department:"CSE",year:3},{id:7,name:"Bala",department:"ECE",year:2},
        {id:8,name:"Ravi",department:"IT",year:3},{id:9,name:"Barath",department:"EEE",year:1},{id:10,name:"Mani",department:"IT",year:3},
        {id:11,name:"Arul",department:"EEE",year:3},{id:12,name:"Selva",department:"EEE",year:3}
    ];
    return (
<> 
        <div className="leaf-right1">
  <img src={leafImg} alt="" />
</div>

        <div className="students-page">
            <h1 id="head"> Students List 📋</h1>
             <div className="dashboard-grid ">
            {students.map((students)=>(
                <div   key={students.id}>
                   <div className='dashboard'>
                    <p className="student-name">👨‍🎓 Students Name:{students.name}</p>
                    <p className="department">Students Department :{students.department}</p>
                    <p className="department">Students Year : {students.year}</p>
                </div>
                </div>
            ))}
        </div>
        </div>
        </>
    );
}
export default Students;