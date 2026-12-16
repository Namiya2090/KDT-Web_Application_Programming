import { useState } from "react";
import "./light-switch-app.css";

function LightSwitch() {
  // 전구의 켜짐 상태 지정
  const [isOn, setIsOn] = useState(false);

  function toggleLight() {
    setIsOn(!isOn);
  }

  return (
    <section className={`light-switch-app ${isOn ? "on" : "off"}`}>
      <h1>LIGHT SWITCH</h1>

      <div className="light-switch-app__bulb">
        <div className="light-switch-app__bulb-head"></div>
        <div className="light-switch-app__bulb-body"></div>
      </div>

      <p className="light-switch-app__state-message">
        {isOn ? "전구가 켜졌어요!" : "전구가 꺼졌어요!"}
      </p>

      <button
        type="button"
        className="light-switch-app__switch"
        onClick={toggleLight}
      >
        <span className="light-switch-app__switch-handle"></span>
      </button>
      <span className="light-switch-app__state">{isOn ? "ON" : "OFF"}</span>
    </section>
  );
}

export default LightSwitch;
