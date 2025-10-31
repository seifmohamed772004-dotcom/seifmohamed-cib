import React, { Component } from 'react';
import './button.css'
import './General.css'
const LandingSecButton = (props) => {
    return ( 
        <>
            <button className='LandingSecButton'> {props.buttonname} </button>
        </>
     );
}
 
export default LandingSecButton;