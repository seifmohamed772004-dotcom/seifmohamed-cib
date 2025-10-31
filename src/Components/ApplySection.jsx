import React from 'react';

import './ApplySection.css'
import ApplyCard from './ApplyCard';
import './ApplyCard.css'
import Visa from '../Assets/Visa Icon.png'
import CIB from '../Assets/CIB Icon.png'
import Loan from '../Assets/Loan Icon.png'
import OrangeTitle from './OrangeTitle';
const ApplySection = () => {
    return ( <div className='container'>

        <div className='apply-cont2'>

            <div>

            <p>
                Apply Now
            </p>


            <OrangeTitle title = ' Apply online now for cards and loans with ease!'/>

            </div>
                
        </div>

            <div className='cards'>
            <ApplyCard title='Apply for a New Account' img= {CIB} />
            <ApplyCard title='Apply for a card' img= {Visa} />
            <ApplyCard title='Apply for a card' img= {Loan} />

            </div>



    </div> );
}
 
export default ApplySection;