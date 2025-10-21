import React, { use, useContext } from 'react';
import { GetBonus, GetJobContext } from '../../App';

const Brother = () => {
    const golding =useContext(GetJobContext)
    const [thousand,setThousand]=use(GetBonus)
    return (
        <div>
            <p>broter {golding}</p>
            <small>{thousand}</small>
        </div>
    );
};

export default Brother;