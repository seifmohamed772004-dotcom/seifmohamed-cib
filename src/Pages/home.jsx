import React, { Component } from 'react';
import Nav from '../Components/nav';
import Landingcomp from '../Components/landingsec'
import Tempnav from '../Components/Tempnav';
import ApplySec from '../Components/ApplySection'
import LearningCenterSec from '../Components/LearningCenter'
import NewsSection from './../Components/NewsSection';
import InternationalSection from './../Components/InternationalSection';
import Wecare from '../Components/Wecare';
import FinanceSection from './../Components/AwardsSection';
import AwardsSection from './../Components/AwardsSection'
import Footer from '../Components/Footer';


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
<FinanceSection/>
<AwardsSection/>
<Wecare/>
<Footer/>

        </>
     );
}
 
export default Home;