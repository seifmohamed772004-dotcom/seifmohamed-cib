import React, { Component } from 'react';
import './landingsec.css'
import './General.css'
import LandingSecButton from '../Components/button'
import Buttontitle from '../Components/button'

const  landingSec = () => {
    return ( <>

<section className='landingsecmain'>

<h1 className='landingsectitle'>CIB</h1>

<p className='landingsecdesc'>Delivering value to our clients, our 
community <br></br>and our shareholders</p>

<Buttontitle buttonname='Discover More' />

</section>





    </> );
}
 
export default landingSec ;