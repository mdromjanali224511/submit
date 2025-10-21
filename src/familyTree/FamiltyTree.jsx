import React, { createContext, useState } from 'react';
import Grandpa from './Grandpa';
import './familytree.css'

export const AssetContext=createContext("")
export const AddMoneyContext=createContext(0)
const FamiltyTree = () => {
   const newAsset='gold'
   const [addMonye,setAddMoney]=useState(0)
    return (
        <div>
            <h3>familytree</h3>
            <h4>total tk: {addMonye}</h4>
            
            <div className='border div flex'>
                <AddMoneyContext value={[addMonye,setAddMoney]}>
                    <AssetContext.Provider value={newAsset}>
                      <Grandpa></Grandpa>
                </AssetContext.Provider>
                </AddMoneyContext>
            </div>
        </div>
    );
};

export default FamiltyTree;