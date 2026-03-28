import { useState } from "react";
import { addStudent } from "../services/studentService";

function AddStudent(){

const [student,setStudent]=useState({
name:"",
email:"",
course:""
});

const handleChange=(e)=>{
setStudent({...student,[e.target.name]:e.target.value});
};

const handleSubmit=(e)=>{
e.preventDefault();
addStudent(student);
};

return(

<form onSubmit={handleSubmit}>

<input
name="name"
placeholder="Name"
onChange={handleChange}
/>

<input
name="email"
placeholder="Email"
onChange={handleChange}
/>

<input
name="course"
placeholder="Course"
onChange={handleChange}
/>

<button type="submit">
Add Student
</button>

</form>

);

}

export default AddStudent;