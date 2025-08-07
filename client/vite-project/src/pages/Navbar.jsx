import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../Css/index.css';
import bg from '../assets/1.webp';


const Navbar = () => {
    const [admin, setAdmin] = useState({});

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setAdmin(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/";
    };
    const bgStyle = {
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        width: '100%',
        marginTop: "1rem"
    };
    return (
        <>
            <div className="buttons">


                <Link to="/Dashboard"><button>Dashboard</button></Link>
                <Link to="/Employee"><button>Employee</button></Link>
                <Link to="/departments"><button>Manage Departments</button></Link>
                <Link to="/Logout"><button onClick={handleLogout}>Logout</button></Link>

            </div>
            <div style={bgStyle}>

                <h1 className='animate__animated animate__wobble' style={{ fontSize: '100px', textAlign: 'center', paddingTop: '100px', color: 'white', fontFamily: 'cursive' }}>Welcome</h1>

            </div >



        </>

    )
}

export default Navbar;