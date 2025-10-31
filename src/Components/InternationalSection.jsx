import React from 'react';
import Pic from '../Assets/internationalPic.png'
import './InternationalSection.css'
import SubTitle from './SubTitle';
import Buttontitle from '../Components/button'
const InternationalSection = () => {
    return ( <div className='container1'>
        <div className='Int-cont'>
            <img src={Pic} alt=""  />


        </div>

                    <div className='int-subcont'>
            <h2>
                CIB on an international scale
            </h2>

            <SubTitle name1 = 'Learn more about CIBs presence outside of Egypt'/>

           <Buttontitle buttonname='Discover More' />
        </div>


    
    </div> );
}
 
export default InternationalSection;