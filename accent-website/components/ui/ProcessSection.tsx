import React from "react";

const steps = [
  {
    number: "01.",
    title: "Heading",
    subtitle: "Subtext",
  },
  {
    number: "02.",
    title: "Heading",
    subtitle: "Subtext",
  },
  {
    number: "03.",
    title: "Heading",
    subtitle: "Subtext",
  },
  {
    number: "04.",
    title: "Heading",
    subtitle: "Subtext",
  },
];

const ProcessSection: React.FC = () => {
  return (
    <section className="w-full mx-auto max-w-[1660px] px-2 lg:px-4 mt-16 md:mt-24 lg:mt-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Left content */}
        <div className="max-w-xl space-y-6">
          <span className="inline-flex items-center text-p-xtiny md:text-p-small uppercase tracking-[0.16em] text-muted-foreground">
            İş prosesimiz
          </span>

          <h2 className="text-h3 md:text-h2 font-semibold leading-tight text-foreground">
            Lorem ipsum dolor sit amet consectetur. Lectus ut pulvinar nisl
            ultrices nec mattis cursus integer.
          </h2>

          <p className="text-p-small md:text-p-med text-muted-foreground max-w-md">
            Lorem ipsum dolor sit amet consectetur. Vitae pharetra dui sit nec
            egestas sagittis vulputate lobortis.
          </p>

          <a
            href="#process"
            className="inline-flex items-center gap-2 rounded-full border border-foreground px-4 py-2 text-p-small font-medium hover:bg-foreground hover:text-background transition-colors"
          >
            <span>Oxu</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-current text-[11px]">
              ↑
            </span>
          </a>
        </div>

        {/* Right steps list */}
        <div className="space-y-3 md:space-y-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex items-center justify-between rounded-2xl border border-border bg-background px-5 md:px-6 py-4 md:py-5 shadow-[0_0_0_1px_rgba(0,0,0,0.02)]"
            >
              <div className="flex items-center gap-4 md:gap-6">
                <span className="text-p-small md:text-p-med text-muted-foreground">
                  {step.number}
                </span>
                <div className="flex flex-col">
                  <span className="text-p-med md:text-p-large font-medium text-foreground">
                    {step.title}
                  </span>
                  <span className="text-p-xtiny md:text-p-small text-muted-foreground">
                    {step.subtitle}
                  </span>
                </div>
              </div>

              <span className="hidden md:inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-[11px] text-muted-foreground">
                ↑
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
