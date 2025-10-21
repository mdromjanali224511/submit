import React from 'react';

const Thirdform = ({count}) => {

    
    return (
        <div>
            
            
            <p>product:{count.length} </p>
            <div>
                     <table>
                        <thead>
                            <tr>
                                <th>sl no</th>
                                <th>product name</th>
                                <th>product qty</th>
                            </tr>
                        </thead>
                        <tbody>
            {
                count.map((data,index)=><tr key={index}>
                                <td>{index+1}</td>
                                <td>{data.name}</td>
                                <td>{data.pqty}</td>
                            </tr>
                      
                )
            }  
             </tbody>
                    </table>
                   
                   </div>
       
        </div>
    );
};

export default Thirdform;