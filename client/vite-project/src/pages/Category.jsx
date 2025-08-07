import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import "../Css/Category.css"

const Category=()=> {
    const [departments, setDepartments] = useState([]);
    const [newDept, setNewDept] = useState('');

    useEffect(() => {
        fetchDepartments();
    }, []);

    const fetchDepartments = () => {
        axios.get('http://localhost:3000/departments')
            .then(res => setDepartments(res.data));
    };

    const handleAddDepartment = (e) => {
        e.preventDefault();
        if (!newDept.trim()) return alert('Department name required');

        axios.post('http://localhost:3000/departments', { name: newDept })
            .then(() => {
                setNewDept('');
                fetchDepartments();
            })
            .catch(err => alert("Department may already exist"));
    };


    const handleDeleteDepartment = (id) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this department?');
        if (!confirmDelete) return;

        axios.delete(`http://localhost:3000/departments/${id}`)
            .then(() => {
                alert('Department deleted');
                fetchDepartments(); 
            });
    };


    return (
        <div className='category-container'>
            <h2>Departments</h2>
            <form className='category-form' onSubmit={handleAddDepartment}>
                <input
                    type="text"
                    value={newDept}
                    onChange={e => setNewDept(e.target.value)}
                    placeholder="New Department"
                />
                <button type="submit">Add</button>
            </form>

            <ul className="department-list">
                {departments.map(dept => (
                    <li key={dept.id} className="department-item">
                        {dept.name}
                        <button
                            className="delete-btn"
                            onClick={() => handleDeleteDepartment(dept.id)}
                            title="Delete"
                        >
                            ❌
                        </button>
                    </li>
                ))}
            </ul>


            <Link to="/navbar"><button className='back-button'>Back to Home</button></Link>
        </div>
    );
}

export default Category;
