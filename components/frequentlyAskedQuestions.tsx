// Audience-specific FAQ data and accordions.
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

// ==================== FAQ DATA ====================
// Add, remove or edit question/answer pairs in the appropriate category.
type Question = { question: string; answer: string };
type Category = "creators" | "realEstate";

const categories: { id: Category; label: string }[] = [
  { id: "creators", label: "For Content Creators" },
  { id: "realEstate", label: "For Real Estate" },
];

const questions: Record<Category, Question[]> = {
  // Existing documentary and motion graphics FAQs.
  creators: [
    {
      question: "What software do we use?",
      answer: "We use Adobe After Effects, Premiere Pro, Illustrator and Photoshop.",
    },
    {
      question: "Do we work with GEOlayers 3 and Google Earth Studio?",
      answer: "Yes! We use both GEOlayers 3 and Google Earth Studio to create cinematic map animations, geographical visualizations and immersive aerial sequences.",
    },
    {
      question: "Can we create custom map styles?",
      answer: "Yes. We create custom map styles using MapTiler and Mapbox. Simply share your visual references and preferred color palette, and we'll design a map style tailored to the project.",
    },
    {
      question: "Do we provide documentary-style video editing?",
      answer: "Absolutely! We specialize in documentary-style video editing, cinematic map animations, motion graphics and visual storytelling.",
    },
    {
      question: "What is our typical turnaround time?",
      answer: "Timelines depend on the project scope and revision needs. Tell us your brief and deadline to discuss a schedule.",
    },
    {
      question: "Can we provide project files?",
      answer: "Yes. Editable project files can be provided upon request for an additional charge. Please let us know before we begin the project.",
    },
    {
      question: "Do we design YouTube thumbnails?",
      answer: "Yes. We specialize exclusively in designing geography-related YouTube thumbnails.",
    },
    {
      question: "What do we need to design a thumbnail?",
      answer: "We require the video script, title and preferred thumbnail references to understand the content and create a suitable design.",
    },
    {
      question: "What is our revision policy?",
      answer: "We offer three free rounds of revisions per project within the agreed scope. Additional revisions or changes requested after final delivery can be accommodated at an hourly rate or through a custom revision package.",
    },
    {
      question: "How do we deliver the final files?",
      answer: "We deliver final files through Google Drive, in the agreed resolution and file format. Alternative file-sharing platforms can also be arranged if preferred.",
    },
    {
      question: "What payment methods do we accept?",
      answer: "We accept payments through PayPal and Payoneer.",
    },
    {
      question: "What are our payment terms?",
      answer: "We typically follow a three-stage milestone payment structure: one-third before starting the project, one-third when the project is halfway complete, and the remaining one-third upon project completion. This ensures a transparent and manageable workflow for both parties.",
    },
    {
      question: "How do we price our projects?",
      answer: "Our pricing depends on the project's scope, complexity, visual style and delivery timeline. We provide a custom quote after reviewing the project requirements.",
    },
  ],

  // Real estate FAQs — inspired by common questions from property marketing clients.
  realEstate: [
    {
      question: "Can you incorporate my existing drone footage?",
      answer: "Share your aerial footage and the details you want to highlight. We can review the clips and plan how to integrate map animations, labels and property overlays.",
    },
    {
      question: "Can you create a property animation without drone footage?",
      answer: "Yes. A map-based location animation can present the property, surrounding area and nearby points of interest even without aerial footage.",
    },
    {
      question: "What information do you need to get started?",
      answer: "Send the property address or map pin, any available footage or photos, key locations to highlight, branding assets, preferred video format and your deadline.",
    },
    {
      question: "Can you match my brokerage branding and listing requirements?",
      answer: "Yes. Share your logo, colors, fonts and any MLS or listing guidelines. We can tailor the visuals to the supplied specifications for your review before publishing.",
    },
    {
      question: "How do you determine property boundaries?",
      answer: "We work from the property maps, parcel outlines or boundary references you provide. Animation overlays are illustrative and should not be treated as a legal property survey.",
    },
    {
      question: "Can you combine animated maps with drone overlays?",
      answer: "Share your footage and creative direction so we can plan transitions between maps and aerial views, with location markers, labels and boundary highlights where suitable.",
    },
    {
      question: "Can you highlight nearby amenities and transport links?",
      answer: "Yes. We can showcase relevant roads, transit connections, schools, commercial areas and other nearby landmarks based on the details you provide.",
    },
    {
      question: "How long will my real estate animation take?",
      answer: "Timing depends on the animation length, complexity, available footage and revision needs. We will discuss a realistic delivery schedule once we have your brief.",
    },
    {
      question: "Can I request revisions after receiving the animation?",
      answer: "We can discuss revisions and the scope of any additional changes before starting, so the process is clear for both sides.",
    },
    {
      question: "What formats are available for final delivery?",
      answer: "Tell us where you intend to publish the video, such as a listing platform, website or social media. We can agree on the appropriate resolution, aspect ratio and delivery format.",
    },
    {
      question: "How much does a real estate animation cost?",
      answer: "Each project is quoted based on its scope, animation style, duration and the materials provided. Send us your brief for a custom quote.",
    },
    {
      question: "How do payments work?",
      answer: "Payment terms and available payment methods are confirmed when we agree on the project quote.",
    },
  ],
};

