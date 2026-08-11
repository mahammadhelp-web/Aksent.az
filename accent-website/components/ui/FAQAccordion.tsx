'use client';

import React, { useState } from 'react';

interface FAQ {
  id: string | number;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggle = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="space-y-4 md:space-y-5">
      {faqs.map((faq, index) => {
        const isOpen = openIndexes.includes(index);

        return (
          <div
            key={faq.id || index}
            className={`rounded-2xl border transition-all duration-500 ease-out group ${isOpen
                ? 'bg-white border-orange shadow-xl'
                : 'bg-white border-border hover:border-orange/40 hover:shadow-lg'
              }`}
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              className="w-full text-left px-6 py-6 md:px-8 md:py-8 flex items-start gap-6 transition-all duration-500"
            >
              <div className="flex-1">
                <h3 className={`text-p-large md:text-h6 font-bold leading-tight transition-colors duration-500 ${isOpen ? 'text-orange' : 'text-black group-hover:text-orange'
                  }`}>
                  {faq.question}
                </h3>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
                    }`}
                >
                  <p className="text-p-small md:text-p-med text-black-light leading-relaxed max-w-2xl">
                    {faq.answer}
                  </p>
                </div>
              </div>

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isOpen
                    ? 'bg-orange border-orange text-white rotate-180'
                    : 'bg-white border-border text-black group-hover:border-orange/20 group-hover:text-orange'
                  }`}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current"
                >
                  <path
                    d="M18 9L12 15L6 9"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}
