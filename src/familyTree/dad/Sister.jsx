import React, { use } from 'react';
import { GetBonus, GetJobContext } from '../../App';

const Sister = () => {
    const goldd=use(GetJobContext)
    const [thousand,setThousand]=use(GetBonus)
    return (
        <div>
            <p>sister {goldd}</p>
            <small>{thousand}</small>
        </div>
    );
};

export default Sister;