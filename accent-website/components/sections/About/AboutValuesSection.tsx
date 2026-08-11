import React from "react";
import LabeledIconButton from "../../ui/LabeledIconButton";
import SectionTitle from "../../ui/SectionTitle";
import ValueCard, { ValueCardVariant } from "../../ui/ValueCard";

interface ValueItem {
  id: string;
  title: string;
  description: string;
  subtext: string;
  variant: ValueCardVariant;
  imageSrc: string;
}

const values: ValueItem[] = [
  {
    id: "001",
    title: "Keyfiyyət və Dəqiqlik",
    description:
      "İstər kiçik çap işi, istərsə də iri həcmli çöl reklamı olsun – hər bir layihədə ən yüksək keyfiyyət standartlarını tətbiq edirik.",
    subtext:
      "Müasir avadanlıqlarımız və təcrübəli briqadamız sayəsində istehsalat prosesinin hər bir mərhələsinə tam nəzarət edir, işləri vəd olunan vaxtda təhvil veririk.",
    variant: "light",
    imageSrc: '/about/values/quality.webp',
  },
  {
    id: "002",
    title: "Yaradıcı Reklam Həlləri",
    description:
      "Brendinizin vizual dilini müasir reklam trendləri ilə birləşdirərək, yadda qalan dizaynlar hazırlayırıq.",
    subtext:
      "Dizayn komandamız brendinqin bütün sahələrində – loqo dizaynından tutmuş, monitorlar üçün rəqəmsal kontentə qədər hər bir detalın estetik və effektiv olmasını təmin edir.",
    variant: "orange",
    imageSrc: '/about/values/creative.webp',
  },
  {
    id: "003",
    title: "Kompleks Xidmət",
    description:
      "Reklam ehtiyaclarınızın hamısını (dizayn, çap, quraşdırma, monitorinq) bir ünvanda həll edərək vaxtınıza qənaət edirsiniz.",
    subtext:
      "Müxtəlif podratçılarla işləmək məcburiyyətini aradan qaldıraraq, brendinizin vizual vəhdətini qoruyur və bütün prosesi peşəkar komandamıza həvalə edirsiniz.",
    variant: "dark",
    imageSrc: '/about/values/comprehensive.webp',
  },
];

const AboutValuesSection: React.FC = () => {
  const whatsappHref = "https://wa.me/994559770080";
  return (
    <section className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px]">
      {/* Top text row */}
      {/* <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-10 mb-10 md:mb-12 lg:mb-14">
        <p className="max-w-lg text-p-med md:text-p-large text-black">
          Lorem ipsum dolor sit amet consectetur. Dignissim adipiscing aliquam
          etiam ut imperdiet massa, id turpis netus urna ligula est aliquam sed
          sagittis.
        </p>

        <div className="flex items-start justify-between gap-4 w-full md:w-auto">
          <p className="max-w-sm text-p-small md:text-p-med text-black-light">
            Lorem ipsum dolor sit amet consectetur. Vitae pharetra duis nec
            pharetra eu.
          </p>

          <a href="#values">
            <LabeledIconButton
              size="S"
              variant="black"
              withArrow
              className="border-foreground text-p-small px-4 py-2 whitespace-nowrap"
            >
              Əlaqə
            </LabeledIconButton>
          </a>
        </div>
      </div> */}
      {/* Top row: label + title on the left, description + button on the right */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-10 pb-16">
        <div className="flex flex-col gap-4 w-full">
          <SectionTitle>Dəyərlərimiz</SectionTitle>

          <div className="w-full flex flex-col lg:flex-row justify-between gap-4">
            <h2 className="text-h4 md:text-h2 font-semibold text-black lg:max-w-[60%]">
              Hər bir reklam layihəsinə strateji yanaşma.
            </h2>
            <div className="flex flex-col items-start lg:items-end gap-4 max-w-lg text-right lg:text-right lg:ml-auto">
              <p className="text-p-large text-black-light text-left lg:text-right">
                Bizim üçün reklam sadəcə görüntü deyil, brendinizi hədəf kütlənizə tanıdan bir vasitədir. Peşəkar yanaşma və innovativ həllərimizlə bu vasitəni ən effektiv hala gətiririk.
              </p>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <LabeledIconButton
                  size="M"
                  variant="black"
                  withArrow
                >
                  Əlaqə
                </LabeledIconButton>
              </a>
            </div>
          </div>
        </div>


      </div>

      {/* Value cards */}
      <div className="space-y-2 relative">
        {values.map((item, index) => (
          <ValueCard
            key={item.id}
            id={item.id}
            title={item.title}
            description={item.description}
            subtext={item.subtext}
            imageSrc={item.imageSrc}
            variant={item.variant}
            className={`sticky top-24 ${index === 0 ? "" : "mt-6"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default AboutValuesSection;
