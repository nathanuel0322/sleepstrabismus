import { Link } from "react-router-dom";
import Glitch from "../Glitch";
import '../assets/css/learn.css';

export default function LearnMore() {
    return (
        <div id="learnmorepage" className=" mx-[2vw] mb-[5vh]">
            <Glitch style={{ width: '100vw', textAlign: 'center' }}
            data-glitch="Learn More"
            >
                Learn More
            </Glitch>
            <div className="flex flex-col gap-[2vh] mx-[10vw] mt-[5vh]">
                <p>
                    <span className="text-xl underline font-bold">Why does the misalignment happen?</span>
                    <br /><br />
                    There's a lack of coordination between the extraocular muscles that control eye movement.
                    This prevents bringing the gaze of each eye to the same point in space, which prevents proper binocular vision.
                </p>
                <p>
                    <span>What are some causes?</span><br /><br />
                    Someone is more likely to develop Strabismus if they have:<br /><br />
                    <ul className="!list-disc">
                        <li>
                            <span className="italic">A family history of Strabismus</span>: Around 30% of children with Strabismus have a family history of the condition.<br /><br />
                        </li>
                        <li>
                            <span className="italic">Farsightedness / Near-sightedness</span>: Having a struggle with focusing increases the risk.<br /><br />
                        </li>
                        <li>
                            <span className="italic">Some medical conditions</span>: Conditions like premature birth, Down syndrome, cerebral palsy, and hydrocephalus can
                                increase the risk of Strabismus.
                        </li>
                    </ul>
                </p>
                <div>
                    <p className="flex flex-col gap-[1.5vh]">
                        <span>How does sleep worsen Strabismus?</span>
                        <h2 className="italic font-bold text-lg">1. Nearsightedness</h2>
                        <p className="ml-[5vw]"> Sleep deprivation can be particularly harmful to young people’s who have strabismus. One study showed that
                            12 19-year-olds who got fewer than 5 hours of sleep per night were 41% more likely to have nearsightedness
                            than those who got more than 9 hours of sleep per night. 
                        </p>
                        <h2 className="italic font-bold text-lg">2. Dry Eyes</h2>
                        <p className="ml-[5vw]">Lack of sleep can cause your eyes to become dry and irritated. This leads to distorted vision, which can make it difficult to focus and worsen
                            the misalignment in strabismus. <a href="https://onlinelibrary.wiley.com/doi/10.1111/aos.12776" className="ac-anchor sup-target" target="_blank" data-citationid="203d4414-b944-29ec-8029-1209ccb021db-28" aria-label="1: Dark circles under your eyes" h="ID=SERP,5026.1"><sup class="citation-sup">1</sup></a>
                        </p>
                        <h2 className="italic font-bold text-lg">3. Cognitive Impairment</h2>
                        <p className="ml-[5vw]">Sleep deprivation can lead to cognitive impairment, which affects attention and concentration,
                            which are both crucial for individuals with strabismus to manage their eye alignment.
                        </p> 
                    </p>
                </div>
            </div>
            <Link to="/" className="absolute top-[1.5vh] right-[1vw] text-white bg-black p-2 rounded-lg">Back to Home</Link>
            <Link to="/improvements" className="absolute top-[9vh] right-[1vw] text-white bg-black p-2 rounded-lg">How can Sleep help?</Link>
        </div>
    );
}