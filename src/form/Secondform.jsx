import { useState } from "react";


const Secondform = ({addproduct}) => {
const [error,setError]=useState("")
    const handelar=(e)=>{
e.preventDefault()
// console.log(e.target.pname.value);
// console.log(e.target.pqty.value);
const name=e.target.pname.value
const pqty=e.target.pqty.value
console.log(name,pqty);

if(name.length===0){
setError('plase give me yoiu name');
return;
}
else if(pqty.length===0){
    setError("plse give me product qty");
    return;
}
else{
    setError('')
}


const newproduct={
        name,
        pqty
    }
  
addproduct(newproduct)

    
    }
    
    return (
        <div>
            <form onSubmit={handelar}>
                <input type="text" name="pname"/><br />
                <input type="number" name="pqty"/><br />
                <input type="submit" value="submit" />
            </form>
           
       <p><small style={{color:'red'}}>{error}</small></p>
            
        </div>
    );
};

export default Secondform;