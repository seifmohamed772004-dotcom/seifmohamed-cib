import React, { Component } from 'react';
import Nav from '../Components/nav';
import Landingcomp from '../Components/landingsec'
import Tempnav from '../Components/Tempnav';
import ApplySec from '../Components/ApplySection'
import LearningCenterSec from '../Components/LearningCenter'
import NewsSection from './../Components/NewsSection';
import InternationalSection from './../Components/InternationalSection';

const Home = () => {
    return ( 
        <>
            <Nav/>
            <Landingcomp/>
<Tempnav/>
<ApplySec/>
<LearningCenterSec/>
<NewsSection/>
<InternationalSection/>

        </>
     );
}
 
export default Home;