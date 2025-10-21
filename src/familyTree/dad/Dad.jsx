import React from 'react';
import Brother from './Brother';
import Sister from './Sister';
import Myself from './Myself';

const Dad = () => {
    return (
        <div className='border div'>
            <p>dad</p>
        <section className='flex '>
                <Myself></Myself>
            <Brother></Brother>
            <Sister></Sister>
        </section>
        </div>
    );
};

export default Dad;