import { useState } from "react";

type ToggleProps = {
  isToggled?: boolean;
  onToggle?: (value: boolean) => void;
}
export const Toggle:React.FC<ToggleProps> = ({isToggled = false, onToggle}) => {
  const[internalToogle, setInternalToggle] = useState(isToggled);

  const toggle = () => {
    const newToggle = !internalToogle;
    setInternalToggle(newToggle);
    if(onToggle) {
      onToggle(newToggle);
    }
  }
  return (
    <div>
      <button onClick={toggle}>{internalToogle ? "ON" : "OFF"}</button>
    </div>
  );
};

export const ParentComponent = () => {
  const [toggleState, setToggleState] = useState(false);
  return (
    <div>
      <p>Toggle is {toggleState ? "ON" : "OFF"}</p>
      <Toggle isToggled={toggleState} onToggle={setToggleState}/>
    </div>
  );
};
