import About from "@/components/About";
import Banner from "@/components/Banner";
import Delivery from "@/components/Delivery";
import Faq from "@/components/Faq";
import Featured from "@/components/Featured";
import Footer from "@/components/Footer";
import Location from "@/components/Location";
import Navbar from "@/components/Navbar";
import Testimonials from "@/components/Testimonials";
import Warning from "@/components/Warning";

export default function Home() {
  return (
    <div className=" min-h-screen bg-[#f1e5e5]">
      <Navbar/>
      <Banner/>
      <About/>
      <Featured/>
      <Delivery/>
      <Testimonials/>
      <Warning/>
      <Location/>
      <Faq/>
      <Footer/>
    </div>
  );
}
