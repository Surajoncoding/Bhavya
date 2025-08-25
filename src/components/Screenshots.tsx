import screenshot1 from "@/assets/app-screenshot-1.jpg";
import screenshot2 from "@/assets/app-screenshot-2.jpg";
import screenshot3 from "@/assets/app-screenshot-3.jpg";

const Screenshots = () => {
  const screenshots = [
    {
      image: screenshot1,
      title: "Token Booking",
      description: "Easy appointment booking interface"
    },
    {
      image: screenshot2,
      title: "Live Status",
      description: "Real-time queue tracking"
    },
    {
      image: screenshot3,
      title: "Doctor Dashboard",
      description: "Professional management tools"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-section-title mb-4">App Screenshots</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Bhavya app ka simple aur user-friendly interface dekhiye
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {screenshots.map((screenshot, index) => (
            <div key={index} className="text-center group">
              <div className="phone-mockup group-hover:scale-105 transition-transform duration-300">
                <div className="phone-screen">
                  <img 
                    src={screenshot.image} 
                    alt={screenshot.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {screenshot.title}
                </h3>
                <p className="text-muted-foreground">
                  {screenshot.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Screenshots;