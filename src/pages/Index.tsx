import { Link } from "react-router-dom";
import PromoPopup from "@/components/PromoPopup";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Car, Shield, Sparkles, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-detailing.jpg";
import interiorImage from "@/assets/interior-detail.jpg";
import exteriorImage from "@/assets/exterior-detail.jpg";
import premiumImage from "@/assets/premium-detail.jpg";
import ctaImage from "@/assets/cta-detailing.jpg";
import zentraServiceImage from "@/assets/zentra-service.jpg";
import { Star } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const services = [
  {
    title: "Interior Detail",
    description: "Deep clean seats, carpets, dashboard, door panels & more. Stain removal, conditioning, and air freshening.",
    image: interiorImage,
    time: "1.5 – 2 hrs",
  },
  {
    title: "Exterior Detail",
    description: "Hand wash, clay bar, polish, wax/sealant. Tire & wheel cleaning, trim restoration, glass treatment.",
    image: exteriorImage,
    time: "1.5 – 2 hrs",
  },
  {
    title: "Zentra Premium Detail",
    description: "Complete interior + exterior package. Paint correction, ceramic coating prep, engine bay detail, and more.",
    image: premiumImage,
    time: "2.5 – 3 hrs",
  },
];

const trustPoints = [
  { icon: Car, title: "Mobile Service", desc: "We come to your home or office" },
  { icon: MapPin, title: "Indianapolis Area", desc: "Serving Indy & surrounding areas" },
  { icon: Clock, title: "1.5 – 3 Hours", desc: "Professional results, on your schedule" },
  { icon: Shield, title: "Quality Guaranteed", desc: "100% satisfaction on every detail" },
];

const zentraDifference = [
  {
    title: "Thorough Exterior Detailing",
    desc: "Our exterior detailing services are tailored to enhance the aesthetic appeal of your vehicle. From flawless hand wash and clay bar treatment, to complete tire & wheel care, we bring out the true beauty of your automobile.",
  },
  {
    title: "Professional Interior Detailing",
    desc: "Immerse yourself in the lap of luxury with our interior detailing services. We meticulously clean and rejuvenate every inch of your vehicle's interior, leaving it in showroom-worthy condition.",
  },
  {
    title: "Glass Protection",
    desc: "Protect your glass for years with our special glass protection treatment. Our product line will make water and debris fall right off, keeping your visibility crystal clear.",
  },
  {
    title: "Engine Bay Detail",
    desc: "A clean engine bay not only looks great but helps you spot potential issues early. We carefully degrease and detail every component for a showroom-quality finish under the hood.",
  },
];

const Index = () => {
  return (
    <>
      <PromoPopup />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Professional auto detailing" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
        </div>
        <div className="container relative z-10 py-24 md:py-36">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-xl">
            <p className="text-primary font-semibold tracking-wide uppercase text-sm mb-4">Professional Auto Detailing</p>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-background leading-tight mb-6">
              More Than A Transformation
            </h1>
            <p className="text-background/80 text-lg mb-8 max-w-md">
              Premium mobile detailing in Indianapolis. We bring showroom-quality results to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-base px-8">
                <Link to="/book">Book Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base px-8 bg-transparent border-background/30 text-background hover:bg-background/10 hover:text-background">
                <Link to="/services">View Services <ChevronRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-gradient-to-r from-foreground via-foreground/95 to-foreground py-3.5 overflow-hidden border-y border-background/5">
        <div className="animate-marquee whitespace-nowrap flex">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mx-10 text-background/70 font-medium text-xs tracking-[0.25em] uppercase flex items-center gap-3">
              <span className="w-1 h-1 rounded-full bg-primary" /> Professional Detailing
              <span className="w-1 h-1 rounded-full bg-background/30" /> Any Vehicle
              <span className="w-1 h-1 rounded-full bg-primary" /> Experience The Difference
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <section className="py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary font-semibold uppercase tracking-wide text-sm mb-2">Our Packages</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold">Detailing Services</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div key={s.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.6, delay: i * 0.15 } } }}>
                <Card className="overflow-hidden group hover:shadow-lg transition-shadow h-full">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-display font-bold">{s.title}</h3>
                      <span className="text-xs font-medium bg-accent text-accent-foreground px-3 py-1 rounded-full">{s.time}</span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{s.description}</p>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/book">Book This Service</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-primary font-semibold uppercase tracking-wide text-sm mb-2">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold">The Zentra Difference</h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {trustPoints.map((tp, i) => (
              <motion.div key={tp.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.6, delay: i * 0.1 } } }}>
                <Card className="text-center p-3 sm:p-6 h-full">
                  <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-full flex items-center justify-center mb-2 sm:mb-4">
                    <tp.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm sm:text-base mb-0.5 sm:mb-1">{tp.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{tp.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Zentra Difference */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Timeline */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="w-12 h-1 bg-primary rounded mb-6" />
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                <span className="text-primary">The Zentra</span> Difference
              </h2>
              <p className="text-muted-foreground mb-10 max-w-md">
                We pride ourselves on setting the industry standard for high-end auto detailing. Our commitment to excellence is reflected in every service we offer.
              </p>

              <div className="relative pl-10">
                {/* Timeline line */}
                <div className="absolute left-[14px] top-2 bottom-2 w-[2px] bg-border" />

                <div className="space-y-10">
                  {zentraDifference.map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.5, delay: i * 0.12 } } }}
                      className="relative"
                    >
                      {/* Diamond icon */}
                      <div className="absolute -left-10 top-1 w-7 h-7 bg-accent rotate-45 flex items-center justify-center rounded-sm">
                        <Star className="h-3.5 w-3.5 text-primary -rotate-45 fill-primary" />
                      </div>
                      <h3 className="text-lg font-display font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Image + Mobile Service */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.6, delay: 0.2 } } }} className="lg:mt-20">
              <div className="rounded-xl overflow-hidden mb-6">
                <img src={zentraServiceImage} alt="Zentra Auto Detailing mobile service" loading="lazy" width={1024} height={768} className="w-full h-auto object-cover" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-primary mb-3">Mobile Service Available</h3>
              <p className="text-muted-foreground mb-6">
                Can't come to us? No problem! We bring the full detailing experience to your home, office, or wherever your vehicle is. Professional results, on your schedule.
              </p>
              <Button asChild variant="outline" className="group">
                <Link to="/book">
                  Schedule Your Appointment <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative rounded-2xl overflow-hidden">
            <img src={ctaImage} alt="Car being detailed" loading="lazy" width={1920} height={640} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-foreground/70" />
            <div className="relative p-10 md:p-16 text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-background mb-4">Ready For A Fresh Ride?</h2>
              <p className="text-background/80 max-w-md mx-auto mb-8">Book your mobile detailing appointment today and experience the Zentra difference.</p>
              <Button asChild size="lg" className="text-base px-10">
                <Link to="/book">Book Your Detail</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Index;
