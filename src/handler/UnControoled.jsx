import React, { useRef, useState } from 'react';

const UnControoled = () => {
    const [get,setGet]=useState("")
    const href=useRef('')
const henadlers=(eves)=>{
    eves.preventDefault()
    console.log(href.current.value);
    

}
const onchage=(evev)=>{
setGet(evev.current.value)
console.log(evev.target.value);

}

    return (
        <div>
                <form onSubmit={henadlers} action="">
                    <input ref={href} onChange={onchage} defaultValue={get} type="text" name="" /><br />
                    <input type="submit" value="sub" />
                </form>
        </div>
    );
};

export default UnControoled;