import TabButton from "./TabButton.jsx";
import Section from "./Section.jsx";
import Tabs from "./Tabs.jsx";

export default function Examples({selectedTopic, handleSelect, tabContent}) {
    return (        
        <Section id="examples" title="Examples">
          <Tabs 
            buttons={<>
                    <TabButton isSelected={selectedTopic === "components"} onSelect={() => handleSelect("components")} label="Components" />
                    <TabButton isSelected={selectedTopic === "jsx"} onSelect={() => handleSelect("jsx")} label="JSX" />
                    <TabButton isSelected={selectedTopic === "props"} onSelect={() => handleSelect("props")} label="Props" />
                    <TabButton isSelected={selectedTopic === "state"} onSelect={() => handleSelect("state")} label="State" />
                </>}>
            {tabContent}
          </Tabs>
        </Section>
    );
}