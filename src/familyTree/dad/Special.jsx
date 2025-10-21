import React, { useContext } from 'react';
import { AssetContext } from '../FamiltyTree';

const Special = () => {
    const newseet=useContext(AssetContext)
    console.log(newseet);
    
    return (
        <div>
            <p>special: {newseet}</p>
        </div>
    );
};

export default Special;