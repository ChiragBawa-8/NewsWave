import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { NewsExperience } from "@/components/NewsExperience";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <NewsExperience />
      <Footer />
    </main>
  );
}
