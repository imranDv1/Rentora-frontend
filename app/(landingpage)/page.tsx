import { CallToAction } from "@/components/sections/call-to-action";
import { Categories } from "@/components/sections/categories";
import { FeaturedHouses } from "@/components/sections/featured-houses";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyChooseUs } from "@/components/sections/why-choose-us";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedHouses />
      {/* <Categories /> */}
      <WhyChooseUs />
      {/* <HowItWorks /> */}
      <Testimonials />
      <CallToAction />
    </>
  );
}
