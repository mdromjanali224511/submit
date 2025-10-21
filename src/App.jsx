
import './App.css'
import FamiltyTree from './familyTree/FamiltyTree'
import Grandpa from './familyTree/Grandpa'
import Controled from './handler/Controled'
import UnControoled from './handler/UnControoled'
import Firstform from './form/Firstform'
import { createContext, useState } from 'react'

// import FormAction from './submitform/FormAction'
// import Submit from './submitform/Submit'
export const GetJobContext=createContext('')
export const GetBonus=createContext(0)
function App() {
  const [thousand,setThousand]=useState(0)
const gold='golden'
  return (
    <>
     <button onClick={()=>setThousand(thousand+500)}>click me and get money
      {thousand ===1500 ? 'black' : ''}
     </button>
      <h1> React submit form</h1>
     {/* <Submit></Submit> */}
     {/* <FormAction></FormAction> */}
     {/* <Controled></Controled>
     <UnControoled></UnControoled> */}
     {/* <Firstform></Firstform> */}
  <GetBonus value={[thousand,setThousand]}>
     <GetJobContext.Provider value={gold}>
     <FamiltyTree></FamiltyTree>
   </GetJobContext.Provider>
  </GetBonus>
    </>
  )
}

export default App
