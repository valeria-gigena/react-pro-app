import { BrowserRouter } from "react-router-dom";
import { Routes, Route, NavLink } from "react-router-dom";
import logo from '../logo.svg';
import { routes } from "./routes";

import { Suspense } from "react";

export const Navigation = () => {
    return (
        <Suspense fallback={<h1>Loading...</h1>}>
        <BrowserRouter>
            <div className="main-layout">
                <nav>
                    <img src={logo} alt="Logo" />
                    <ul>
                        {
                            routes.map(({ to, name }) => (
                                <li key={to}>
                                    <NavLink className={({ isActive }) => isActive ? 'nav-active' : ''} to={to}>{name}</NavLink>
                                </li>
                            ))
                        }

                    </ul>
                </nav>
                <div>
                <Routes>
                    {
                        routes.map(({ path, Component }) => (
                            <Route key={path} path={path} element={<Component />} />
                        ))
                    }
                    <Route path="/*" element={<h1>404 Not Found</h1>} />        
                </Routes>
                </div>
            </div>
        </BrowserRouter>
        </Suspense> 
    )
}
