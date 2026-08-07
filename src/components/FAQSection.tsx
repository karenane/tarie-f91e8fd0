import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is Tarie?",
    a: "Tarie is a modernized governance infrastructure — a free digital platform that connects citizens directly with their government officials. Think of it as a two-way communication bridge where citizens can report issues, propose development priorities, and vote on community needs, while government officials can communicate directly with their constituents.",
  },
  {
    q: "Who is Tarie for?",
    a: "Tarie serves two core user groups: (1) Citizens who want to engage directly with governance, report community issues, and contribute to development decisions. (2) Government officials who want to connect with their constituents, receive real-time community feedback, and govern more effectively.",
  },
  {
    q: "Is Tarie free to use?",
    a: "Yes! Tarie is completely free for all users — both citizens and government officials. Our mission is to make civic engagement accessible and democratic for every Nigerian.",
  },
  {
    q: "How do I register on the app?",
    a: "Registration is simple. You'll sign up with your phone number, enter your state of origin, and select your local government area. This ensures you receive relevant communications from your specific government officials and can engage with your community.",
  },
  {
    q: "What can I do on the Tarie app?",
    a: "You can report infrastructure issues, security concerns, or anything requiring government attention — with photos, videos, and comments. You can browse a directory of all government officials (Know Your Leaders), propose and vote on community development priorities, and receive direct communications from your local officials.",
  },
  {
    q: "How is Tarie different from social media?",
    a: "Unlike social media where you're shouting into the void hoping an official notices, Tarie creates a structured, direct channel to the specific government officials responsible for your ward, LGA, and state. Every report, proposal, and vote goes directly to the right people.",
  },
  {
    q: "How does Tarie help government officials?",
    a: "Tarie streamlines governance by giving officials a direct communication channel to their constituents, real-time community insights based on citizen reports and proposals, and reduced reliance on outsourcing and bureaucracy — so they can focus on what matters most: serving the people.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-12 md:py-16 bg-gold">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-foreground font-bold tracking-widest uppercase text-sm mb-3">FAQ</p>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-white/90 rounded-xl border border-foreground/10 px-6">
                <AccordionTrigger className="text-left font-bold text-foreground hover:text-primary text-base py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
