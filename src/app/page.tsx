"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, Book, Globe, Smartphone, Sparkles, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="circleGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Ebooks",
          id: "#products",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Ebook Haven"
      button={{
        text: "Get Started",
        href: "#products",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Unlock Worlds with Ebook Haven"
      description="Discover, read, and own your next favorite story. Instant access to a vast library of digital books across every genre, designed for the modern reader."
      testimonials={[
        {
          name: "Sarah J.",
          handle: "@ReaderSarah",
          testimonial: "Ebook Haven has completely changed my reading life! The selection is incredible, and the app is so easy to use.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-posing-yellow-jacket_23-2149020781.jpg?_wi=1",
          imageAlt: "Sarah Johnson",
        },
        {
          name: "Mark D.",
          handle: "@BookwormMark",
          testimonial: "I love how quickly I can find new authors and dive into their work. The recommendations are always spot-on.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-bearded-man-keeping-thumb-up-looking-happy-white-background-attractive-guy-smiling-camera-showing-approved-sign-isolated_574295-6108.jpg?_wi=1",
          imageAlt: "Mark Davis",
        },
        {
          name: "Emily R.",
          handle: "@LiteraryLover",
          testimonial: "As a busy professional, Ebook Haven allows me to read more during my commute. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-with-long-brown-hair-black-t-shirt-white-jacket_613910-8245.jpg",
          imageAlt: "Emily Roberts",
        },
        {
          name: "David L.",
          handle: "@DigitalPages",
          testimonial: "The quality of the ebooks is fantastic, and the pricing plans are very flexible. A great service for any reader.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/technician-making-sure-high-tech-facility-data-center-is-appropriately-equipped_482257-94430.jpg",
          imageAlt: "David Lee",
        },
        {
          name: "Grace M.",
          handle: "@StorySeeker",
          testimonial: "Finally, a platform that truly cares about the reading experience. Customer support is also excellent!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-book_23-2149410581.jpg",
          imageAlt: "Grace Miller",
        },
      ]}
      testimonialRotationInterval={5000}
      tag="Read, Learn, Grow"
      buttons={[
        {
          text: "Explore Ebooks",
          href: "#products",
        },
        {
          text: "Start Free Trial",
          href: "#pricing",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/unrecognizable-woman-with-laptop-reading-book_23-2147779314.jpg?_wi=1"
      imageAlt="Person happily reading an ebook on a tablet"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-holding-book-with-happy-expression-sitting-couch_114579-22666.jpg",
          alt: "Happy reader woman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-pleased-blonde-handsome-man-holds-file-folders-isolated-pink-background-with-copy-space_141793-65033.jpg",
          alt: "Smiling man with book",
        },
        {
          src: "http://img.b2bpic.net/free-photo/blonde-sitting-grass-with-headphones_1157-36214.jpg",
          alt: "Young woman enjoying reading",
        },
        {
          src: "http://img.b2bpic.net/free-photo/authentic-book-club-scene_23-2150104568.jpg",
          alt: "Diverse reader smiling",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-sitting-bench-reads-from-tablet_641386-287.jpg",
          alt: "Person reading tablet outdoors",
        },
      ]}
      avatarText="Join our 500,000+ readers!"
      marqueeItems={[
        {
          type: "text-icon",
          text: "New Releases Daily",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Unlimited Access",
          icon: Globe,
        },
        {
          type: "text-icon",
          text: "Personalized Picks",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Read Anywhere",
          icon: Smartphone,
        },
        {
          type: "text-icon",
          text: "Community Features",
          icon: Users,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      tag="About Us"
      title="Your Gateway to Infinite Stories"
      buttons={[
        {
          text: "Learn More",
          href: "#",
        },
      ]}
      description="Ebook Haven is dedicated to bringing literature to your fingertips. We offer a curated collection of bestsellers, indie gems, and timeless classics across every genre imaginable. Our platform is designed for seamless discovery and an immersive reading experience, allowing you to carry a vast library in your pocket, wherever you go. We believe in the power of stories to inspire, educate, and entertain."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Personalized Recommendations",
          description: "Our smart algorithm learns your preferences to suggest ebooks you'll love, expanding your literary horizons with every read.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/person-doing-home-covid-test_23-2149173540.jpg",
            imageAlt: "Ebook reader app interface on a smartphone",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-food-breakfast-wooden-table_53876-16232.jpg",
            imageAlt: "Personalized reading dashboard on a tablet",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/unrecognizable-woman-with-laptop-reading-book_23-2147779314.jpg?_wi=2",
          imageAlt: "smartphone showing ebook reader app",
        },
        {
          title: "Seamless Cross-Device Sync",
          description: "Start reading on your tablet, switch to your phone, and pick up exactly where you left off. Your progress is always saved and synced.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/adult-man-playing-song-his-smartphone-listening-music-with-wireless-headphones_662251-2142.jpg",
            imageAlt: "Audiobook interface on a mobile phone",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/ebook-reader-pink-background_58702-6518.jpg",
            imageAlt: "Ebook search results on a smartphone",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-posing-yellow-jacket_23-2149020781.jpg?_wi=2",
          imageAlt: "smartphone showing ebook reader app",
        },
        {
          title: "Interactive Reading Tools",
          description: "Highlight, take notes, look up words instantly, and connect with other readers. Our tools deepen your understanding and engagement with every story.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/ebook-reader-isolated-white-background-being-held-by-male-hand_58702-6377.jpg",
            imageAlt: "E-reader showing highlighted text",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/three-friends-reading-from-books-notebook-library_23-2149283377.jpg",
            imageAlt: "Tablet showing an online book discussion forum",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/confident-bearded-man-keeping-thumb-up-looking-happy-white-background-attractive-guy-smiling-camera-showing-approved-sign-isolated_574295-6108.jpg?_wi=2",
          imageAlt: "smartphone showing ebook reader app",
        },
      ]}
      showStepNumbers={true}
      title="Features Designed for Book Lovers"
      description="Experience the future of reading with our intuitive platform, built to enhance every aspect of your literary journey."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "The Celestial Spire",
          price: "$12.99",
          imageSrc: "http://img.b2bpic.net/free-photo/fairytale-collage-concept_52683-104538.jpg",
          imageAlt: "Fantasy ebook cover: The Celestial Spire",
        },
        {
          id: "p2",
          name: "Echoes of Kepler",
          price: "$14.50",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-chocolate-factory_23-2151451170.jpg",
          imageAlt: "Sci-fi ebook cover: Echoes of Kepler",
        },
        {
          id: "p3",
          name: "Whispers of the Heart",
          price: "$9.99",
          imageSrc: "http://img.b2bpic.net/free-photo/anime-style-illustration-rose_23-2151548350.jpg",
          imageAlt: "Romance ebook cover: Whispers of the Heart",
        },
        {
          id: "p4",
          name: "The Silent Witness",
          price: "$11.25",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-frankenstein-reading-book_23-2149636445.jpg",
          imageAlt: "Thriller ebook cover: The Silent Witness",
        },
        {
          id: "p5",
          name: "Beyond the Horizon",
          price: "$16.00",
          imageSrc: "http://img.b2bpic.net/free-photo/be-brave-encouragement-time-act-motivation-aspirations-conceppt_53876-132632.jpg",
          imageAlt: "Biography ebook cover: Beyond the Horizon",
        },
        {
          id: "p6",
          name: "The Gourmet Kitchen",
          price: "$8.75",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-anime-food-cartoon-scene_23-2151035262.jpg",
          imageAlt: "Cookbook ebook cover: The Gourmet Kitchen",
        },
      ]}
      title="Our Bestselling Ebooks"
      description="Dive into popular titles across diverse genres. Find your next captivating read from our most sought-after collection today!"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Reader",
          badgeIcon: Book,
          price: "$9.99/month",
          subtitle: "Essential access for casual readers.",
          features: [
            "Access to Free Library",
            "5 Premium Ebooks/month",
            "Cross-device sync",
            "Basic customer support",
          ],
        },
        {
          id: "premium",
          badge: "Bestseller",
          badgeIcon: Award,
          price: "$19.99/month",
          subtitle: "Unlimited reading for avid bookworms.",
          features: [
            "Unlimited Premium Ebooks",
            "New releases access",
            "Exclusive author events",
            "Priority customer support",
          ],
        },
        {
          id: "family",
          badge: "Family Plan",
          badgeIcon: Users,
          price: "$29.99/month",
          subtitle: "Share the love of reading with your family.",
          features: [
            "All Premium features",
            "Up to 5 family profiles",
            "Personalized recommendations for each user",
            "Dedicated family support",
          ],
        },
      ]}
      title="Flexible Reading Subscriptions"
      description="Choose a plan that fits your reading habits, or purchase individual titles directly. Unlock unlimited reading with our premium options."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Olivia Smith",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-woman-wearing-yellow-bandana_273609-13337.jpg",
          imageAlt: "Olivia Smith",
        },
        {
          id: "2",
          name: "Liam Jones",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-businessman-reading_23-2147643092.jpg",
          imageAlt: "Liam Jones",
        },
        {
          id: "3",
          name: "Ava Garcia",
          imageSrc: "http://img.b2bpic.net/free-photo/student-sitting-desk-with-documents_273609-41185.jpg",
          imageAlt: "Ava Garcia",
        },
        {
          id: "4",
          name: "Noah Martinez",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-working-laptop-cafe_1170-709.jpg",
          imageAlt: "Noah Martinez",
        },
        {
          id: "5",
          name: "Isabella Brown",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-working-with-digital-assistant_23-2149258054.jpg",
          imageAlt: "Isabella Brown",
        },
      ]}
      cardTitle="What Our Readers Say"
      cardTag="Happy Customers"
      buttons={[
        {
          text: "Read All Reviews",
          href: "#",
        },
      ]}
      cardAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Penguin Random House",
        "HarperCollins",
        "Simon & Schuster",
        "Macmillan Publishers",
        "Hachette Livre",
        "Penguin Audio",
        "Scribner",
        "Amazon Publishing",
      ]}
      title="Trusted by Leading Publishers & Authors"
      description="We partner with esteemed publishing houses and celebrated authors to bring you a curated and unparalleled selection of literary works."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "How do I purchase ebooks?",
          content: "You can purchase individual ebooks directly from our product pages, or subscribe to one of our monthly plans for unlimited access to a vast library of titles.",
        },
        {
          id: "faq2",
          title: "Can I read ebooks on multiple devices?",
          content: "Yes! Ebook Haven supports cross-device syncing. Simply log in to your account on any compatible device, and your reading progress will be automatically updated.",
        },
        {
          id: "faq3",
          title: "What payment methods do you accept?",
          content: "We accept major credit cards (Visa, MasterCard, American Express) and PayPal for all purchases and subscriptions. Secure payment processing is our priority.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Find quick answers to frequently asked questions about Ebook Haven, our services, and how to get the most out of your reading experience."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Stay Connected"
      title="Join Our Community"
      description="Sign up for our newsletter to receive exclusive updates on new releases, special discounts, personalized reading recommendations, and author insights directly to your inbox."
      imageSrc="http://img.b2bpic.net/free-photo/laptop-books-assortment_23-2149765841.jpg"
      imageAlt="Person reading in a cloud of books, representing digital library"
      mediaAnimation="slide-up"
      mediaPosition="right"
      inputPlaceholder="Your email address"
      buttonText="Subscribe Now"
      termsText="By subscribing, you agree to receive promotional emails from Ebook Haven and acknowledge our Privacy Policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Ebook Haven"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Support",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Cookie Policy",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Ebook Haven. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
