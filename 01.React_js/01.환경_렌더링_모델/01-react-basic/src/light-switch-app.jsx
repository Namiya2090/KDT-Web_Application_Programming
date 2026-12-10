import { useState } from "react";
import "./light-switch-app.css";

function LightSwitch() {
  const [isOn, setIsOn] = useState(false);

  function toggleLight() {
    setIsOn(!isOn);
  }

  return (
    <div className={`light-app ${isOn ? "on" : "off"}`}>
      <h1>LIGHT SWITCH</h1>

      <div className="bulb">
        <div className="bulb__head"></div>
        <div className="bulb__body"></div>
      </div>

      <p className="message">
        {isOn ? "전구가 켜졌어요!" : "전구가 꺼졌어요!"}
      </p>

      <button type="button" className="switch" onClick={toggleLight}>
        <span className="switch__handle"></span>
      </button>
      <span className="status">{isOn ? "ON" : "OFF"}</span>
    </div>
  );
}

export default LightSwitch;
