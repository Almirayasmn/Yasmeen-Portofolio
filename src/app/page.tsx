import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import WorkAndExperience from "@/components/home/WorkAndExperience";
import ProfileHub from "@/components/home/ProfileHub";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white text-zinc-900 overflow-x-hidden">
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <WorkAndExperience />
        <ProfileHub />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
