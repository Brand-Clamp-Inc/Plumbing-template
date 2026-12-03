import CTA from "@/components/CTA";
import FadeIn from "@/components/FadeIn";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCreateServiceInquiry } from "@/hooks/useServiceInquiries";
import { Check, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { z } from "zod";

// Import images
import bathroomRemodel from "@/assets/bathroom-remodel.webp";
import drainCleaning from "@/assets/drain-cleaning.webp";
import faucetRepair from "@/assets/faucet-repair.webp";
import heroGrid1 from "@/assets/hero-grid-1.webp";
import heroGrid2 from "@/assets/hero-grid-2.webp";
import heroGrid3 from "@/assets/hero-grid-3.webp";
import plumberTeam from "@/assets/plumber-team.webp";
import { useAuth } from "@/hooks/useAuth";
import { useUserProfile } from "@/hooks/useUserProfile";
import LazyImage from "@/components/LazyImage";

// Validation schemas
const nameSchema = z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters");
const phoneSchema = z.string().trim().min(1, "Phone is required").max(20, "Phone must be less than 20 characters");

// Service data
const servicesData: Record<string, {
  title: string;
  description: string;
  image: string;
  aboutTitle: string;
  aboutDescription: string;
  included: string[];
  benefits: string[];
  workSteps: { number: string; title: string; description: string }[];
}> = {
  "faucet-leak-repairs": {
    title: "Faucet & Leak Repairs",
    description: "Fast, tidy repairs for dripping taps, leaking pipes and worn fixtures, so small problems never turn into costly water damage.",
    image: faucetRepair,
    aboutTitle: "About this Service",
    aboutDescription: "Dripping taps and hidden leaks waste water and can quietly damage cabinets, floors and walls. Our plumbers find the source quickly, repair or replace the faulty part and test the fix before we leave. Homes and businesses get a clean, lasting repair.",
    included: [
      "Inspection of taps, valves, supply lines and visible pipework to locate the exact source of the leak",
      "Repair or replacement of worn washers, cartridges and faucet fixtures",
      "Final pressure and leak test with the work area cleaned up afterwards"
    ],
    benefits: [
      "Stops water waste and helps keep your utility bills under control",
      "Prevents hidden moisture damage to cabinets, floors and walls",
      "Clear advice on whether to repair or replace a fixture",
      "Tidy, careful work in your home or business"
    ],
    workSteps: [
      { number: "01", title: "Booking & Inspection", description: "We visit, check the taps and pipes, and find where the leak is coming from." },
      { number: "02", title: "Work Planning", description: "We explain the repair, the parts needed and the cost before starting." },
      { number: "03", title: "Fix And Install", description: "We repair or replace the faulty faucet, seal or pipe section." },
      { number: "04", title: "Works Completed", description: "We test for leaks, clean up and confirm everything runs smoothly." }
    ]
  },
  "remodeling-service": {
    title: "Remodelling Service",
    description: "Kitchen and bathroom plumbing for remodels of any size, from moving fixtures to installing new lines, planned around your design.",
    image: bathroomRemodel,
    aboutTitle: "About this Service",
    aboutDescription: "A remodel needs plumbing that fits the new layout and works reliably for years. We handle fixture relocation, new supply and drain lines and final hookups, and we coordinate with your builder or designer so the project stays on track.\n\nFrom a simple vanity swap to a full kitchen or bathroom renovation, our team makes sure every connection is safe, code compliant and ready for daily use.",
    included: [
      "Planning and layout of new supply and drain lines to suit your design",
      "Relocation and installation of sinks, toilets, showers and tubs",
      "Final connections, testing and cleanup once the remodel is complete"
    ],
    benefits: [
      "Plumbing planned around your new layout from the start",
      "Smooth coordination with builders and designers",
      "Neat, code compliant installation of every fixture",
      "A finished remodel you can use with confidence"
    ],
    workSteps: [
      { number: "01", title: "Booking & Inspection", description: "We visit your space and review your remodel plans and fixture choices." },
      { number: "02", title: "Work Planning", description: "We map out new pipe routes and schedule the work around your project." },
      { number: "03", title: "Fix And Install", description: "We move or install fixtures and connect the new supply and drain lines." },
      { number: "04", title: "Works Completed", description: "We test every connection, clean up and hand over the finished plumbing." }
    ]
  },
  "sewer-repair-cleaning": {
    title: "Sewer Repair & Cleaning",
    description: "Camera inspections, repairs and thorough cleaning for sewer lines, helping you avoid backups, odors and messy property damage.",
    image: drainCleaning,
    aboutTitle: "About this Service",
    aboutDescription: "A damaged or blocked sewer line can lead to slow drains, bad odors and serious backups. We inspect the line with a camera, explain what we find and recommend the most practical repair or cleaning method for your property.\n\nWhether it is tree roots, a cracked pipe or built up debris, our crew clears and restores the line so wastewater flows freely again.",
    included: [
      "Camera inspection of the main sewer line to pinpoint blockages and damage",
      "Hydro jetting or mechanical cleaning to clear roots, grease and debris",
      "Spot repairs or line replacement when the pipe is damaged"
    ],
    benefits: [
      "See the real condition of your sewer line before any work starts",
      "Fewer backups, odors and surprise emergencies",
      "Repairs matched to the actual problem, not guesswork",
      "Clear explanations and honest recommendations"
    ],
    workSteps: [
      { number: "01", title: "Booking & Inspection", description: "We book a visit and send a camera through the line to see what is wrong." },
      { number: "02", title: "Work Planning", description: "We review the footage with you and choose the right cleaning or repair method." },
      { number: "03", title: "Fix And Install", description: "We clear the blockage or repair the damaged section of the sewer line." },
      { number: "04", title: "Works Completed", description: "We confirm the line flows freely, clean up and share our findings." }
    ]
  },
  "drain-cleaning-repairs": {
    title: "Drain Cleaning & Repairs",
    description: "Reliable drain clearing and repair for sinks, showers, tubs and floor drains, keeping water moving and your property protected.",
    image: heroGrid1,
    aboutTitle: "About this Service",
    aboutDescription: "Slow or clogged drains disrupt daily life and can point to a bigger problem in the line. We clear the blockage, check the pipe for damage and fix the cause so the clog does not keep coming back.\n\nFrom a single stubborn sink to a busy commercial kitchen, we use the right tools to get your drains flowing again.",
    included: [
      "Clearing of clogged sinks, showers, tubs, toilets and floor drains",
      "Inspection of drain lines to find the cause of repeat clogs",
      "Repair of damaged or poorly sloped drain pipes"
    ],
    benefits: [
      "Drains that run freely again, without harsh chemicals",
      "Lasting fixes that address the cause of the clog",
      "The right equipment for homes and commercial kitchens",
      "Less risk of overflow and water damage"
    ],
    workSteps: [
      { number: "01", title: "Booking & Inspection", description: "We book a visit and inspect the clogged drain and the surrounding pipes." },
      { number: "02", title: "Work Planning", description: "We choose the right tools and method to clear the blockage safely." },
      { number: "03", title: "Fix And Install", description: "We clear the drain and repair any damaged or poorly sloped pipe." },
      { number: "04", title: "Works Completed", description: "We run water to confirm proper flow, then clean up the work area." }
    ]
  },
  "water-line-repair": {
    title: "Water Line Repair",
    description: "Dependable repair and replacement of the water lines that carry clean water to your home or business, with minimal disruption.",
    image: heroGrid2,
    aboutTitle: "About this Service",
    aboutDescription: "Low pressure, discolored water or an unexpected wet patch in the yard can signal a problem with your main water line. We locate the fault, repair or replace the damaged section and restore steady, clean water to your property.\n\nOur crew works carefully to limit digging and keep your landscaping and daily routine disturbed as little as possible.",
    included: [
      "Locating leaks and breaks in underground and indoor water supply lines",
      "Repair or replacement of damaged pipe sections and fittings",
      "Pressure testing and restoring water service once the work is done"
    ],
    benefits: [
      "Steady water pressure and clean water throughout the property",
      "Early leak repair that protects foundations and landscaping",
      "Careful work that limits digging and disruption",
      "Durable materials chosen for long term reliability"
    ],
    workSteps: [
      { number: "01", title: "Booking & Inspection", description: "We visit, check pressure and find where the water line is leaking or damaged." },
      { number: "02", title: "Work Planning", description: "We plan the repair route to limit digging and explain the work and cost." },
      { number: "03", title: "Fix And Install", description: "We repair or replace the damaged water line and reconnect your supply." },
      { number: "04", title: "Works Completed", description: "We test pressure, restore water service and tidy up the site." }
    ]
  },
  "gas-line-services": {
    title: "Gas Line Services",
    description: "Safe gas line installation, repair and inspection for appliances, heaters and outdoor equipment, handled with care at every step.",
    image: heroGrid3,
    aboutTitle: "About this Service",
    aboutDescription: "Gas lines need careful, professional handling. Our licensed plumbers install, repair and test gas piping for stoves, dryers, water heaters and outdoor grills, so your equipment runs safely and efficiently.\n\nWe check every connection for leaks, follow local codes and explain what we did so you can feel confident in your system.",
    included: [
      "Installation of new gas lines for stoves, dryers, heaters and outdoor equipment",
      "Repair or replacement of worn, damaged or outdated gas piping",
      "Leak testing and safety checks on every connection"
    ],
    benefits: [
      "Safe, code compliant gas work from start to finish",
      "Reliable fuel supply for your appliances and heating",
      "Thorough leak testing for peace of mind",
      "Clear guidance on safe use and maintenance"
    ],
    workSteps: [
      { number: "01", title: "Booking & Inspection", description: "We visit, inspect your gas piping and appliances and note any concerns." },
      { number: "02", title: "Work Planning", description: "We plan the safest layout and explain the work and cost before starting." },
      { number: "03", title: "Fix And Install", description: "We install or repair the gas line and connect your appliances to code." },
      { number: "04", title: "Works Completed", description: "We leak test every connection, clean up and review safe use with you." }
    ]
  }
};

// FlipButton component
const FlipButton = ({
  children,
  variant = "primary"
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) => {
  const bgClass = variant === "primary" ? "bg-primary" : "bg-secondary";
  return (
    <button className={`group relative px-8 py-4 ${bgClass} rounded-full overflow-hidden`}>
      <span className="relative block overflow-hidden h-6">
        <span className="block transition-transform duration-300 group-hover:-translate-y-full text-white font-semibold">
          {children}
        </span>
        <span className="absolute top-full left-0 block transition-transform duration-300 group-hover:-translate-y-full text-white font-semibold">
          {children}
        </span>
      </span>
    </button>
  );
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData[slug || ""] || servicesData["remodeling-service"];
  const { user } = useAuth();
  const { data: profile } = useUserProfile(user?.id);

  // Form state
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedService, setSelectedService] = useState(slug || "remodeling");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const createInquiry = useCreateServiceInquiry();

  // Auto-fill form when user is logged in
  useEffect(() => {
    if (user) {
      // Set full name from profile or user metadata
      if (!fullName) {
        const name = profile?.full_name || user.user_metadata?.full_name || "";
        setFullName(name);
      }

      // Set phone from profile or user metadata
      if (!phone) {
        const userPhone = profile?.phone || user.user_metadata?.phone || "";
        setPhone(userPhone);
      }
    }
  }, [user, profile, fullName, phone]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    const nameResult = nameSchema.safeParse(fullName);
    if (!nameResult.success) {
      newErrors.fullName = nameResult.error.errors[0].message;
    }

    const phoneResult = phoneSchema.safeParse(phone);
    if (!phoneResult.success) {
      newErrors.phone = phoneResult.error.errors[0].message;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const serviceName = servicesData[selectedService]?.title || service.title;

    await createInquiry.mutateAsync({
      service_name: serviceName,
      full_name: fullName.trim(),
      phone: phone.trim(),
      note: note.trim() || null,
      user_id: user?.id || null,
    });


    // Reset form on success
    setFullName("");
    setPhone("");
    setNote("");
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Service Title Section */}
      <section className="bg-transparent py-12">
        <div className="container-custom section-padding py-12">
          {/* Breadcrumb */}
          <div className="text-muted-foreground text-sm mb-6">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-primary transition-colors">Service</Link>
          </div>

          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-4">
              <h2 className="text-black text-5xl md:text-7xl font-bold">{service.title}</h2>
              <Link to="/quote">
                <FlipButton variant="primary">Get A Quote</FlipButton>
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <p className="text-muted-foreground text-lg max-w-xl mb-12">{service.description}</p>
          </FadeIn>

          {/* Hero Image */}
          <FadeIn delay={200}>
            <div className="rounded-xl overflow-hidden">
              <LazyImage
                src={service.image}
                alt={service.title}
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About Section with Contact Form */}
      <section className="pt-16">
        <div className="container-custom section-padding">
          <div className="flex lg:flex-row flex-col gap-24">
            {/* Left - About Content */}
            <div className="w-full max-w-[640px]">
              <FadeIn>
                <p className="text-primary font-semibold mb-4">Service Details</p>
                <h3 className="text-4xl md:text-5xl font-bold text-black mb-6">{service.aboutTitle}</h3>
              </FadeIn>

              <FadeIn delay={100}>
                <div className="text-muted-foreground font-medium leading-relaxed mb-8 whitespace-pre-line">
                  {service.aboutDescription}
                </div>
              </FadeIn>

              <FadeIn delay={200}>
                <h4 className="text-2xl font-bold text-black mb-4">What is included?</h4>
                <div className="space-y-4">
                  {service.included.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <p className="text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
              <section className=" py-16 lg:py-32">
                <div className="container-custom">
                  <FadeIn>
                    <p className="text-primary font-bold mb-4">Working Process</p>
                    <h3 className="text-4xl md:text-5xl font-bold text-black mb-4">How We Work</h3>
                    <p className="text-muted-foreground max-w-2xl mb-12">
                      From the first call to the final cleanup, we keep every job simple, clear and organized. You always know what is happening and what comes next.
                    </p>
                  </FadeIn>

                  <div className="grid md:grid-cols-2 gap-12">
                    {service.workSteps.map((step, index) => (
                      <FadeIn key={index} delay={index * 100}>
                        <div className="flex flex-col gap-4">
                          <div className="w-14 h-14 rounded-full border border-secondary flex items-center justify-center flex-shrink-0">
                            <span className="text-secondary font-bold">{step.number}</span>
                          </div>
                          <div>
                            <h5 className="text-2xl font-bold text-black mb-2">{step.title}</h5>
                            <p className="text-muted-foreground font-medium">{step.description}</p>
                          </div>
                        </div>
                      </FadeIn>
                    ))}
                  </div>
                </div>
              </section>

              {/* Service Benefits Section */}
              <section className="pt-16">
                <div className="container-custom">
                  <div className="grid gap-16 items-center">
                    {/* Left - Benefits Content */}
                    <div>
                      <FadeIn>
                        <p className="text-primary font-bold mb-4">Benefits</p>
                        <h3 className="text-3xl md:text-5xl font-bold text-black mb-6">Service Benefits</h3>
                        <p className="text-muted-foreground font-medium mb-8">
                          Our plumbers combine quality parts with careful workmanship, so your repair holds up
                          and your plumbing stays dependable. Homes and businesses alike get clear advice,
                          honest recommendations and a tidy finish on every job.
                        </p>
                      </FadeIn>

                      <FadeIn delay={100}>
                        <div className="space-y-4">
                          {service.benefits.map((benefit, index) => (
                            <div key={index} className="flex gap-3">
                              <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                              <p className="text-muted-foreground font-medium">{benefit}</p>
                            </div>
                          ))}
                        </div>
                      </FadeIn>
                    </div>

                    {/* Right - Image */}
                    <FadeIn delay={200}>
                      <div className="rounded-xl overflow-hidden">
                        <LazyImage
                          src={plumberTeam}
                          alt="Service Benefits"
                          className="w-full h-[400px] object-cover"
                        />
                      </div>
                    </FadeIn>
                  </div>
                </div>
              </section>
            </div>

            {/* Right - Contact Form */}
            <div className="flex sticky top-10 h-fit justify-end">
              <FadeIn className="w-[460px]" delay={300}>
                <div className="bg-[#f4f4f7]  p-8 rounded-xl">
                  <h4 className="text-3xl font-bold text-black mb-6">Get In Touch</h4>

                  <form className="space-y-8" onSubmit={handleSubmit}>
                    <div>
                      <label className=" font-bold text-black mb-2 block">Full Name</label>
                      <Input
                        className="bg-transparent h-12"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your name"
                      />
                      {errors.fullName && (
                        <p className="text-destructive text-sm mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className=" font-bold text-black mb-2 block">Phone</label>
                      <Input
                        className="bg-transparent border-border h-12"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone number"
                      />
                      {errors.phone && (
                        <p className="text-destructive text-sm mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className=" font-bold text-black mb-2 block">Select A Service</label>
                      <Select value={selectedService} onValueChange={setSelectedService}>
                        <SelectTrigger className="bg-transparent h-12 border-border">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="remodeling-service">Remodelling Service</SelectItem>
                          <SelectItem value="faucet-leak-repairs">Faucet & Leak Repairs</SelectItem>
                          <SelectItem value="sewer-repair-cleaning">Sewer Repair & Cleaning</SelectItem>
                          <SelectItem value="drain-cleaning-repairs">Drain Cleaning & Repairs</SelectItem>
                          <SelectItem value="water-line-repair">Water Line Repair</SelectItem>
                          <SelectItem value="gas-line-services">Gas Line Services</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className=" font-bold text-black mb-2 block">Short Note</label>
                      <Textarea
                        placeholder="Type here.."
                        className="bg-transparent border-border min-h-[100px]"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-secondary/90 text-white py-6"
                      disabled={createInquiry.isPending}
                    >
                      {createInquiry.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Submit"
                      )}
                    </Button>
                  </form>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>


      <CTA />
      <Footer />
    </div>
  );
};

export default ServiceDetail;
