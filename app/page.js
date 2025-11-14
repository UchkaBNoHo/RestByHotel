import Single_category from "@/components/common ui/category/Single_category";
import Footer from "@/components/main/footer/Footer";
import Hero from "@/components/main/hero_section/Hero";
import Main_content from "@/components/main/main_content/Main_content";
import Navbar from "@/components/main/navbar/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="max-w-[1450px] m-auto">
      <Navbar />
      <main className="w-full pt-4">
        <Hero />
        <Main_content />
      </main>
      <Footer />
    </div>
  );
}