// ==================== FAQ COMPONENT ====================
export default function FrequentlyAskedQuestions() {
  const [category, setCategory] = useState<Category>("creators");
  const [open, setOpen] = useState<number | null>(0);

  // Switching categories closes the previous answer so it cannot carry over.
  const selectCategory = (next: Category) => {
    if (next === category) return;
    setCategory(next);
    setOpen(null);
  };

  return (
    <section
      id="faq"
      className="bg-[#071E23] px-6 py-24 text-[#F4EFE6]"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.9fr_1.1fr]">
        {/* Heading */}
        <div data-reveal="up" data-reveal-on-load>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#FFD3AE]">FAQs</p>
          <h2 id="faq-heading" className="text-4xl font-semibold tracking-tight md:text-6xl">
            Frequently asked questions<span className="text-[#FFD3AE]">.</span>
          </h2>
          <p className="mt-6 text-[#A9C0BB]">
            Clear answers on our services and how we collaborate.
          </p>
        </div>

        {/* FAQ column: category selection is directly above the questions. */}
        <div className="min-w-0">
          {/* Category selector sits above the accordion and uses the site’s entrance animation. */}
          <div
            data-reveal="up"
            data-reveal-on-load
            data-reveal-delay="1"
            role="group"
            aria-label="FAQ category"
            className="mb-6 grid w-full grid-cols-2 gap-1 sm:inline-flex sm:w-auto sm:flex-wrap rounded-2xl border border-[#A9C0BB]/20 bg-white/[0.03] p-1"
          >
            {categories.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={category === id}
                aria-controls="faq-questions"
                onClick={() => selectCategory(id)}
                className={`rounded-xl px-3 py-3 text-center text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD3AE] sm:px-5 ${
                  category === id
                    ? "bg-[#FFD3AE] text-[#071E23]"
                    : "text-[#A9C0BB] hover:bg-white/5 hover:text-[#F4EFE6]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Only the selected category's questions are rendered. */}
          <div
            id="faq-questions"
            key={category}
            className="divide-y divide-[#A9C0BB]/20 border-t border-[#A9C0BB]/20"
          >
            {questions[category].map(({ question, answer }, i) => {
              const answerId = `faq-answer-${category}-${i}`;
              const expanded = open === i;

              return (
                <div key={question} data-reveal="up" data-reveal-on-load data-reveal-delay={i % 3}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-6 text-left text-lg font-medium hover:text-[#FFD3AE]"
                      aria-expanded={expanded}
                      aria-controls={answerId}
                      onClick={() => setOpen(expanded ? null : i)}
                    >
                      {question}
                      <Plus
                        aria-hidden="true"
                        className={`shrink-0 text-[#FFD3AE] transition-transform ${expanded ? "rotate-45" : ""}`}
                      />
                    </button>
                  </h3>
                  <div id={answerId} hidden={!expanded} className="pb-6 leading-relaxed text-[#A9C0BB]">
                    {answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
