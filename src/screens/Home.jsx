import { animated, useSpring } from "react-spring";
import Glitch from "../Glitch";
import { useEffect, useState } from "react";
import Switch from '@mui/material/Switch';
import Tour from "reactour";
import { Link, Navigate } from "react-router-dom";

export default function Home() {
    const [strabtype, setStrabtype] = useState("Exotropic");
    const [eye, setEye] = useState("right");
    const [isTourOpen, setIsTourOpen] = useState(true);

    const { left, right, top, bottom } = useSpring({
        from: { left: 0, right: 0, top: 0, bottom: 0  },
        to: {
            // left: eye === "left" && (strabtype === "Exotropic" ? -30 : 30),
            left: (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 : (eye === 'left' && (strabtype === "Exotropic" ? -30 : 30)),
            right: (strabtype === "Hypertropic" || strabtype === "Hypotropic") ? 0 : (eye === 'right' && (strabtype === "Exotropic" ? 30 : -30)),
            top: (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 : strabtype === "Hypertropic" ? -30 : 30,
            bottom: (strabtype === "Exotropic" || strabtype === "Esotropic") ? 0 : strabtype === "Hypertropic" ? -30 : 30
            // right: eye === "right" && (strabtype === "Exotropic" ? 30 : -30),
            // top: strabtype === "Hypertropic" ? -30 : 0,
            // bottom: eye === "bottom" && (strabtype === "Hypertropic" ? 30 : -30)
        },
        config: { duration: 2000 }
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
            console.log("setting top of left eye to 0")
            top.set(0);
        }
    }, [eye, left, right, top, bottom, strabtype]);

    return (
        <div className="eyes-follow-tired min-h-screen">
          <Glitch style={{ marginTop: '-75vh', position: 'absolute', width: '100vw', textAlign: 'center' }}
            data-glitch="Sleep on Strabismus">Sleep on Strabismus</Glitch>
          <div className="container">
            <animated.div className="eyelid" style={{ height: eyelid.to(x => `${x}px`) }} />
            <div className="eyes">
              <div id="left-eye" className="eye flex flex-row justify-center items-center"
              // style={styleLeftEye}
              >
                {/* <div className="pupil" /> */}
                {/* <animated.div className="rounded-[50%] bg-[#382e25] h-5 w-5 relative" style={{left: `${pupilPosition.left}px`}} /> */}
                <animated.div className="rounded-[50%] bg-[#382e25] h-5 w-5 relative" style={{ left: left.to(x => `${x}px`), top: top.to(x => `${x}px`) }} />
              </div>
              <div id="right-eye" className="eye flex flex-row justify-center items-center" 
              // style={styleRightEye}
              >
                {/* <animated.div className="rounded-[50%] bg-[#382e25] h-5 w-5 relative" style={{left: `${pupilPosition.right}px`}} /> */}
                <animated.div className="rounded-[50%] bg-[#382e25] h-5 w-5 relative" style={{ left: right.to(x => `${x}px`), top: bottom.to(x => `${x}px`) }} />
              </div>
            </div>
          </div>
          {/* <div className="tiredness">
            <div className="header">Tiredness: {(tiredness * 50).toFixed(0)}%</div>
            <input
              type="range"
              min="0.0"
              max="2.0"
              step="0.001"
              value={tiredness}
              onChange={ev => setTiredness(parseFloat(ev.target.value))}
            />
          </div> */}
          <div id="switches" className="mt-[10vh]">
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
            <div className="flex flex-row gap-4 items-center text-lg">
                <p>Left Eye</p>
                <Switch defaultChecked onChange={() => setEye(eye === "left" ? "right" : "left")} />
                <p>Right Eye</p>
            </div>
          </div>
          <button className="text-lg underline mt-[5vh]" onClick={() => setIsTourOpen(true)}>Click here to take the tour again</button>
          <Link to="/learnmore" id="learnmorebutton" className="text-lg underline">Learn more about Strabismus</Link>
          <Link to="/learnmore" id="learnmorebutton" className="text-lg underline">Learn more about Strabismus</Link>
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
                    <p className="mt-[2vh]">There are several forms of strabismus, including <span className=" font-bold underline text-[darkblue]">esotropia</span> (eye points <span className=" font-semibold underline">inward</span>),&nbsp; 
                      <span className=" font-bold underline text-[darkblue]">exotropia</span> (eye points <span className=" font-semibold underline">outward</span>),&nbsp; 
                      <span className=" font-bold underline text-[darkblue]">hypertropia</span> (eye points <span className=" font-semibold underline">upward</span>), and <span className=" font-bold underline text-[darkblue]">hypotropia</span>&nbsp;(eye points <span className=" font-semibold underline">downward</span>).
                    </p>
                    <img src="https://my.clevelandclinic.org/-/scassets/images/org/health/articles/strabismus-eye-misalignment" alt="Strabismus types" />
                  </div>,
                  position: "center"
              },
              {
                content:
                  <div>
                    <h1 className="text-lg font-bold text-[darkblue]">Where does sleep fit into the equation?</h1>
                    <ol className="mt-[2vh] list-decimal gap-[2vh] flex flex-col">
                      <li>Misalignment of the weaker eye may occur all the time or can even come and go. The latter is frequently the case when a person is&nbsp;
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
                selector: "#switches",
                content: 
                    <div className="flex flex-col">
                        <p>
                            These are the strabismus type and eye selection switches. <br /> <br /> 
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
          />
        </div>
    )
}