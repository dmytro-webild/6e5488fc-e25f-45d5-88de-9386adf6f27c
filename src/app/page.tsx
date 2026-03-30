"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Why Us",
          id: "#why-us",
        },
        {
          name: "Book Now",
          id: "#booking",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Palmer's Plumbing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "radial-gradient",
      }}
      title="Reliable Plumbing, Done Right the First Time"
      description="Fast, professional plumbing services in East Devonport and surrounding areas. We bring expertise and premium service to every job."
      buttons={[
        {
          text: "Book a Job",
          href: "#booking",
        },
        {
          text: "Call Now",
          href: "tel:0364278489",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/a-high-end-clean-modern-home-interior-wi-1774884184296-c719bbc9.png?_wi=1"
      imageAlt="Professional plumbing services in Devonport"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-happy-homeown-1774884189746-62690369.png",
          alt: "Client 1",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-satisfied-mid-1774884182831-9821221e.png",
          alt: "Client 2",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-smiling-young-1774884182897-1dfb17e2.png",
          alt: "Client 3",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-business-owne-1774884307650-b2bbeb94.jpg",
          alt: "Client 4",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-happy-homeown-1774884189746-62690369.png",
          alt: "Client 5",
        },
      ]}
      avatarText="Trusted by 500+ Local Households"
      marqueeItems={[
        {
          type: "text",
          text: "24/7 Emergency Support",
        },
        {
          type: "text",
          text: "Licensed & Insured",
        },
        {
          type: "text",
          text: "Devonport Trusted",
        },
        {
          type: "text",
          text: "Premium Hardware",
        },
        {
          type: "text",
          text: "Fast Response",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          title: "Emergency Plumbing",
          tags: [
            "24/7",
            "Rapid",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/icon-of-a-wrench-crossing-a-pipe-in-mini-1774884182076-b2727da0.png?_wi=1",
        },
        {
          id: "s2",
          title: "Blocked Drains",
          tags: [
            "High-Pressure",
            "Advanced",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/icon-of-a-wrench-crossing-a-pipe-in-mini-1774884182076-b2727da0.png?_wi=2",
        },
        {
          id: "s3",
          title: "Leak Repairs",
          tags: [
            "Precision",
            "Non-Invasive",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/icon-of-a-wrench-crossing-a-pipe-in-mini-1774884182076-b2727da0.png?_wi=3",
        },
        {
          id: "s4",
          title: "Hot Water Systems",
          tags: [
            "Installation",
            "Service",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/icon-of-a-wrench-crossing-a-pipe-in-mini-1774884182076-b2727da0.png?_wi=4",
        },
        {
          id: "s5",
          title: "General Maintenance",
          tags: [
            "Routine",
            "Preventative",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/icon-of-a-wrench-crossing-a-pipe-in-mini-1774884182076-b2727da0.png?_wi=5",
        },
        {
          id: "s6",
          title: "Hardware Supplies",
          tags: [
            "Premium",
            "Quality",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/icon-of-a-wrench-crossing-a-pipe-in-mini-1774884182076-b2727da0.png?_wi=6",
        },
      ]}
      title="Professional Services"
      description="Comprehensive plumbing and hardware support for your home or business."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Why Palmer's Plumbing?"
      description="We don't just fix pipes; we provide peace of mind through rapid, efficient, and professional service tailored to the Devonport community."
      metrics={[
        {
          value: "1hr",
          title: "Avg Response",
        },
        {
          value: "100%",
          title: "Satisfaction",
        },
        {
          value: "24/7",
          title: "Availability",
        },
      ]}
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/a-high-end-clean-modern-home-interior-wi-1774884184296-c719bbc9.png?_wi=2"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          role: "Homeowner",
          testimonial: "Arrived within an hour and fixed the issue quickly. Friendly and professional.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-happy-homeown-1774884189746-62690369.png?_wi=1",
        },
        {
          id: "t2",
          name: "Mark D.",
          role: "Local Resident",
          testimonial: "Diagnosed and replaced our water pump efficiently. 10/10 service.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-satisfied-mid-1774884182831-9821221e.png",
        },
        {
          id: "t3",
          name: "Emily R.",
          role: "Business Owner",
          testimonial: "Very thorough, polite and reliable. Highly recommended.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-smiling-young-1774884182897-1dfb17e2.png",
        },
        {
          id: "t4",
          name: "David K.",
          role: "Homeowner",
          testimonial: "Honest pricing and excellent problem solving skills.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-business-owne-1774884307650-b2bbeb94.jpg",
        },
        {
          id: "t5",
          name: "Jane L.",
          role: "Property Manager",
          testimonial: "Consistent, high-quality work every single time.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BfdaszZl4c6By6iAitTEZU2GPo/professional-headshot-of-a-happy-homeown-1774884189746-62690369.png?_wi=2",
        },
      ]}
      title="Trusted by Locals"
      description="See why East Devonport trusts us with their homes."
    />
  </div>

  <div id="booking" data-section="booking">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to book your plumbing job? Get started in under 60 seconds with our professional local team."
      buttons={[
        {
          text: "Book Online",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Palmer's Plumbing & Hardware"
      leftLink={{
        text: "Terms of Service",
        href: "#",
      }}
      rightLink={{
        text: "Privacy Policy",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
