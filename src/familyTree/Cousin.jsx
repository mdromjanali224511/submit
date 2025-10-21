import React, { use, useContext } from 'react';
import { AddMoneyContext, AssetContext } from './FamiltyTree';

const Cousin = ({name}) => {
    const consett=useContext(AssetContext)
    const [addMonye,setAddMoney]=use(AddMoneyContext)
    return (
        <div>
            <p>{name}</p>
            <small>{addMonye}</small>
            <p>{consett}</p>
        </div>
    );
};

export default Cousin;