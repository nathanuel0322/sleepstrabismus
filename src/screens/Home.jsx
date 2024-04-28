import { animated, config, useSpring } from "react-spring";
import Glitch from "../Glitch";
import { useContext, useEffect, useState } from "react";
import Switch from '@mui/material/Switch';
import Tour from "reactour";
import { Link, Navigate } from "react-router-dom";
import useMightyMouse from "react-hook-mighty-mouse";
import { AuthContext } from "../App";

export default function Home() {
  const [strabtype, setStrabtype] = useState("");
  const [eye, setEye] = useState("");
  const [tiredness, setTiredness] = useState(0);
  const { tourdone, setTourdone } = useContext(AuthContext);
  // when coming from another route, if tourdone is true, do not show the tour
  const [isTourOpen, setIsTourOpen] = useState(!tourdone);
  const [mode, setMode] = useState('persistent'); // 'persistent' or 'intermittent'
  

  const { left, right, top, bottom } = useSpring({
    from: { left: 0, right: 0, top: 0, bottom: 0  },
    to: {
      // left: eye === "left" && (strabtype === "Exotropic" ? -30 : 30),
      left: (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 :
        (eye === 'left' && (strabtype === "Exotropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Esotropic' ? (((tiredness / 2) * 20) + 10) : 0)),
      right: (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 :
        (eye === 'right' && (strabtype === "Exotropic" ? (((tiredness / 2) * 20) + 10) : strabtype === "Esotropic" ? (((tiredness / 2) * 20) + 10) * -1 : 0)),
      top: (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 :
        eye === "left" && (strabtype === "Hypertropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Hypotropic' ? (((tiredness / 2) * 20) + 10) : 0),
      bottom: (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 : 
        eye === "right" && (strabtype === "Hypertropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Hypotropic' ? (((tiredness / 2) * 20) + 10) : 0)
    },
    config: { duration: 1500 }
  });

  const { eyelid } = useSpring({
      from: { eyelid: 100 },
      to: { eyelid: strabtype === "Hypertropic" ? 75 : 100 },
      config: { duration: 2000 }
  });

  useEffect(() => {
      console.log("Strabismus type: ", strabtype);
  }, [strabtype]);
    
  useEffect(() => {
    console.log("Eye: ", eye);
    if (eye === "left") {
      right.set(0);
      bottom.set(0);
    } else if (eye === "right") {
      left.set(0);
      top.set(0);
    } else {
      left.set(0);
      right.set(0);
      top.set(0);
      bottom.set(0);
      setStrabtype("");
    }
  }, [eye, left, right, top, bottom, strabtype]);

  const { selectedElement: lefteye } = useMightyMouse(true, "left-eye", { x: 45, y: 45 });

  const { selectedElement: righteye } = useMightyMouse(true, "right-eye", { x: 45, y: 45 });
  
  const angleLeftEye = lefteye.position.angle;
  const angleRightEye = righteye.position.angle;
    
  const styleLeftEye = {
    transform: `rotate(${-angleLeftEye}deg)`,
    transition: `all ${tiredness}s ease`
  };
  const styleRightEye = {
    transform: `rotate(${-angleRightEye}deg)`,
    transition: `all ${tiredness}s ease`
  };

  useEffect(() => {
    // if tourdone, do not show the tour
    // console.log("Tour done: ", tourdone);
    if (tourdone) {
      setIsTourOpen(false);
    }
  }, []);

  // useEffect(() => {
  //   console.log("tiredness: ", tiredness);
  // }, [tiredness]);

  useEffect(() => {
    if (mode === 'intermittent') {
      const interval = setInterval(() => {
        // const randomTime = Math.random() * (15000 - 5000) + 5000;
        // here, move the pupil to the desired position

        //   left: (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 :
        //   (eye === 'left' && (strabtype === "Exotropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Esotropic' ? (((tiredness / 2) * 20) + 10) : 0)),
        // right: (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 :
        //   (eye === 'right' && (strabtype === "Exotropic" ? (((tiredness / 2) * 20) + 10) : strabtype === "Esotropic" ? (((tiredness / 2) * 20) + 10) * -1 : 0)),
        // top: (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 :
        //   eye === "left" && (strabtype === "Hypertropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Hypotropic' ? (((tiredness / 2) * 20) + 10) : 0),
        // bottom: (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 : 
        //   eye === "right" && (strabtype === "Hypertropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Hypotropic' ? (((tiredness / 2) * 20) + 10) : 0)
  
        console.log("left is going to: ", (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 :
          (eye === 'left' && (strabtype === "Exotropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Esotropic' ? (((tiredness / 2) * 20) + 10) : 0)));
        console.log("right is going to: ", (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 :
          (eye === 'right' && (strabtype === "Exotropic" ? (((tiredness / 2) * 20) + 10) : strabtype === "Esotropic" ? (((tiredness / 2) * 20) + 10) * -1 : 0)));
        console.log("top is going to: ", (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 :
          eye === "left" && (strabtype === "Hypertropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Hypotropic' ? (((tiredness / 2) * 20) + 10) : 0));
        console.log("bottom is going to: ", (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 :
          eye === "right" && (strabtype === "Hypertropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Hypotropic' ? (((tiredness / 2) * 20) + 10) : 0));

        left.start({ to: { left: (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 :
          (eye === 'left' && (strabtype === "Exotropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Esotropic' ? (((tiredness / 2) * 20) + 10) : 0)) },
          config: { duration: 2000 }
        });
        right.start({ to: { left: (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 :
          (eye === 'right' && (strabtype === "Exotropic" ? (((tiredness / 2) * 20) + 10) : strabtype === "Esotropic" ? (((tiredness / 2) * 20) + 10) * -1 : 0))},
          config: { duration: 2000 }
        });
        top.start({ to: { top: (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 :
          eye === "left" && (strabtype === "Hypertropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Hypotropic' ? (((tiredness / 2) * 20) + 10) : 0) },
          config: { duration: 2000 }
        });
        bottom.start({ to: { top: (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 :
          eye === "right" && (strabtype === "Hypertropic" ? (((tiredness / 2) * 20) + 10) * -1 : strabtype === 'Hypotropic' ? (((tiredness / 2) * 20) + 10) : 0)},
          config: { duration: 2000 }
        });
        console.log("moving")

        setTimeout(() => {
          console.log("resetting to 0");
          // during the random time, the eyes will drift according to the strabtype
          left.start({ to: { left: 0 }, config: { duration: 2000 } });
          right.start({ to: { right: 0 }, config: { duration: 2000 } });
          top.start({ to: { top: 0 }, config: { duration: 2000 } });
          bottom.start({ to: { bottom: 0 }, config: { duration: 2000 } });
        // }, randomTime);
        }, 5000);
      // }, 5000);
      }, 10000);

      return () => clearInterval(interval);
    }
  }, [bottom, eye, left, mode, right, strabtype, tiredness, top]);

    return (
        <div className="eyes-follow-tired min-h-screen">
          <Glitch className="z-[2]" style={{ marginTop: '-82vh', position: 'absolute', width: '60vw', textAlign: 'center' }}
            data-glitch="Sleep on Strabismus">Sleep on Strabismus</Glitch>
          <div className="container">
            <animated.div className="eyelid !z-[1]" style={{ height: eyelid.to(x => `${x}px`) }} />
            <div className="eyes">
              <div id="left-eye" className={`eye flex flex-row justify-center items-center ${eye === "" ? "rotatingeyes" : ""}`}
                style={eye === "" ? styleLeftEye : {}}
              >
                {/* <div className="pupil" /> */}
                {/* <animated.div className="rounded-[50%] bg-[#382e25] h-5 w-5 relative" style={{left: `${pupilPosition.left}px`}} /> */}
                <animated.div className={`pupil rounded-[50%] bg-[#382e25] h-5 w-5 ${eye === "" ? 'absolute' : 'relative'}`} style={eye === "" ? { } :
                  { left: left.to(x => `${x}px`), top: top.to(x => `${x}px`) }}
                />
              </div>
              <div id="right-eye" className={`eye flex flex-row justify-center items-center ${eye === "" ? "rotatingeyes" : ""}`}
                style={eye === "" ? styleRightEye : {}}
              >
                {/* <animated.div className="rounded-[50%] bg-[#382e25] h-5 w-5 relative" style={{left: `${pupilPosition.right}px`}} /> */}
                <animated.div className={`pupil rounded-[50%] bg-[#382e25] h-5 w-5 ${eye === "" ? 'absolute' : 'relative'}`} style={eye === "" ? { } :
                  { left: right.to(x => `${x}px`), top: bottom.to(x => `${x}px`) }}
                />
              </div>
            </div>
          </div>
          <div id="sleepiness" className="tiredness !mt-[10vh]">
            <div className="header">Sleepiness: {(tiredness * 50).toFixed(0)}%</div>
            <input
              type="range"
              min="0.0"
              max="2.0"
              step="0.001"
              value={tiredness}
              onChange={ev => setTiredness(parseFloat(ev.target.value))}
            />
          </div>
          <div id="switches" className="mt-[2vh]">
            <p className="text-xl underline">Type</p>
            <div id="straboptions" className="flex flex-row gap-4 items-center text-lg">
                {/* <p>Exotropic</p>
                <Switch defaultChecked onChange={() => setStrabtype(strabtype === "exotropic" ? "esotropic" : "exotropic")} />
                <p>Esotropic</p> */}
                {/* add 4 different clickable buttons that switches the kind of strabismus */}
                <button style={{ backgroundColor: strabtype === 'Exotropic' ? 'green' : 'slategray' }}
                    onClick={() => setStrabtype("Exotropic")} className="text-lg underline">Exotropic
                </button>
                <button style={{ backgroundColor: strabtype === 'Esotropic' ? 'green' : 'slategray' }}
                    onClick={() => setStrabtype("Esotropic")} className="text-lg underline">Esotropic</button>
                <button style={{ backgroundColor: strabtype === 'Hypertropic' ? 'green' : 'slategray' }}
                    onClick={() => setStrabtype("Hypertropic")} className="text-lg underline">Hypertropic</button>
                <button style={{ backgroundColor: strabtype === 'Hypotropic' ? 'green' : 'slategray' }}
                    onClick={() => setStrabtype("Hypotropic")} className="text-lg underline">Hypotropic
                </button>
            </div>
            <p className="text-xl underline">Affected Eye</p>
            <div id="eyeoptions" className="flex flex-row gap-4 items-center text-lg">
              {/* <p>Left Eye</p>
              <Switch defaultChecked onChange={() => setEye(eye === "left" ? "right" : "left")} />
              <p>Right Eye</p> */}
                  {/* <p>Exotropic</p>
                  <Switch defaultChecked onChange={() => setStrabtype(strabtype === "exotropic" ? "esotropic" : "exotropic")} />
                  <p>Esotropic</p> */}
                  {/* add 4 different clickable buttons that switches the kind of strabismus */}
                <button style={{ backgroundColor: eye === 'left' ? 'green' : 'slategray' }}
                  onClick={() => setEye("left")} className="text-lg underline">Left Eye
                </button>
                <button style={{ backgroundColor: eye === '' ? 'green' : 'slategray' }}
                  onClick={() => setEye("")} className="text-lg underline"
                >
                  None
                </button>
                <button style={{ backgroundColor: eye === 'right' ? 'green' : 'slategray' }}
                    onClick={() => setEye("right")} className="text-lg underline">Right Eye
                </button>
            </div>
            <p className="text-xl underline">Frequency</p>
            <div id="modeoptions" className="flex flex-row gap-4 items-center text-lg">
              <button style={{ backgroundColor: eye === "" ? 'slategray' : (mode === 'persistent' ? 'green' : 'slategray') }}
                  onClick={() => {if (eye !== "") { setMode("persistent") }}} className="text-lg underline">Persistent</button>
              <button style={{ backgroundColor: eye === "" ? 'slategray' : (mode === 'intermittent' ? 'green' : 'slategray') }}
                  onClick={() => {if (eye !== "") { setMode("intermittent") }}} className="text-lg underline">Intermittent</button>
            </div>
          </div>
          <button className="text-lg underline mt-[5vh]" onClick={() => setIsTourOpen(true)}>Click here to take the tour again</button>
          <Link to="/learnmore" id="learnmorebutton"
            className="absolute top-[9vh] right-[1vw] text-white bg-black p-2 rounded-lg z-[3]"
          >
            Learn more about Strabismus
          </Link>
          <Link to="/improvements" className="absolute top-[9vh] right-[1vw] text-white bg-black p-2 rounded-lg z-[3]">How can Sleep help?</Link>
          <Tour
            steps={[
              {
                selector: "",
                content:
                  <p>
                    <span className=" text-lg">Welcome to Nathanuel Dixon's Strabismus Simulator!</span><br /><br /> I suffer from left-eyed intermittent exotropia (I'll explain what that is in a bit),
                    so I made this simulator to help others understand what it's like to have strabismus and importantly, how&nbsp;
                    <span className="underline font-bold">sleep</span> affects the condition.
                  </p>,
                position: "center"
              },
              {
                selector: "",
                content: 
                  <div>
                    <h1 className="text-lg">What is Strabismus?</h1>
                    <p className="mt-[2vh]">Strabismus is a condition in which one eye is turned in a direction that’s different from the other eye.</p>
                  </div>
              },
              {
                content: 
                  <div>
                    <h1 className="text-lg">What exactly does that mean?</h1>
                    <div className="flex flex-row items-center justify-center gap-[2vh]">
                      <p className="mt-[2vh]">There are several forms of strabismus, including <span className=" font-bold underline text-[darkblue]">esotropia</span> (eye points <span className=" font-semibold underline">inward</span>),&nbsp; 
                        <span className=" font-bold underline text-[darkblue]">exotropia</span> (eye points <span className=" font-semibold underline">outward</span>),&nbsp; 
                        <span className=" font-bold underline text-[darkblue]">hypertropia</span> (eye points <span className=" font-semibold underline">upward</span>), and <span className=" font-bold underline text-[darkblue]">hypotropia</span>&nbsp;(eye points <span className=" font-semibold underline">downward</span>).
                      </p>
                      <img src="https://my.clevelandclinic.org/-/scassets/images/org/health/articles/strabismus-eye-misalignment"
                        alt="Strabismus types"
                        className="w-3/5"  
                      />
                    </div>
                  </div>,
                  position: "center"
              },
              {
                content:
                  <div>
                    <h1 className="text-lg font-bold text-[darkblue]">Where does sleep fit into the equation?</h1>
                    <ol className="mt-[2vh] list-decimal gap-[2vh] flex flex-col">
                      <li>Misalignment of the weaker eye may occur all the time <span className="underline text-[#830B0B] font-extrabold">(persistent)</span> or can even come and go&nbsp;
                        <span className="underline text-[#830B0B] font-extrabold">(intermittent)</span>.
                        The latter is frequently the case when a person is&nbsp;
                        <span className=" font-semibold underline">tired</span> or <span className=" font-semibold underline">sleep-deprived</span>.
                      </li>
                      <li>
                        Sleep deprivation may lead to <span className=" font-semibold underline">delayed focusing</span> and <span className=" font-semibold underline">weakened eye muscles</span>, which can worsen strabismus.
                      </li>
                    </ol>
                    <div>
                      <h1 className="underline text-lg mt-[2vh]">Sources</h1>
                      <p className="flex flex-col gap-[2vh]">
                        <a href="https://www.healthgrades.com/right-care/eye-health/strabismus" target="_blank" rel="noreferrer"><span>Health Grades</span></a>
                        <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2542966/" target="_blank" rel="noreferrer"><span>
                          Jackson, Melinda L et al. “The effect of acute sleep deprivation on visual evoked potentials in professional drivers.” Sleep vol. 31,9 (2008): 1261-9.
                          </span>
                        </a>
                      </p>
                    </div>
                  </div>
              },
              {
                selector: ".eyes",
                content: "These are the eyes of someone who has strabismus.",
                position: "top"
              },
              {
                selector: "#sleepiness",
                content: "Use this slider to adjust the sleepiness of the eyes. You'll notice that the more tired someone is, the more the eyes drift apart.",
                position: "top"
              },
              {
                selector: "#switches",
                content: 
                    <div className="flex flex-col">
                        <p>
                          These are the strabismus types, eyes, and frequency. <br /> <br /> 
                          Now play around with them and see how they affect the eyes!
                        </p>
                        <button className="text-white bg-green-600 rounded-md mt-[5vh] p-[1vh]" onClick={() => setIsTourOpen(false)}>Play now!</button>
                    </div>,
                position: "top"
              }
            ]}
            maskClassName="mask"
            className="helper"
            rounded={5}
            accentColor="#5cb7b7"
            onRequestClose={() => setIsTourOpen(false)}
            isOpen={isTourOpen}
            getCurrentStep={current => {
              // console.log("Current step: ", current);
              if (current === 5) {
                console.log("setting tour to done");
                setTourdone(true);
              }
            }}
          />
        </div>
    )
}