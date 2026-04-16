import Header from "@/components/Header/Header";
import AboutPage from "./about/page";
import LandingPage from "@/components/LandingPage/LandingPage";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <div>
      <div className="h-[76vh] flex justify-center items-center ">
        <LandingPage />
      </div>
        <Footer />
    </div>
  );
}
