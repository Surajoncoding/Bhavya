import { Calendar, Clock, Shield, Users } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Calendar,
      title: "Online Token Booking",
      description: "Book your token from anywhere",
      detail: "Kahi bhi se apna token book karein. Ghar, office ya raaste mein - bas ek click mein appointment confirm."
    },
    {
      icon: Clock,
      title: "Live Queue Status",
      description: "Track your token number in real-time",
      detail: "Apka number kab aayega, kitna wait karna hai - sab kuch real-time mein jaaniye. Time waste na karein."
    },
    {
      icon: Shield,
      title: "Secure Online Payments",
      description: "Safe and secure payments with Razorpay",
      detail: "Razorpay ke saath completely secure payment. Aapka paisa aur data dono safe hai."
    },
    {
      icon: Users,
      title: "Doctor Dashboard",
      description: "A separate, easy-to-use interface for doctors",
      detail: "Doctors ke liye alag dashboard. Patient queue manage karein, appointments dekhen - sab organized."
    }
  ];

  return (
    <section className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-section-title mb-4">App Ke Mukhya Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hospital visits ko easy aur time-saving banane ke liye specially designed features
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="card-feature text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-dark rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              
              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              
              <p className="text-primary font-medium mb-3">
                {feature.description}
              </p>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;