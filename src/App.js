import React, { createContext, useEffect, useState } from "react";
import useMightyMouse from "react-hook-mighty-mouse";
import "./styles.css";
import { Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import Home from './screens/Home';
import LearnMore from './screens/LearnMore';
import Improvements from "./screens/Improvements";

export const AuthContext = createContext();

export default function App() {
  const [tourdone, setTourdone] = useState(false);
  // const [tiredness, setTiredness] = useState(0);
  // const [strabtype, setStrabtype] = useState("Exotropic");
  // const [eye, setEye] = useState("right");
  // const [isTourOpen, setIsTourOpen] = useState(true);
  // const [pupilPosition, setPupilPosition] = useState({ left: 0, right: 0 });

  // const { selectedElement: lefteye } = useMightyMouse(true, "left-eye", { x: 45, y: 45 });

  // const { selectedElement: righteye } = useMightyMouse(true, "right-eye", { x: 45, y: 45 });
  
  // const angleLeftEye = lefteye.position.angle;
  // const angleRightEye = righteye.position.angle;

  // Log the new angles whenever they change
  // useEffect(() => {
  //   console.log(`Left eye angle: ${angleLeftEye}`);
  //   console.log(`Right eye angle: ${angleRightEye}`);
  // }, [angleLeftEye, angleRightEye]);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     // console.log("driftSpeed: ", driftSpeed)
  //     setDrift(oldDrift => oldDrift + (strabtype === "exotropic" ? -driftSpeed : driftSpeed));
  //     // console.log(`Drift: ${drift}`);
  //   }, 1000);
  //   return () => clearInterval(interval);
  // }, [strabtype]);

  // const { left, right } = useSpring({
  //   from: { left: 0, right: 0 },
  //   to: {
  //     left: eye === "left" && (strabtype === "exotropic" ? -30 : 30),
  //     right: eye === "right" && (strabtype === "exotropic" ? 30 : -30)
  //   },
  //   config: { duration: 2000 }
  // });

  // useEffect(() => {
  //   if (eye === "left") {
  //     right.set(0);
  //   } else if (eye === "right") {
  //     left.set(0);
  //   }
  // }, [eye, left, right]);

  // useEffect(() => {
  //   console.log("Drift: ", drift);
  // }, [drift]);

  // useEffect(() => {
  //   console.log("Drift: ", drift);
  //   setPupilPosition({
  //     left: strabtype === "exotropic" ? -drift : drift,
  //     right: strabtype === "exotropic" ? drift : -drift
  //   });
  // }, [drift, strabtype]);

  // const redEye =
  //   (angleLeftEye < 30 || (angleLeftEye < 360 && angleLeftEye > 330)) &&
  //   (angleRightEye > 150 && angleRightEye < 210);

  // const styleLeftEye = {
  //   left: '5vw', // '5vw' is equivalent to '5% of the viewport width
  //   transform: `rotate(${-angleLeftEye + drift}deg)`,
  //   backgroundColor: redEye ? "#f8c6c6" : "#f3efef",
  //   transition: `all ${tiredness}s ease`
  // };
  // const styleRightEye = {
  //   transform: `rotate(${-angleRightEye + drift}deg)`,
  //   backgroundColor: redEye ? "#f8c6c6" : "#f3efef",
  //   transition: `all ${tiredness}s ease`
  // };

  return (
    <AuthContext.Provider
      value={{ tourdone, setTourdone }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learnmore" element={<LearnMore />} />
          <Route path="/improvements" element={<Improvements />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}