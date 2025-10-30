import React, { Component } from 'react';
import './nav.css'
const title = (props) => {
    return ( 
        <p className = 'listsec'>
            {props.name}
        </p>
     );
}
 
export default title;