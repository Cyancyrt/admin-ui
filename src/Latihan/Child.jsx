import React, { useState } from "react";
import GrandChild from "./GrandChild";

// Component Child
function Child(props) {
  return (
    <div className="p-10 bg-blue-200">
      <GrandChild count={props.count} />
    </div>
  );
}

export default Child;
