import React, { useState } from 'react';
import Secondform from './Secondform';
import Thirdform from './Thirdform';




const Firstform = () => {

    const [count,setCount]=useState([])

const addproduct=newproducts=>{
const productAdd=[...count,newproducts]
setCount(productAdd)
}
    return (
        <div>
            <Secondform addproduct={addproduct}></Secondform>
            <Thirdform count={count}></Thirdform>
        </div>
    );
};

export default Firstform;