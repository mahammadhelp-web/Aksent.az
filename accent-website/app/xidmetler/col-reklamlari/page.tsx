import { services, SERVICE_PORTFOLIO_MAP } from '@/data/services';
import ServiceDetailTemplate from '@/components/templates/ServiceDetailTemplate';
import { Metadata } from 'next';
import { PortfolioItem } from '@/components/ui/ProjectModal';
// @ts-ignore
import portfolioData from "@/data/portfolio-generated.json";

const SLUG = 'col-reklamlari';
const service = services.find(s => s.slug === SLUG);

// Server-side filtering logic
const getHomeSelectedWorks = (): PortfolioItem[] => {
    const allProjects = (portfolioData as unknown) as PortfolioItem[];
    const targetIds = [34, 43, 119];
    const selected = allProjects.filter(p => targetIds.includes(p.id));
    return targetIds.map(id => selected.find(p => p.id === id)).filter(Boolean) as PortfolioItem[];
};

export const metadata: Metadata = {
    title: `${service?.name || 'Çöl reklamları'} Bakı`,
    description: service?.description || 'Çöl reklamları, billboard və işıqlı reklam panelləri Bakıda.',
    alternates: {
        canonical: `/xidmetler/${SLUG}`,
    },
};

export default function Page() {
    const selectedWorks = getHomeSelectedWorks();
    return <ServiceDetailTemplate service={service} selectedWorks={selectedWorks} />;
}
