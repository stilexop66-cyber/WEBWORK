"use client";

export default function ClientLogos() {
    // Array of your client logos.
    // Replace the 'src' paths with the actual transparent PNGs in your public folder.
    const clients = [
        { name: "AC Design", src: "/clients/ac-design.svg" },
        { name: "TF Cakes", src: "/clients/tf-cakes.svg" },
        { name: "Daydream Capolinea", src: "/clients/daydream.svg" },
        { name: "MANPASAND", src: "/clients/manpasand.svg" },
        { name: "Rajwala Cateres", src: "/clients/rajwala.svg" },
        { name: "Rajyotok Entertainment", src: "/clients/rajyotok.svg" },
    ];

    return (
        <section className="w-full bg-[#ccff00] py-0 sm:py-0 overflow-hidden flex border-y border-black/10">
            {/*
                The Marquee Container
                We duplicate the list thrice so it loops seamlessly without a gap.
            */}
            <div className="flex w-max transition-all group">

                {/* First Set of Logos */}
                <div className="flex items-center gap-16 sm:gap-24 md:gap-32 px-8 sm:px-12 md:px-16 shrink-0 animate-marquee group-hover:[animation-play-state:paused]">
                    {clients.map((client, index) => (
                        <div key={`first-${index}`} className="flex items-center justify-center shrink-0">
                            {/*
                                Using a standard img tag here so you can easily drop in your black PNGs.
                                We use h-12 to h-16 to ensure they scale proportionally across devices.
                            */}
                            <img
                                src={client.src}
                                alt={`${client.name} Logo`}
                                className="h-10 sm:h-auto md:h-auto w-auto object-contain mix-blend-multiply opacity-90 hover:opacity-100 transition-opacity"
                                // Fallback text in case the image hasn't been added to the public folder yet
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                }}
                            />
                            {/* Fallback Text rendering if image is missing */}
                            <span className="hidden font-sans font-black text-xl md:text-3xl uppercase tracking-tighter text-black">
                                {client.name}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Second Set of Logos (Exactly the same, creates the seamless infinite loop) */}
                <div className="flex items-center gap-16 sm:gap-24 md:gap-32 px-8 sm:px-12 md:px-16 shrink-0 animate-marquee group-hover:[animation-play-state:paused]" aria-hidden="true">
                    {clients.map((client, index) => (
                        <div key={`second-${index}`} className="flex items-center justify-center shrink-0">
                            <img
                                src={client.src}
                                alt={`${client.name} Logo`}
                                className="h-10 sm:h-auto md:h-auto w-auto object-contain mix-blend-multiply opacity-90 hover:opacity-100 transition-opacity"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                }}
                            />
                            <span className="hidden font-sans font-black text-xl md:text-3xl uppercase tracking-tighter text-black">
                                {client.name}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Third Set of Logos (Extra buffer for large screens) */}
                <div className="flex items-center gap-16 sm:gap-24 md:gap-32 px-8 sm:px-12 md:px-16 shrink-0 animate-marquee group-hover:[animation-play-state:paused]" aria-hidden="true">
                    {clients.map((client, index) => (
                        <div key={`third-${index}`} className="flex items-center justify-center shrink-0">
                            <img
                                src={client.src}
                                alt={`${client.name} Logo`}
                                className="h-10 sm:h-auto md:h-auto w-auto object-contain mix-blend-multiply opacity-90 hover:opacity-100 transition-opacity"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                }}
                            />
                            <span className="hidden font-sans font-black text-xl md:text-3xl uppercase tracking-tighter text-black">
                                {client.name}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}