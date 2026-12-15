import { TECHNOLOGY_SERVICES } from "@/components/TechnologyServices/technology-services-content";
import { TechnologyServiceCard } from "@/components/TechnologyServices/TechnologyServiceCard";

/**
 * Figma layout: 4 cards on row 1, 3 on row 2 (left-aligned).
 * Full content width so the grid lines up with the section rail.
 */
export function TechnologyServicesGrid() {
  return (
    <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4 xl:gap-6">
      {TECHNOLOGY_SERVICES.map((service, index) => (
        <li key={service.id} className="min-w-0 self-stretch">
          <TechnologyServiceCard service={service} index={index} />
        </li>
      ))}
    </ul>
  );
}
