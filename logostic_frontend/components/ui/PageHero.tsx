interface PageHeroProps {
    title: string;
    subtitle: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
    return (
        <div className="relative w-full h-[35vh] min-h-[250px] flex items-center bg-slate-950 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />

            {/* Pattern Overlay - Subtle dots */}
            <div className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                }}
            />

            {/* Content Container */}
            <div className="relative w-full max-w-7xl mx-auto px-6 z-10">
                <div className="flex flex-col items-start">
                    {/* Title */}
                    <h1 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight leading-none mb-4">
                        {title}
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl text-slate-300 max-w-2xl font-light tracking-wide">
                        {subtitle}
                    </p>
                </div>
            </div>
        </div>
    );
}
