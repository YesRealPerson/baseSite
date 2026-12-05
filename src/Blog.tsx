import BlogEntry from "./components/BlogEntry";
// import Img from "./components/Image"
// import { InlineMath, BlockMath } from 'react-katex';
import type { /*ImgProps,*/ StyleProps } from "./components/Interfaces";

// function BR() {
//     return (<br className="block my-2" />)
// }
// interface MathBlockProps {
//     math: string,
//     className?: string
// }
// function MathBlock({ math, className}:MathBlockProps){
//     return(
//         <div className={"text-[4vw] md:text-xl "+className}>
//             <BlockMath math={math} />
//         </div>
//     )
// }
// function Image({ src, alt, className, details }: ImgProps) {
//     return (
//         <div className="w-full flex items-center justify-center">
//             <Img src={src} alt={alt} details={details} className={className}></Img>
//         </div>
//     )
// }

export default function Blog({ style }: StyleProps) {
    return (
        <div className="mt-30 px-10 md:px-20">
            <div className={(style ? "text-white font-[Lexend_Giga]" : "text-black font-serif")+" mb-20"}>
                <div className="text-3xl mb-2 md:text-6xl">
                    BLOG
                </div>
                <div className="text-xl ml-5 font-serif">
                    This is a page for random pieces of text basically.<br/>It's probably going to stay fairly empty because I can't write things without wanting to delete them later.
                </div>
            </div>
            {/* START BLOG ENTRIES */}
            <BlogEntry title="Dig or die" date="October 9th, 2026" subtitle="I dislike Digger it was really good " style={style}>
                <div>
                    At times I sit here and really do love what I do, I am excited for what technologies will come out in the future and what can be done with them.
                    At other times, I dread living in such interesting times.
                    <br/><br/> In other news, I watched Digger. I won't write anything you won't miss in something like a probably much more proper movie review but I will say it's an awesome movie to engage with.
                    I don't think I can describe it as anything other than realist. It's not attacking you, trying to be preachy and pretnetious, or provocative for the sake of shock value. Digger interestingly just sort of walks you through a series of truths and sits with you for a bit on each one.
                    Sure Tom Cruise has an amazing scene where he basically attacks our lives of excess but the entire movie up to and after that point sort of works to establish that ultimately Digger was at the helm. Governments made decisions, and everything went to shit.
                    While its true that I like my 2 day shipping from China and my $10 Chipotle slop bowls, I don't think it's unreasonable that most people would give up convenience to mitigate climate change.
                    As much as we're at fault in our excess, we as miniscule pieces on the board mean nothing, and people in power are rewarded to remain as appealing to as many people as possible so they're damn near garaunteed to do nothing.
                    Coming back from that tangent, I think the way the plot is constructed between the two "timelines" really lends itself to overanalysis and arguments, only for the movie to basically end saying "that's the thing you're both right and that passion can be put towards this bigger thing" but this bigger thing sort of just means nothing in the face of what is and what will be.
                    Was it all meaningless? No! But it sort of is as well. Even personally, this sort of meaningless talk makes me want to dislike Digger, but I don't think it's leaving my mind anytime soon. We all spount endless contradictions and a movie full of them has one truth, we're probably just gonna keep digging this hole.<br/><br/>
                    A cold comfort of a movie.<br/><br/>
                    Writing blog posts like these feel almost pretentious and Redditorish (who wants to hear my dumb opinions, why are you reading this?) but I'm feeling in the writing mood even though my eyelids are halfway closed. I hope to continue enjoying writing things like these.
                </div>
            </BlogEntry>
            <BlogEntry title="Movies" date="September 16th, 2026" subtitle="AMC's A-List" style={style}>
                <div>
                    Lots of good movies coming in October and late September. I'm very excited to see <i>Resident Evil</i>, <i>Digger</i>, <i>Primetime</i>, <i>The Social Reckoning</i>, <i>Fjord</i> and probably a few more I'm forgetting.
                    Also <i>Dune: Part 3</i> in December... I like movies, my monthly $30 to AMC is pretty worth it.
                </div>
            </BlogEntry>
            <BlogEntry title="A Blog" date="September 14th, 2026" subtitle="Nothing of much importance" style={style}>
                <div>
                    I figured I should finish updating this website at some point and now is probably better than never...
                    Really not too sure what I'll ultimately use this blog for but it's nice to have it here.
                </div>
            </BlogEntry>
        </div>)
}