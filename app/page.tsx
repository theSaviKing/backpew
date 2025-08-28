import Image from "next/image";
import logo from "./logo.png";

export default function Home() {
    return (
        <div className="w-screen h-screen bg-accent flex justify-center items-center text-center flex-col">
            <Image src={logo} alt="Back Pew logo" className="h-3/5 w-auto" />
            <p className="text-black font-sans font-bold text-xl">
                more on the way...
            </p>
        </div>
    );
}
