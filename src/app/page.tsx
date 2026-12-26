import { Hero } from "@/components/hero/Hero";
import { Categories } from "@/components/sections/Categories";
import { Bestsellers } from "@/components/sections/Bestsellers";
import { SignatureStory } from "@/components/sections/SignatureStory";
import { Ritual } from "@/components/sections/Ritual";
import { Concerns } from "@/components/sections/Concerns";
import { Campaign } from "@/components/sections/Campaign";
import { Reviews } from "@/components/sections/Reviews";
import { Newsletter } from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <Bestsellers />
      <SignatureStory />
      <Ritual />
      <Concerns />
      <Campaign />
      <Reviews />
      <Newsletter />
    </>
  );
}
