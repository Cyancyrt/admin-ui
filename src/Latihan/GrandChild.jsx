import React, { useState } from "react";
import GreatGrandChild from "./GreatGrandChild";

// Component GrandChild
function GrandChild(props) {
  return (
    <div className="p-10 bg-green-200">
      <GreatGrandChild count={props.count} />
    </div>
  );
}

export default GrandChild;
