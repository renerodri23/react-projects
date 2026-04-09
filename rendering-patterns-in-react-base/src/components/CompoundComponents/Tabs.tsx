import React, { useState } from "react";
import classes from "./CompoundComponents.module.css";
interface TabsProps {
  children: React.ReactNode;
}

const Tabs = ({ children }: TabsProps) => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
  }

  const tabElements = React.Children.toArray(children).filter(
    (child) => React.isValidElement(child)
  )
  return (
    <div className={classes.Tabs}>
      <ul>
        {
          tabElements.map((child, index) => (
            <li 
            key={index}
            className={index === activeTab ? classes.TabActive : ""}
            onClick={() => handleTabClick(index)}>
              {child.props.label}
            </li>
          ))
        }
      </ul>
      <p className={classes.TabContent}>
        {tabElements[activeTab]}
      </p>
    </div>
  );
};

export default Tabs;
