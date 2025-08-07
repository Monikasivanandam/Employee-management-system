import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import '../Css/Employee.css'


function Employee() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:3000/employees/${id}`)
            .then(res => setEmployee(res.data))
            .catch(() => alert("Employee not found"));
    }, [id]);

    const handleDelete = () => {
        const confirmDelete = window.confirm("Are you sure you want to delete this employee?");
        if (!confirmDelete) return;

        axios.delete(`http://localhost:3000/employees/${id}`)
            .then(() => {
                alert("Employee deleted");
                navigate('/Home'); 
            });
    };

    if (!employee) return <div className='employee-loading'>Loading...</div>;

    return (
        <div className='employee-container'>
            <p><strong>Name:</strong> {employee.name}</p>
            <p><strong>Email:</strong> {employee.email}</p>
            <p><strong>Address:</strong> {employee.address}</p>
            <p><strong>Salary:</strong> ₹{employee.salary}</p>
            <p><strong>Department:</strong> {employee.department}</p>

            <button onClick={handleDelete}>Delete</button>

            <Link to="/Employee"><button>Back to Home</button></Link>
        </div>
    );
}

export default Employee;
