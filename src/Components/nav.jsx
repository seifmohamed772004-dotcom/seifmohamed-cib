import React, { Component } from 'react';
import './nav.css'
import './General.css'
import logo from '../Assets/CIB Logo.png'
import Title from './navtitle'
const Nav = () => {
    return ( 
        <>
            <div className='mainnav'>
<img src={logo} alt=''/>

<ul className='listsec'>

    <li>
        <Title name = "About Us"/>
    </li>
    

    <li>
        <Title name = " Investor Relations "/>
    </li>

    <li>
        <Title name = "Responsible Banking"/>
    </li>

    <li>
        <Title name = "Newsroom"/>
    </li>

    <li>
        <Title name = "Learning Center"/>
    </li>

    <li>
        <Title name = "Careers"/>
    </li>

    <li>
        <Title name = "Others"/>
    </li>

</ul>
            </div>
        </>
     );
}
 
export default Nav;