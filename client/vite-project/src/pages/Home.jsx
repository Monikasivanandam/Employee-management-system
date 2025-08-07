import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../Css/index.css'


const Home = () => {
    const [employees, setEmployees] = useState([]);
    const [form, setForm] = useState({
        name: '',
        email: '',
        address: '',
        salary: '',
        department: ''
    });

    useEffect(() => {
        axios.get('http://localhost:3000/employees').then(res => setEmployees(res.data));
    }, []);

    const handleSubmit = e => {
        e.preventDefault();
        axios.post('http://localhost:3000/employees', form).then(() => {
            alert('Employee Added');
            window.location.reload();
        });
    };

    const handleDelete = id => {
        axios.delete(`http://localhost:3000/employees/${id}`).then(() => {
            alert('Employee Deleted');
            window.location.reload();
        });
    };

    return (
        <div className='container'>

            <h1>Employee Management</h1>
            <form onSubmit={handleSubmit}>
                <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
                <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
                <input placeholder="Address" onChange={e => setForm({ ...form, address: e.target.value })} />
                <input placeholder="Salary" onChange={e => setForm({ ...form, salary: e.target.value })} />
                <input placeholder="Department" onChange={e => setForm({ ...form, department: e.target.value })} />
                <button type="submit">Add</button>
            </form>


            <h2>Employees</h2>
            <ul>
                {employees.map(emp => (
                    <li key={emp.id}>
                        Name:
                        <Link to={`/employee/${emp.id}`}>
                            <button>  {emp.name}</button>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>



    );
}

export default Home;
