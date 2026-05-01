import Image from "next/image";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A0A0A]">
      <div className="animate-pulse">
        <Image src="/images/TakshaLogo.png" alt="Taksha logo" width={420} height={126} priority />
      </div>
    </div>
  );
}
