import React from "react";
import LabeledIconButton from "../ui/LabeledIconButton";

const FooterSection: React.FC = () => {
  const whatsappHref = "https://wa.me/994554444000";
  return (
    <footer className="w-full bg-black text-white mt-20 md:mt-28">
      {/* Top contact block */}
      <section className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 pt-10 md:pt-14 lg:pt-16">
        <div className="rounded-3xl border border-border bg-background text-foreground px-5 md:px-10 lg:px-14 py-10 md:py-14 lg:py-16 flex flex-col gap-10 md:gap-12">
          <h2 className="text-h3 md:text-h1 font-semibold leading-tight max-w-3xl">
            Let’s Work Together.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 md:gap-12 items-start">
            {/* Left: contact details */}
            <div className="space-y-8">
              <div className="space-y-4 max-w-md">
                <p className="text-p-large text-black-light">
                  Bir ideyanız var, amma necə reallaşdıracağınızı bilmirsiniz? Bizimlə əlaqə saxlayın, brendiniz üçün ən uyğun vizual həlləri birlikdə planlayaq. Zəng edin və ya mesaj yazın, komandamız sizə təklif və məsləhətlərlə dəstək olacaq.
                </p>

                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <LabeledIconButton
                    size="S"
                    variant="black"
                    withArrow
                    className="border-foreground text-p-small px-4 py-2"
                  >
                    Zəng et
                  </LabeledIconButton>
                </a>
              </div>

              <div className="space-y-5 border-t border-border pt-6">
                <div className="flex items-start gap-3 text-p-small md:text-p-med">
                  <span className="mt-0.5">📍</span>
                  <span>Arif Heydərov 36A, Baku, Azerbaijan</span>
                </div>
                <div className="flex items-start gap-3 text-p-small md:text-p-med">
                  <span className="mt-0.5">📞</span>
                  <span>
                    +994 55 444 40 00
                  </span>
                </div>
                <div className="flex items-start gap-3 text-p-small md:text-p-med">
                  <span className="mt-0.5">✉️</span>
                  <span>info@aksent.az</span>
                </div>

                <div className="flex items-center gap-4 pt-2 text-p-small">
                  <button className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-xs">
                    f
                  </button>
                  <button className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-xs">
                    X
                  </button>
                  <button className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-xs">
                    in
                  </button>
                  <button className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-xs">
                    ig
                  </button>
                </div>
              </div>
            </div>

            {/* Right: image placeholder */}
            <div className="h-[220px] md:h-[260px] lg:h-[280px] rounded-2xl bg-gray-300 flex items-end px-6 pb-5 text-cream text-p-small">
              Aksent Design Group®
            </div>
          </div>
        </div>
      </section>

      {/* Main footer area */}
      <section className="mt-12 md:mt-16 border-t border-white/10">
        <div className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 py-10 md:py-14 lg:py-16 space-y-10 md:space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <div className="space-y-4 max-w-sm">
              <div className="text-p-large font-medium">Logo</div>
              <p className="text-p-small md:text-p-med text-cream/70">
                25 illik təcrübəmizlə brendinizin vizual ehtiyaclarını ən yüksək səviyyədə qarşılayırıq.
              </p>
            </div>

            <div className="space-y-4 text-p-small md:text-p-med">
              <div className="flex items-start gap-3">
                <span className="mt-0.5">📍</span>
                <span>Arif Heydərov 36A, Baku, Azerbaijan</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5">📞</span>
                <span>
                  +994 55 444 40 00
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5">✉️</span>
                <span>info@aksent.az</span>
              </div>

              <div className="flex items-center gap-4 pt-2 text-p-small">
                <button className="h-8 w-8 rounded-full border border-cream/40 flex items-center justify-center text-[11px]">
                  f
                </button>
                <button className="h-8 w-8 rounded-full border border-cream/40 flex items-center justify-center text-[11px]">
                  X
                </button>
                <button className="h-8 w-8 rounded-full border border-cream/40 flex items-center justify-center text-[11px]">
                  in
                </button>
                <button className="h-8 w-8 rounded-full border border-cream/40 flex items-center justify-center text-[11px]">
                  ig
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 border-t border-white/10 pt-8 md:pt-10">
            <div className="grid grid-cols-2 gap-10 text-p-small md:text-p-med text-cream/80">
              <div className="space-y-3">
                <div className="font-medium text-cream">Pages</div>
                <ul className="space-y-1">
                  <li>Haqqımızda</li>
                  <li>Xidmətlər</li>
                  <li>Layihələr</li>
                  <li>Blog</li>
                  <li>Əlaqə</li>
                </ul>
              </div>
              <div className="space-y-3">
                <div className="font-medium text-cream">Legal</div>
                <ul className="space-y-1">
                  <li>Privacy Policy.</li>
                  <li>Terms & Conditions.</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-4 items-start md:items-end text-p-small md:text-p-med text-cream/80">
              <span>© 2025 All rights reserved.</span>
            </div>
          </div>

          <div className="pt-4 text-h3 md:text-h1 font-semibold">
            Aksent Design Group
          </div>
        </div>
      </section>
    </footer>
  );
};

export default FooterSection;
