import { useState, useEffect } from "react";
import { useRouteError, isRouteErrorResponse, useLocation } from "react-router-dom";
import Header from "./components/Header";

const errorMessages = [
    "I'm so proud of this 404 page.",
    "If you keep refreshing this message will change.",
    "I like to drink black coffee, although I sometimes order lattes at cafes.",
    "I really like Frank Herbert's Dune series.",
    "If cigarettes didn't give people cancer I would probably be addicted.",
    "I'm allergic to bananas.",
    "I've spent way too long trying to come up with interesting 404 messages.",
    "I hate using any and all Google workspace products."
]

export default function ErrorPage({ style = 0 }: { style?: number }) {
    const error = useRouteError();
    const { pathname } = useLocation();
    const effectiveStyle = pathname === "/modern" || pathname.startsWith("/modern/") ? 0 : style;
    console.log(error)

    const is404 = isRouteErrorResponse(error) && error.status === 404
    const status = is404
        ? "Error 404"
        : isRouteErrorResponse(error)
            ? `Error ${error.status}`
            : "Error 500"
    const fallbackMessage = isRouteErrorResponse(error)
        ? error.statusText || "Internal server error"
        : "Internal server error"

    const [index, setIndex] = useState(() =>
        Math.floor(Math.random() * errorMessages.length)
    )

    useEffect(() => {
        if (!is404) return
        const refresh = (event: KeyboardEvent) => {
            if (event.key.toLowerCase() === 'r') {
                event.preventDefault()
                setIndex((prev) =>
                    (prev + 1 + Math.floor(Math.random() * (errorMessages.length - 1))) %
                    errorMessages.length
                )
            }
        }
        document.addEventListener('keydown', refresh)
        return () => {
            document.removeEventListener('keydown', refresh)
        }
    }, [is404])

    const message = is404 ? errorMessages[index] : fallbackMessage

    if (effectiveStyle === 1) {
        return (
            <>
                <Header style={1} error={true} />
                <main className="pointer-events-none fixed inset-0 z-20 flex justify-center items-center">
                    <div
                        style={{ fontFamily: "Lexend Giga" }}
                        className="w-[90%] max-w-3xl px-6 py-6 md:px-10 md:py-8 backdrop-brightness-25 backdrop-blur-xs backdrop-invert-100 flex flex-col items-center justify-center text-black md:ml-20 text-center"
                    >
                        <h1 className="text-2xl md:text-5xl">{status}</h1>
                        <p className="mt-4 text-base md:text-2xl">{message}</p>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Header style={0} error={true} />
            <main className="mt-20 m-5">
                <div className="pointer-events-none flex fixed top-0 left-0 z-0 w-screen h-screen justify-center items-center">
                    <div className="text-center px-6">
                        <h1 className="text-4xl">{status}</h1>
                        <br />
                        <p className="text-xl">{message}</p>
                    </div>
                </div>
            </main>
        </>
    );
}