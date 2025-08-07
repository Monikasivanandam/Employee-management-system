import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import "../Css/Dashboard.css"

const List = () => {
    const [employees, setEmployees] = useState([]);
    const [totalSalary, setTotalSalary] = useState(0);
    const [totalEmployees, setTotalEmployees] = useState(0);
    const [totalCategory, setTotalCategory] = useState(0)

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = () => {
        axios.get('http://localhost:3000/employees').then(res => {
            setEmployees(res.data);
            calculateTotals(res.data);
        });
    };

    const Totalcategory = () => {

        axios.get('http://localhost:3000/departments').then(res => {
            setTotalCategory(totalCategory.length);

        });

    }

    const calculateTotals = (data) => {
        const total = data.reduce((acc, emp) => acc + parseFloat(emp.salary), 0);
        setTotalSalary(total);
        setTotalEmployees(data.length);



    };

    const handleDelete = (id) => {
        axios.delete(`http://localhost:3000/employees/${id}`).then(() => {
            alert('Employee Deleted');
            fetchEmployees();
        });
    };

    return (
        <div className='list-container'>
            <h2>Employee Summary</h2>
            <div className="summary">
                <p><strong>Total Employees:</strong> {totalEmployees}</p>
                <p><strong>Total Salary:</strong> ₹{totalSalary}</p>
                <p><strong>Total Department:</strong> {totalCategory}</p>
            </div>
            <Link to="/navbar" ><button className='back-btn'>Back to Home</button></Link>
        </div>
    );
}

export default List;
