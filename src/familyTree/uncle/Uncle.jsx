import React from 'react';
import Cousin from '../Cousin';

const Uncle = () => {
    return (
        <div>
            <p>uncle</p>
            <section className='flex'>
                <Cousin name="badsh"></Cousin>
            <Cousin name="aiyob"></Cousin>
            </section>
        </div>
    );
};

export default Uncle;