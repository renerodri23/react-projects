import React from "react";

interface ChildComponentProps {
  render: (name: string) => JSX.Element;
}
export const ChildComponent: React.FC<ChildComponentProps> = ({ render } ) => {
  const name = "Developer";
  return (
    <div>
    {render(name)}
    </div>
  );
};

export const ParentComponent: React.FC = () => {
  return (
    <ChildComponent render={(name) => <p> Hello, {name} !</p>}/>
  );
};
