import FadeIn from "@/components/FadeIn";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { mailtoHref, site, telHref } from "@/config/site";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4">
        <div className="container-custom mx-auto section-padding text-center">
          <FadeIn>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-4">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-primary">Privacy</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground font-medium">
              Last Updated: November 15, 2023
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <div className="space-y-12">
              {/* What Information We Collect */}
              <div>
                <h2 className="text-4xl font-bold text-black mb-4">
                  What Information We Collect
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    When you contact us, request a quote or book a service, we collect the details you give us: your name, phone number, email address, service address and a description of the work you need.
                  </p>
                  <p>
                    We also collect basic technical data such as your browser type and pages visited, to keep the site secure and working well.
                  </p>
                </div>
              </div>

              {/* How We Use Your Information */}
              <div>
                <h2 className="text-4xl font-bold text-black mb-4">
                  How We Use Your Information
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    We use your information to respond to your request, schedule and carry out work, send quotes and invoices, and follow up on service. We never sell your personal information.
                  </p>
                  <ul className="list-disc list-inside space-y-1 pl-2">
                    <li>To provide and improve our plumbing services</li>
                    <li>To contact you about your booking or quote</li>
                    <li>To meet legal and accounting requirements</li>
                  </ul>
                </div>
              </div>

              {/* Cookies and Tracking */}
              <div>
                <h2 className="text-4xl font-bold text-black mb-4">
                  Cookies and Tracking
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    We use only the cookies needed to run this site, such as keeping you signed in. We do not use advertising cookies.
                  </p>
                  <p>
                    If we add analytics in future, we will update this policy and only use tools that respect your privacy settings.
                  </p>
                </div>
              </div>

              {/* Your Rights */}
              <div>
                <h2 className="text-4xl font-bold text-black mb-4">
                  Your Rights
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    You may ask us at any time to see, correct or delete the personal information we hold about you. We will respond within 30 days.
                  </p>
                </div>
              </div>

              {/* Contact Us */}
              <div>
                <h2 className="text-4xl font-bold text-black mb-4">
                  Contact Us
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Questions about this policy or your data? Email us at <a href={mailtoHref} className="text-primary underline">{site.email}</a> or call <a href={telHref} className="text-primary underline">{site.phoneDisplay}</a>.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
