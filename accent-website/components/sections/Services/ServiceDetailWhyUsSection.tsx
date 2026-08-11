import React from "react";
import LabeledIconButton from "../../ui/LabeledIconButton";
import SectionTitle from "../../ui/SectionTitle";
import { Service } from "@/data/services";

interface ServiceDetailWhyUsSectionProps {
  service: Service;
}

const benefits = [
  {
    title: "Dərin Təcrübə",
    subtitle: "13 ildən artıq sektor təcrübəsi",
    body: "İllər ərzində qazandığımız təcrübə ilə brendinizin ehtiyaclarını ən doğru şəkildə analiz edir və effektiv həllər təqdim edirik.",
  },
  {
    title: "Texnoloji Üstünlük",
    subtitle: "Ən son istehsalat texnologiyaları",
    body: "İstehsalat prosesində ən müasir çap avadanlıqları və innovativ rəqəmsal sistemlərdən istifadə edərək qüsursuz nəticəyə zəmanət veririk.",
  },
  {
    title: "Fərdi Yanaşma",
    subtitle: "Brendinizə özəl kreativ həllər",
    body: "Hər bir layihəni şablonlardan uzaq, brendinizin xarakterinə, hədəf kütləsinə və bazar mövqeyinə uyğun olaraq xüsusi planlayırıq.",
  },
  {
    title: "Vahid Məkan Həlli",
    subtitle: "Dizayndan quraşdırmaya qədər",
    body: "Bütün reklam və brendinq proseslərini bir ünvanda cəmləyərək həm vaxtınıza qənaət edir, həm də vizual vəhdəti qoruyuruq.",
  },
];

const ServiceDetailWhyUsSection: React.FC<ServiceDetailWhyUsSectionProps> = ({ service }) => {
  const whatsappHref = "https://wa.me/994559770080";
  return (
    <section className="w-full mx-auto max-w-[1660px] pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px] px-4 md:px-6 lg:px-16">
      {/* Top row: text + button */}

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-10 pb-8 md:pb-12 pb-16">
        <div className="flex flex-col gap-4 w-full">
          <SectionTitle>Niyə biz</SectionTitle>

          <div className="w-full flex flex-col lg:flex-row justify-between gap-4">
            <h2 className="text-h3 md:text-h2 font-semibold text-black lg:max-w-[60%]">
              {service.name} xidməti üçün niyə bizi seçməlisiniz?
            </h2>
            <div className="flex flex-col items-start lg:items-end gap-4 max-w-lg text-right lg:text-right lg:ml-auto">
              <p className="text-p-small md:text-p-med text-muted-foreground text-left lg:text-right">
                {service.name} sahəsində peşəkar komandamızla yüksək keyfiyyətli xidmət təqdim edirik.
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


      {/* Center visual + 2x2 benefits, şəkilə uyğun layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
        {/* Left benefits (üst və alt) */}
        <div className="flex flex-col gap-10 md:gap-12 text-black">
          {benefits.slice(0, 2).map((item) => (
            <div key={item.title} className="space-y-2 max-w-sm">
              <h3 className="text-p-large md:text-h6 font-semibold">
                {item.title}
              </h3>
              <p className="text-p-small font-medium">{item.subtitle}</p>
              <p className="text-p-small md:text-p-med text-black-light">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Space for visual if needed, currently just empty or third column for layout */}
        <div className="hidden lg:block" />

        {/* Sağ benefits (üst və alt) */}
        <div className="flex flex-col gap-10 md:gap-12 text-black">
          {benefits.slice(2).map((item) => (
            <div key={item.title} className="space-y-2 max-w-sm">
              <h3 className="text-p-large md:text-h6 font-semibold">
                {item.title}
              </h3>
              <p className="text-p-small font-medium">{item.subtitle}</p>
              <p className="text-p-small md:text-p-med text-black-light">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailWhyUsSection;
