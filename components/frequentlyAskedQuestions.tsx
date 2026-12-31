// Audience-specific FAQ data and accordions.
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

// ==================== FAQ DATA ====================
// Add, remove or edit question/answer pairs in the appropriate category.
type Question = { question: string; answer: string; bullets?: string[] };
type Category = "creators" | "realEstate";

const categories: { id: Category; label: string }[] = [
  { id: "creators", label: "For Content Creators" },
  { id: "realEstate", label: "For Real Estate" },
];

// Shared milestone policy keeps the payment terms identical in both FAQ tabs.
const paymentTerms: Question = {
  question: "What are our payment terms?",
  answer: "We typically follow a three-stage milestone payment structure:",
  bullets: [
    "One-third before starting the project.",
    "One-third when the project is halfway complete.",
    "The remaining one-third upon project completion.",
  ],
};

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
    paymentTerms,
    {
      question: "How do we price our projects?",
      answer: "Our pricing depends on the project's scope, complexity, visual style and delivery timeline. We provide a custom quote after reviewing the project requirements.",
    },
  ],

  // Real estate FAQs: project requirements, visual services and studio policies.
  realEstate: [
    {
      question: "Can we use existing drone footage?",
      answer: "Yes. We can enhance existing drone footage with animated property boundaries, location markers, labels, nearby landmarks and motion graphics.",
    },
    {
      question: "Can we create animations without drone footage?",
      answer: "Absolutely! We use Google Earth Studio and map animation tools to create cinematic property and location visualizations without requiring drone footage.",
    },
    {
      question: "What do we need to get started?",
      answer: "We require the property address or Google Maps pin, available footage or images, property boundaries, key locations to highlight and any preferred visual references.",
    },
    {
      question: "How accurate are our property boundaries?",
      answer: "We use the supplied property maps, parcel outlines and boundary references to create accurate visual representations. Our boundary overlays are intended for marketing purposes and are not a substitute for an official land survey.",
    },
    {
      question: "What is our typical turnaround time?",
      answer: "Turnaround time depends on the project's complexity, footage availability and animation requirements. We confirm an estimated delivery schedule before starting.",
    },
    {
      question: "Can we combine map animations with drone footage?",
      answer: "Yes. We can seamlessly combine animated maps and drone footage to showcase property boundaries, surrounding locations and geographical context.",
    },
    {
      question: "Can we highlight nearby amenities and landmarks?",
      answer: "Absolutely! We can highlight highways, schools, hospitals, airports, shopping centers and other relevant points of interest surrounding the property.",
    },
    {
      question: "What is our revision policy?",
      answer: "We offer three free rounds of revisions per project within the agreed scope. Additional revisions or changes requested after final delivery can be accommodated at an hourly rate or through a custom revision package.",
    },
    {
      question: "How do we deliver the final files?",
      answer: "We deliver final files through Google Drive in the agreed resolution, aspect ratio and file format. Alternative file-sharing platforms can also be arranged if preferred.",
    },
    {
      question: "Can we provide editable project files?",
      answer: "Yes. Editable project files can be provided upon request for an additional charge. Please let us know before we begin the project.",
    },
    {
      question: "What payment methods do we accept?",
      answer: "We accept payments through PayPal and Payoneer.",
    },
    paymentTerms,
    {
      question: "How do we price real estate animations?",
      answer: "Our pricing depends on the project's complexity, animation style, duration and available footage. We provide a custom quote after reviewing the project requirements.",
    },
    {
      question: "What types of properties do we work with?",
      answer: "We create animations for residential properties, luxury homes, vacant land, commercial properties and property developments.",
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
            {questions[category].map(({ question, answer, bullets }, i) => {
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
                    {bullets?.length ? (
                      <>
                        <p>{answer}</p>
                        {/* Use semantic list markup for answers with separate steps. */}
                        <ul className="mt-3 list-disc space-y-1 pl-6">
                          {bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </>
                    ) : answer}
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
