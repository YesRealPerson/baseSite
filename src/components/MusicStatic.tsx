import type { StyleProps } from "./Interfaces"

interface MusicEntry {
  name: string
  artist: string
  image: string
  link: string
}

const favoriteAlbums: MusicEntry[] = [
  { name: "Discovery", artist: "Daft Punk", image: "/music/album1.jpg", link: "https://www.last.fm/music/Daft+Punk/Discovery" },
  { name: "Once in a Long, Long While", artist: "Low Roar", image: "/music/album2.jpg", link: "https://www.last.fm/music/Low+Roar/Once+in+a+Long,+Long+While..." },
  { name: "Dark Side of the Moon", artist: "Pink Floyd", image: "/music/album3.jpg", link: "https://www.last.fm/music/Pink+Floyd/Dark+Side+of+the+Moon" },
  { name: "Demon Days", artist: "Gorillaz", image: "/music/album4.jpg", link: "https://www.last.fm/music/Gorillaz/Demon+Days" },
  { name: "Slow Burn", artist: "Magnolian", image: "/music/album5.jpg", link: "https://www.last.fm/music/Magnolian/Slow+Burn" },
]

const favoriteTracks: MusicEntry[] = [
  { name: "Veridis Quo", artist: "Daft Punk", image: "/music/track1.jpg", link: "https://www.last.fm/music/Daft+Punk/Discovery" },
  { name: "Bones", artist: "Low Roar", image: "/music/track2.jpg", link: "https://www.last.fm/music/Low+Roar/Once+in+a+Long,+Long+While..." },
  { name: "POWER", artist: "Kanye West", image: "/music/track3.jpg", link: "https://www.last.fm/music/Kanye+West/My+Beautiful+Dark+Twisted+Fantasy" },
  { name: "Time", artist: "Pink Floyd", image: "/music/track4.jpg", link: "https://www.last.fm/music/Pink+Floyd/Dark+Side+of+the+Moon" },
  { name: "Indigo", artist: "Magnolian", image: "/music/track5.jpg", link: "https://www.last.fm/music/Magnolian/Slow+Burn" },
]

function renderSimpleList(items: MusicEntry[], showRank: boolean) {
  return items.map((item, idx) => (
    <div
      className="flex flex-col sm:flex-row items-center sm:items-start mb-5 gap-3 sm:gap-0"
      key={`${item.name}-${item.artist}`}
    >
      {showRank ? (
        <div className="w-auto sm:w-1 text-center sm:text-left">
          {idx + 1}
        </div>
      ) : null}

      <img
        className={
          showRank
            ? "w-24 sm:w-30 mx-0 sm:mx-5"
            : "w-24 sm:w-30 mr-0 sm:mr-5 ml-0 sm:ml-6"
        }
        src={item.image}
        alt={`${item.name} - ${item.artist}`}
        onError={({ currentTarget }) => {
          currentTarget.onerror = null
          currentTarget.src = "/resources/missing.jpg"
        }}
      />

      <div className="text-center sm:text-left">
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="!p-0 animateLink"
          >
            {item.name}
          </a>
        ) : (
          item.name
        )}
        <br />
        {item.artist}
      </div>
    </div>
  ))
}

function renderModernGrid(items: MusicEntry[]) {
  return (
    <div
      className="
        grid
        grid-cols-2
        sm:grid-cols-3
        lg:grid-cols-5
        gap-x-3
        gap-y-8
        sm:gap-5
        px-3
        sm:px-5
        lg:px-10
      "
    >
      {items.map((item) => {
        const cardClass = "block aspect-square overflow-hidden mb-3 sm:mb-5 relative"
        const cardContent = (
          <img
            className="
              w-full
              h-full
              object-cover
              block
            "
            title={item.name}
            alt={`${item.name} - ${item.artist}`}
            src={item.image}
            onError={({ currentTarget }) => {
              currentTarget.onerror = null
              currentTarget.src = "/resources/missing.jpg"
            }}
          />
        )

        return (
          <div
            className="
              w-full
              min-w-0
              music
              last:col-span-2
              last:justify-self-center
              last:w-1/2
              sm:last:col-span-1
              sm:last:justify-self-auto
              sm:last:w-full
            "
            key={`${item.name}-${item.artist}`}
          >
            {item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className={cardClass}
              >
                {cardContent}
              </a>
            ) : (
              <div className={cardClass}>
                {cardContent}
              </div>
            )}

            <div
              className="
                text-sm
                sm:text-lg
                break-words
              "
              style={{
                fontFamily: "Lexend Giga",
              }}
            >
              {item.name} — {item.artist}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function MusicStatic({ style }: StyleProps) {
  switch (style) {
    case 0:
      return (
        <div className="w-full max-w-full overflow-x-hidden">
          <div className="my-5">
            Favorite albums:
            <br />
            {renderSimpleList(favoriteAlbums, true)}
          </div>

          <div className="my-5">
            Favorite tracks:
            <br />
            {renderSimpleList(favoriteTracks, false)}
          </div>
        </div>
      )

    case 1:
      return (
        <div
          className="
            text-white
            w-full
            max-w-full
            overflow-x-hidden
          "
        >
          <div className="font-mono">
            always listening...

            <h1
              className="
                text-3xl
                sm:text-5xl
                lg:text-7xl
                w-full
                px-3
                sm:pl-5
                mb-10
                sm:mb-15
                mt-2
                leading-tight
              "
              style={{
                fontFamily: "Lexend Giga",
              }}
            >
              A UNIVERSAL EXPERIENCE
              <br />
              SOMETHING TO FILL THE AIR
            </h1>
          </div>

          <h3
            className="
              text-2xl
              sm:text-3xl
              lg:text-4xl
              w-full
              px-3
              mb-8
              sm:mb-15
              mt-2
            "
            style={{
              fontFamily: "Lexend Giga",
            }}
          >
            FAVORITE ALBUMS
          </h3>

          {renderModernGrid(favoriteAlbums)}

          <h3
            className="
              text-2xl
              sm:text-3xl
              lg:text-4xl
              w-full
              px-3
              mb-8
              sm:mb-15
              mt-10
              sm:mt-15
            "
            style={{
              fontFamily: "Lexend Giga",
            }}
          >
            FAVORITE TRACKS
          </h3>

          {renderModernGrid(favoriteTracks)}
        </div>
      )

    default:
      return null
  }
}
