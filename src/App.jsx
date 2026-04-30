import { BrowserRouter } from 'react-router-dom';
import './index.css';
import Navbar from './Layout/Navbar';
import Footter from './Layout/Footter';
import Hero from './Components/Hero';
import Numsec from './SubCompo/Numsec';
import Agents from './Pages/Agents';
import Workflow from './Components/Workflow';
import Capabilities from './Components/Capabilities';
import Last from './SubCompo/Last';


function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Hero/>
      <Numsec/>
      <Agents/>
      <Workflow/>
      <Capabilities/>
      <Last/>
      <Footter/>
    </BrowserRouter>
  );
}

export default App;