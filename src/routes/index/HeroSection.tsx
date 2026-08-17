import OSSButton from "@/components/primitives/OSSButton";

export default function HeroSection() {
  return (
    <section
      className={`font-ibm-plex-mono flex flex-col gap-10 justify-center lg:min-h-screen leading-normal`}
    >
      <div className="relative group">
        {/* Hero Glow Effect - More Pronounced */}
        <div
          className="absolute -inset-x-20 top-1/2 -translate-y-1/2 h-full bg-[#d78941] opacity-20 blur-[100px] rounded-full -z-10 pointer-events-none"/>
        <h1
          className="sm:text-6xl sm:mt-20 md:text-7xl text-5xl md:max-w-4xl max-w-xl lg:-mt-7.5 lg:text-[6rem] lg:max-w-280">
          The Open Source & Security{" "}
          <span
            className="font-medium bg-linear-to-b from-[#d78941] via-[#b56d2b] to-[#78350f] bg-clip-text text-transparent">
						Standard for Africa
					</span>
        </h1>
      </div>
      <p
        className="text-base md:text-lg lg:text-xl sm:max-w-xl md:max-w-xl text-muted-foreground lg:max-w-2xl leading-normal font-inter">
        OSSAfrica is where Africa's developers and security professionals come
        to build real projects, sharpen their skills, and raise the bar for open
        source across the continent.
      </p>
      <OSSButton
        to="/projects"
        icon={false}
        className="bg-primary text-primary-foreground px-4 py-3 md:py-4 text-sm md:text-base hover:bg-dirt-color w-fit"
      >
        Start Contributing
      </OSSButton>
    </section>
  );
}
