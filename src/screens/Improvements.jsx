import { Link } from "react-router-dom"
import Glitch from "../Glitch"
import '../assets/css/improvements.css'

export default function Improvements() {
    return (
        <div id="improvements" className="text-center">
            <Glitch className="!text-[150%] w-screen font-bold" data-glitch="How can Sleep help to improve the conditions suffered from Strabismus?">
                How can Sleep help to improve the conditions suffered from Strabismus?
            </Glitch>
            <p className="text-lg">
                <span className="font-bold underline text-[orangered] text-2xl">Prioritizing</span> an appropriate amount of quality sleep helps to reduce the risk of both eye strain and fatigue.<br /><br />
                Rest also allows sufficient tear production and <span className="font-bold italic text-[orangered] text-2xl">muscle recovery</span>, which potentially improves symptoms of eye dryness, 
                muscle strain, and overall eye discomfort.<br /><br />
                <span className="font-bold underline text-[orangered] text-2xl">Sleep hygiene practices</span>, such as maintaining a consistent sleep schedule, creating a dark and quiet sleeping environment, and avoiding excessive screen time before bedtime, can significantly benefit individuals with strabismus.<br /><br />
                <span className="font-bold italic text-[orangered]">Sleep deprivation</span> can exacerbate strabismus symptoms, which highlights the importance of prioritizing sleep for eye health.<br /><br />
            </p>
            <Link to="/" className="absolute top-[1.5vh] right-[1vw] text-white bg-black p-2 rounded-lg">Back to Home</Link>
            <Link to="/learnmore" className="absolute top-[9vh] right-[1vw] text-white bg-black p-2 rounded-lg">Learn More</Link>
        </div>
    )
}