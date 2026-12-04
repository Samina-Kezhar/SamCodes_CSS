import React from 'react'
import logo from '../assets/images/saffron-routes-logo.png'

function Navbar() {
  return (
    <>
<nav className="navbar navbar-expand-lg navbar-light bg-white">
    <div className="container-fluid px-4">

        {/* <!-- Top row --> */}
        <div className="d-flex justify-content-between align-items-center w-100 py-3">

            {/* <!-- Logo --> */}
            <a className="navbar-brand fw-bold" href="#">
                <img src={logo} alt="Sweet Slice" height="90rem" width="100rem"/>
            </a>

            {/* <!-- Search bar --> */}
            <form className="d-none d-md-flex" style={{width: "30%"}}>
                <div className="input-group">
                    <input type="search" className="form-control" placeholder="Search"/>
                    <button className="btn btn-light border" type="submit">
                        <i className="fas fa-search"></i>
                    </button>
                </div>
            </form>

            {/* <!-- Icons --> */}
            <div className="d-flex align-items-center">
                <a href="#" className="text-dark me-3 position-relative">
                    <i className="fas fa-shopping-basket fa-lg"></i>
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{fontsize: "0.6rem"}}>
                        1
                    </span>
                </a>
                <a href="#" className="text-dark me-3">
                    <i className="fas fa-bell fa-lg"></i>
                </a>
                <a href="#" className="text-dark me-3">
                    <i className="fas fa-globe fa-lg"></i>
                </a>
                <a href="#" className="text-dark">
                    <img src="images/profile-icon.png" className="rounded-circle" width="28" height="28" alt="Profile"/>
                </a>
            </div>

        </div>
    </div>
<br/>
</nav>
    {/* <!-- Second row --> */}
    <div className="container-fluid px-4 border-top">
        <div className="d-flex justify-content-between align-items-center flex-wrap py-2">

            <ul className="navbar-nav flex-row flex-wrap mb-0">
                <li className="nav-item me-4">
                    <a className="nav-link text-dark" href="#"><i className="fas fa-bars me-1"></i> Home</a>
                </li>
                <li className="nav-item me-4">
                    <a className="nav-link text-dark" href="#">Destinations</a>
                </li>
                <li className="nav-item me-4">
                    <a className="nav-link text-dark" href="#">Packages</a>
                </li>
                <li className="nav-item me-4">
                    <a className="nav-link text-dark" href="#">About</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link text-dark" href="#">Contact</a>
                </li>
            </ul>

            <a href="#" className="btn btn-sm rounded text-white" style={{border:"2px solid #fb923c",backgroundColor:"#fb923c"}}>
                Plan my trip <i className="fas fa-shopping-bag ms-1"></i>
            </a>

        </div>
    </div>
    </>
  )
}

export default Navbar