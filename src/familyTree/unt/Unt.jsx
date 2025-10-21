import React, { useContext } from 'react';
import Cousin from '../Cousin';
import { AssetContext } from '../FamiltyTree';

const Unt = () => {
    const conset=useContext(AssetContext)
    console.log(conset);
    
    return (
        
        <div>
            <p>unt</p>
          
            <section className='flex'>
                 <Cousin name="akahsi"></Cousin>
            <Cousin name="batashi"></Cousin>
            </section>
         
        </div>
    );
};

export default Unt;