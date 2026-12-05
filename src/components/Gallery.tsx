import Img from "./Image.tsx"
import type { ImgProps } from "./Interfaces.tsx"
import galleryData from "./gallery.json"

export default function Gallery() {
    const pictures: ImgProps[] = [...galleryData]

    function shuffle(array: ImgProps[]) {
        let currentIndex = array.length;

        // While there remain elements to shuffle...
        while (currentIndex != 0) {

            // Pick a remaining element...
            let randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;

            // And swap it with the current element.
            [array[currentIndex], array[randomIndex]] = [
                array[randomIndex], array[currentIndex]];
        }
    }

    shuffle(pictures)
    const picturesElement = pictures.map(x => (
        <div className="flex" key={x.src}>
            <Img src={x.src} alt={x.alt} details={x.details} />
        </div>
    ))

    return (
        <div id="gallery" className="flex flex-wrap justify-center gap-5 w-[90vw]">
            {picturesElement}
        </div>
    )
}
