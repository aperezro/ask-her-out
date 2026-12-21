import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({
  display: "swap",
  subsets: ["latin"],
});

export default function TextFooter() {
  return (
    <h1 className={`text-[clamp(1.25rem,4vmin,2.25rem)] xl:text-5xl font-bold leading-tight ${playfairDisplay.className}`}>
      <span className="xl:absolute xl:bottom-20 xl:left-10 xl:text-left">
        <span className="text-gray-400">Match</span> <br className="hidden xl:block" /> the photo pairs
      </span>{" "}
      <span className="block xl:absolute xl:bottom-20 xl:right-10 xl:text-right">
        to reveal <br className="hidden xl:block" /> <span className="text-gray-400">the surprise</span>
      </span>
    </h1>
  );
}
