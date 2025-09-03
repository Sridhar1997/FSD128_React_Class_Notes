import logo from './logo.svg';
import './App.css';
import FuntionalComponent from './Component/FunctionalComponent';
import ArrowFunction from './Component/ArrowFunction';
import ClassComponent from './Component/ClassComponent';
import PropsFunctionalComponent from './Component/PropsFunctionalComponent';
import PropsArrowFuntions from './Component/PropsArrowFunctions';
import PropsClassComponent from './Component/PropsClassComponent';
import StateFuntionalComponent from './State/StateFunctionalComponent';
import CounterAppFC from './Project/CounterAppFC';
import StateClassComponent from './State/StateClassComponent';
import InputField from './State/InputField';
import Toggle from './State/Toggle';
import Fruits from './Lists&Keys/Fruits';
import Person from './Lists&Keys/Person';
import Students from './Lists&Keys/Students';
import InlineCSS from './CSSTypes/InlineCSS';
import ObjectCSS from './CSSTypes/ObjectCSS';
import ExternalCSS from './CSSTypes/ExternalCSS';
import CelsiusToFahrenheitAPP from './Project/CelsiusToFahrenheitAPP';
import MileToKMApp from './Project/MileToKMApp';
import SIC from './Project/SIC';
import Demo from './ReactBootstrap/Demo';
import Demo1 from './ReactBootstrap/Demo1';
import RegisterForm from './Form/RegisterForm';

import FormikExample from './Form/FormikExample';
import ControlledComponent from './Form/ControlledComponent';
import UnControlledComponent from './Form/UnControlledComponent';
import ProjectCounterApp from './CustomHook/ProjectCounterApp';
import NewHookuseReducer from './Project/NewHookuseReducer';
import TodoApp from './Project/TODOAPP';
import LifeCycleClassComponent from './LifeCycle/LifeCycleClassComponent';
import UseEffectHook from './LifeCycle/UseEffectHook';
import APIExample from './LifeCycle/APIExample';



import Layout from './Page/Layout';
import PageHome from './Page/PageHome';
import PageBlogs from './Page/PageBlogs';
import PageProducts from './Page/PageProducts';
import PageForm from './Page/PageForm';
import PageContact from './Page/PageContact';
import EMS from './Page/EMS';


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import PPFConvert from "./PPFConvert";




function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/* <img src={logo} className="App-logo" alt="logo" /> */}
        {/* <h1>Front End Web Development - React JS </h1> */}

        {/* <FuntionalComponent/>
        <ArrowFunction/>
        <ClassComponent/>

        <PropsFunctionalComponent name="Sridhar"  skill="React JS"/>
        <PropsArrowFuntions name="Sasi" skill="PHP"/>
        <PropsClassComponent name="Abi" skill="VUE JS"/> */}

        {/* <StateFuntionalComponent/> */}
        {/* <CounterAppFC/> */}
        {/* <StateClassComponent/> */}

        {/* <InputField/> */}
        {/* <Toggle/> */}
        {/* <Fruits/> */}
        {/* <Person/> */}
        {/* <Students/> */}

        {/* <InlineCSS/> */}
        {/* <ObjectCSS/> */}
        {/* <ExternalCSS/> */}

        {/* <CelsiusToFahrenheitAPP/> */}
        {/* <MileToMApp/> */}
        {/* <SIC/> */}

        {/* <Demo/> */}
        {/* <Demo1/> */}

        {/* <RegisterForm/> */}
        {/*  <FormikExample/> */}

        {/* <ControlledComponent/> */}
        {/* <UnControlledComponent/> */}

        {/* <ProjectCounterApp/> */}
        {/* <NewHookuseReducer/> */}
        {/* <TodoApp/> */}



        {/* <LifeCycleClassComponent/> */}
        {/* <UseEffectHook/> */}
        {/* <APIExample/> */}


       {/*  <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<PageHome/>} />
              <Route path="blogs" element={<PageBlogs/>}/>
              <Route path="contact" element={<PageContact/>}/>
              <Route path="form" element={<PageForm/>}/>
              <Route path="products" element={<PageProducts/>}/>
              <Route path="ems" element={<EMS/>}/>
            </Route>
          </Routes>
        </BrowserRouter> */}

         <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/ppf" element={<PPFConvert />} />
      </Routes>
    </BrowserRouter>



      </header>
    </div>
  );
}

export default App;
