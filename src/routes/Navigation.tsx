import { BrowserRouter } from "react-router-dom";
import { Routes, Route, NavLink } from "react-router-dom";
import logo from '../logo.svg';


export const Navigation = () => {
    return (
        <BrowserRouter>
            <div className="main-layout">
                <nav>
                    <img src={logo} alt="Logo" />
                    <ul>
                        <li><NavLink className={({isActive})=> isActive ? 'nav-active': ''} to="/home">Home</NavLink></li>
                        <li><NavLink className={({isActive})=> isActive ? 'nav-active': ''}to="/about">About</NavLink></li>
                        <li><NavLink className={({isActive})=> isActive ? 'nav-active': ''}  to="/users">Users</NavLink></li>
                    </ul>
                </nav>
            <Routes>
                <Route path="/home" element={<h1>Home Page</h1>} />
                <Route path="/about" element={<h1>About Page</h1>} />
                <Route path="/users" element={<h1>Users Page</h1>} />
            </Routes>
            </div>
        </BrowserRouter>
    )
}
