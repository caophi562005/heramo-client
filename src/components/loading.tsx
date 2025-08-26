import Image from "next/image";

export default function Loading() {
  return (
    <div className="bg-black min-h-screen flex items-center justify-center">
      <Image
        src="/heramo-gif.gif"
        alt="gif"
        width="560"
        height="720"
        className="w-full max-w-[400px] sm:max-w-[560px] h-auto mx-auto"
      />
    </div>
  );
}
