import { useState } from "react";
import { EXAMPLES } from "./data.js";
import Header from "./components/Header/Header.jsx"
//import TabButton from "./components/TabButton.jsx";
import CoreConcepts from "./components/CoreConcepts.jsx";
//import Section from "./components/Section.jsx";
import Examples from "./components/Examples.jsx";

function App() {

  const [selectedTopic, setselectedTopic] = useState();

   function handleSelect(selectedTab){
    // selectedTab is like- components, jsx, props,
    //console.log('Hello, handleSelect', selectedTab);
    //selectedTopic = `You have selected ${selectedTab}`;
    setselectedTopic(selectedTab);
   }
  
  let tabContent = ( <p>Please select a topic</p>);
  if(selectedTopic) {
    tabContent = (
            <div id="tab-content">
            <h3> {EXAMPLES[selectedTopic].title} </h3>
            <p>
              {EXAMPLES[selectedTopic].description}
            </p>
           <pre>
            <code>
              {EXAMPLES[selectedTopic].code}
            </code>
            </pre>
          </div> ) ;
  }
  
  return (
    <>
      <Header />
      <main>
        <CoreConcepts />
        <Examples selectedTopic={selectedTopic} handleSelect={handleSelect} tabContent={tabContent} />
      </main>
    </>
  );
}

export default App;
