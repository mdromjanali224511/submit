import React, { use } from 'react';
import Special from './Special';
import { AddMoneyContext } from '../FamiltyTree';

const Myself = () => {
    const [addMonye,setAddMoney]=use(AddMoneyContext)
    return (
        <div>
            <p>myslef</p>
            <button onClick={()=>setAddMoney(addMonye + 1000)}>add thousands</button>
            <Special></Special>
        </div>
    );
};

export default Myself;