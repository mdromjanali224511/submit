import React from 'react';

const FormAction = () => {
    const formAction=(even)=>{
        
console.log(even.get('name'));

    }
    return (
        <div>
            <form action={formAction}>
                <input type="text" name='name' /><br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default FormAction;