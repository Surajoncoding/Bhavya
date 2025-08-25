import { Download as DownloadIcon, Shield, Star, Users } from "lucide-react";

const Download = () => {
  const handleDownload = () => {
    // Create a download link for the APK file
    const link = document.createElement('a');
    link.href = '/Bhavya-App.apk'; // Path to your APK file in public folder
    link.download = 'Bhavya-App.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="download" className="py-20 bg-gradient-to-r from-primary to-primary-dark">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Download Bhavya App
          </h2>
          
          <p className="text-xl mb-8 text-white/90">
            Hospital visits ko hassle-free banane ke liye abhi download karein
          </p>

          <button 
            onClick={handleDownload}
            className="bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl flex items-center gap-3 mx-auto mb-12"
          >
            <DownloadIcon className="w-6 h-6" />
            Download APK for Android<br />Login otp : 123456
          </button>

          {/* App Stats */}
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold">10,000+</div>
              <div className="text-white/80">Happy Users</div>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold">4.8/5</div>
              <div className="text-white/80">User Rating</div>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold">100%</div>
              <div className="text-white/80">Secure</div>
            </div>
          </div>

          {/* System Requirements */}
          <div className="mt-12 p-6 bg-white/10 rounded-xl">
            <h3 className="text-lg font-semibold mb-4">System Requirements</h3>
            <div className="text-sm text-white/80 space-y-1">
              <p>• Android 5.0 (API level 21) or higher</p>
              <p>• 50 MB free storage space</p>
              <p>• Internet connection required</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Download;