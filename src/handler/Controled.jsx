import React, { useState } from 'react';

const Controled = () => {
const [sow,setSow]=useState("")
    const henadler=(e)=>{
e.preventDefault()
    }
    const change=(eve)=>{
setSow(eve.target.value)
console.log(eve.target.value);

    }

    return (
        <div>
            <form onSubmit={henadler}>
                <input type="text" onChange={change} defaultValue={sow} /><br />
                <input type="password" name=""/><br />
                <input type="submit" value="sumbit" />
            </form>
            <p>{sow}</p>
        </div>
    );
};

export default Controled;