import React from 'react';

const Submit = () => {
    const handlersubmit=(e)=>{
        e.preventDefault()
console.log('sumbt',e.target.name.value);
console.log('email', e.target.email.value)

    }
    return (
        <div>
            <form onSubmit={handlersubmit}>
                <input type="text" name='name' placeholder='type name' /><br />
                <input type="email" name="email" id="" /><br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default Submit;