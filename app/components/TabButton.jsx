import React from "react";

export const TabButton = ({ active, selectTab, children }) => {
  const buttonClasses = active
    ? "text-black border-b border-pink-200"
    : "text-white hover:text-white";

  return (
    <button onClick={selectTab}>
      <p className={`mr-3 font-semibold hover:text-white ${buttonClasses}`}>
        {children}
      </p>
    </button>
  );
};

export default TabButton;
