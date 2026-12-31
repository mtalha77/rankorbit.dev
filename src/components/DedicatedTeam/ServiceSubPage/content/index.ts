import type { ServiceSubPageContent, ServiceSubPageSlug } from "../types";
import { aiMvpDevelopmentContent } from "./ai-mvp-development";
import { healthcareSoftwareDevelopmentContent } from "./healthcare-software-development";
import { hireFullStackDevelopersContent } from "./hire-full-stack-developers";
import { hireReactDevelopersContent } from "./hire-react-developers";
import { nextJsDevelopmentContent } from "./next-js-development";
import { nodeJsDevelopmentContent } from "./node-js-development";
import { pythonDevelopmentContent } from "./python-development";
import { reactDevelopmentContent } from "./react-development";
import { reactNativeDevelopmentContent } from "./react-native-development";
import { telehealthAppDevelopmentContent } from "./telehealth-app-development";

export const SERVICE_SUBPAGE_CONTENT: Record<
  ServiceSubPageSlug,
  ServiceSubPageContent
> = {
  "hire-react-developers": hireReactDevelopersContent,
  "hire-full-stack-developers": hireFullStackDevelopersContent,
  "next-js-development": nextJsDevelopmentContent,
  "react-development": reactDevelopmentContent,
  "node-js-development": nodeJsDevelopmentContent,
  "react-native-development": reactNativeDevelopmentContent,
  "python-development": pythonDevelopmentContent,
  "healthcare-software-development": healthcareSoftwareDevelopmentContent,
  "telehealth-app-development": telehealthAppDevelopmentContent,
  "ai-mvp-development": aiMvpDevelopmentContent,
};

export const SERVICE_SUBPAGE_SLUGS = Object.keys(
  SERVICE_SUBPAGE_CONTENT,
) as ServiceSubPageSlug[];

export function getServiceSubPageContent(
  slug: ServiceSubPageSlug,
): ServiceSubPageContent {
  return SERVICE_SUBPAGE_CONTENT[slug];
}
