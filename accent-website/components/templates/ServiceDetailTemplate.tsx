import { notFound } from 'next/navigation';
import { Service } from '@/data/services';
import ServiceDetailHero from "@/components/sections/Services/ServiceDetailHero";
import FooterSection from "@/components/layouts/FooterSection";
import ServiceDetailAboutSection from "@/components/sections/Services/ServiceDetailAboutSection";
import ServiceDetailFeaturesSection from "@/components/sections/Services/ServiceDetailFeaturesSection";
import SelectedWorksSection from "@/components/sections/SelectedWorksSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ServiceDetailFAQSection from "@/components/sections/Services/ServiceDetailFAQSection";
import Header from "@/components/layouts/Header";

import { PortfolioItem } from '../ui/ProjectModal';

interface ServiceDetailTemplateProps {
    service: Service | undefined;
    selectedWorks?: PortfolioItem[];
}

export default function ServiceDetailTemplate({ service, selectedWorks = [] }: ServiceDetailTemplateProps) {
    if (!service) {
        notFound();
    }

    // Ensure image path is correct
    const serviceWithCorrectedImage = {
        ...service,
        imageSrc: (service.imageSrc.startsWith('/') || service.imageSrc.startsWith('http'))
            ? service.imageSrc
            : `/${service.imageSrc}`
    };

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://accnet.az";

    // Service Schema
    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": service.name,
        "provider": {
            "@type": "LocalBusiness",
            "name": "Aksent Reklam",
            "@id": `${siteUrl}/#localbusiness`
        },
        "areaServed": {
            "@type": "City",
            "name": "Baku"
        },
        "description": service.description
    };

    // FAQPage Schema (if FAQs exist)
    const faqSchema = service.faqs && service.faqs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": service.faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    } : null;

    return (
        <main className="min-h-screen bg-background text-foreground flex flex-col items-center">
            <div className="w-full">
                <Header />
            </div>

            {/* Hero Section */}
            <ServiceDetailHero service={serviceWithCorrectedImage} />

            {/* About Section */}
            <ServiceDetailAboutSection service={serviceWithCorrectedImage} />

            {/* Features Section */}
            <ServiceDetailFeaturesSection service={serviceWithCorrectedImage} />

            {/* Why Us Section (now Process-based) */}
            <ProcessSection
                sectionTitle="Niyə biz"
                title={`${service.name} xidmətində iş prosesimiz`}
                description="Hər bir layihəyə fərdi yanaşırıq və ən yüksək keyfiyyətli xidməti təqdim etmək üçün aşağıdakı addımları izləyirik."
                ctaLabel="Ətraflı məlumat alın"
                steps={service.processSteps}
            />

            {/* Selected Works */}
            <SelectedWorksSection projects={selectedWorks} />

            {/* FAQ Section */}
            {service.faqs && service.faqs.length > 0 && (
                <ServiceDetailFAQSection service={serviceWithCorrectedImage} />
            )}

            {/* Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}

            <FooterSection />
        </main>
    );
}
