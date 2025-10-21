
import Dad from './dad/Dad';
import Uncle from './uncle/Uncle';
import Unt from './unt/Unt';
import './familytree.css'
const Grandpa = () => {
  
    return (
        <div>     
                <h1>Grandpa</h1>
             
                <section className='flex'> 
                     
                    <Dad></Dad>
            <Uncle></Uncle>
            <Unt></Unt>
                </section>
            </div>
       
    );
};

export default Grandpa;