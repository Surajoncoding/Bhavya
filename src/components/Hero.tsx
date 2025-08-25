import { Download, Play } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const scrollToDownload = () => {
    const downloadSection = document.getElementById('download');
    downloadSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 gradient-bg"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-hero mb-6 text-white">
            Ab Hospital Mein Line Nahi,<br />
            Sirf Online Token
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Bhavya app se hospital ki lambi lineon ko alvida kahein. Ghar baithe token book karein, 
            live status dekhein, aur apna samay bachayein.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToDownload}
              className="btn-hero flex items-center gap-3"
            >
              <Download className="w-6 h-6" />
              Download APK for Android
            </button>
            
            <button className="flex items-center gap-2 text-white border-2 border-white/30 px-6 py-3 rounded-lg hover:bg-white/10 transition-all duration-300">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              Secure & Safe
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              Free Download
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              No Registration Required
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;