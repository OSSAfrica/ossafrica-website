import logoBg from "@/assets/images/ossafrica-logo.png";
import Container from "@/components/primitives/Container";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: React.ReactNode;
  className?: string;
}

export default function PageHeader({ title, className }: PageHeaderProps) {
  return (
    <div
      className={cn(
        "py-16 md:py-18 relative overflow-hidden bg-stone-50/50",
        className,
      )}
    >
      {/* Gradient Fade */}
      <div
        className="absolute inset-0 bg-linear-to-t from-primary/20 to-transparent pointer-events-none"/>

      {/* Decorative Background */}
      <div
        className={cn(
          "absolute inset-y-0 right-0 w-full pointer-events-none opacity-30 mix-blend-multiply bg-no-repeat",
          "bg-size-[80%] sm:bg-size-[80%] md:bg-size-[80%] xl:bg-size-[60%]",
        )}
        style={{
          backgroundImage: `url(${logoBg})`,
          backgroundPosition: "right -15% top 30%",
        }}
      />

      <Container className="relative z-10">
        <h1 className="text-4xl md:text-6xl font-ibm-plex-mono font-medium">
          {title}
        </h1>
      </Container>
    </div>
  );
}
