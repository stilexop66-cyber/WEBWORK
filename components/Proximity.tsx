"use client";

export default function Proximity() {
  return (
    <div className="relative inline-block">

      {/* normal text */}
      <h1 className="relative z-10 text-black text-[120px] font-black">
        PROXIMITY
      </h1>


      {/* animated text below */}
      <h1 className="absolute left-0 top-8 text-black text-[120px] font-black animate-proximity">
        PROXIMITY
      </h1>

    </div>
  );
}