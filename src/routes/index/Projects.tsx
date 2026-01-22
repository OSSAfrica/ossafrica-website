import Container from "@/components/primitives/Container";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

export default function Projects() {
  return <>
    <Container>
        <h2 className="font-ibm-plex-mono text-5xl md:text-6xl font-medium leading-tight text-dirt-color mt-20 bg-background">Open Source Projects</h2>
        <div className="flex items-center justify-between mt-5">
        <p className="text-text-primary font-inter text-lg">Some ongoing open source project our community is actively working on.</p>
        <Link
												to={"/"}
												className="text-white bg-primary font-bold font-ibm-plex-mono border-primary border px-4 py-2 flex items-center gap-2 "
											>
												See More
												<ArrowUpRight size={20} />
											</Link>
        </div>
 <div className="flex justify-end mt-4 gap-2">
  <Button 
    variant="ghost" 
    size="icon" 
    aria-label="Previous project" 
    className="bg-primary text-white rounded-none" 
  >
    <ArrowLeft />
  </Button>
  <Button 
    variant="ghost" 
    size="icon" 
    aria-label="Next project" 
    className="bg-primary text-white rounded-none" 
  >
    <ArrowRight />
  </Button>
</div>
    </Container> 
    <div className="flex flex-wrap gap-6">
     <Carousel>
     <CarouselContent>
      <CarouselItem>
        
      </CarouselItem>      
     </CarouselContent>
     </Carousel> 
    </div>
  </>
}
