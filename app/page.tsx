import Image from "next/image";
import logo from "./logo.png";

export default function Home() {
    return (
        <div className="w-screen h-screen bg-accent flex justify-center items-center text-center gap-4 flex-col">
            <Image src={logo} alt="Back Pew logo" className="h-3/5 w-auto" />
            <p className="text-black font-sans font-bold text-xl">
                more on the way...
            </p>
            <a
                href="https://www.mypopesaysope.com"
                className="underline text-black font-sans font-bold tracking-wide underline-offset-4 decoration-current/50 hover:decoration-current"
            >
                MY POPE SAYS OPE
            </a>
        </div>
    );
}
