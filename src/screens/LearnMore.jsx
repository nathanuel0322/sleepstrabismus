import { Link } from "react-router-dom";
import Glitch from "../Glitch";
import '../assets/css/learn.css';

export default function LearnMore() {
    return (
        <div id="learnmorepage" className=" mx-[2vw]">
            <Glitch style={{ width: '100vw', textAlign: 'center' }}
            data-glitch="Learn More"
            >
                Learn More
            </Glitch>
            <p>
                Why does it happen?

                There's a lack of coordination between the extraocular muscles that control eye movement.
                This prevents bringing the gaze of each eye to the same point in space, which prevents proper binocular vision.
            </p>
            <p>
                Causes:
                Someone is more likely to develop Strabismus if they have:
                A family history of Strabismus: Around 30% of children with Strabismus have a family history of the condition.
                Farsightedness / Near-sightedness: Having a struggle with focusing increases the risk.
                Some medical conditions: Conditions like premature birth, Down syndrome, cerebral palsy, and hydrocephalus can increase the risk of Strabismus.
            </p>
            <div>
                <p>
                    <h1>How does sleep worsen Strabismus?</h1>
                    <h2>1. Nearsightedness</h2>
                    <p> Sleep deprivation can be particularly harmful to young people’s who have strabismus. One study showed that
                        12 19-year-olds who got fewer than 5 hours of sleep per night were 41% more likely to have nearsightedness
                        than those who got more than 9 hours of sleep per night. 
                    </p>
                    <h2>2. Dry Eyes</h2>
                    <p> Lack of sleep can cause your eyes to become dry and irritated. This leads to distorted vision, which can make it difficult to focus and worsen
                        the misalignment in strabismus.
                    </p>

                    <a href="https://onlinelibrary.wiley.com/doi/10.1111/aos.12776" class="ac-anchor sup-target" target="_blank" data-citationid="203d4414-b944-29ec-8029-1209ccb021db-28" aria-label="1: Dark circles under your eyes" h="ID=SERP,5026.1"><sup class="citation-sup">1</sup></a>
                </p>
            </div>
            <Link to="/" className="absolute top-[1.5vh] right-[1vw] text-white bg-black p-2 rounded-lg">Back to Home</Link>
            <Link to="/improvements" className="absolute top-[9vh] right-[1vw] text-white bg-black p-2 rounded-lg">How can Sleep help?</Link>
        </div>
    );
}