import {
  Accessibility,
  AppWindow,
  ArrowLeftRight,
  Boxes,
  Brain,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cloud,
  CloudCog,
  Code2,
  Compass,
  Component,
  Database,
  Flag,
  FormInput,
  Gauge,
  GitBranch,
  Globe,
  Handshake,
  HardDrive,
  KeyRound,
  Layers,
  LayoutDashboard,
  LineChart,
  ListChecks,
  MessageSquare,
  MonitorSmartphone,
  Network,
  Package,
  Palette,
  Puzzle,
  Radar,
  RefreshCw,
  Rocket,
  Search,
  Server,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Target,
  TestTube2,
  Users,
  Wallet,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

type IconRule = { match: RegExp; icon: LucideIcon };

function resolveIcon(
  title: string,
  rules: readonly IconRule[],
  fallback: LucideIcon,
): LucideIcon {
  const found = rules.find((rule) => rule.match.test(title));
  return found?.icon ?? fallback;
}

/** Features / capabilities cards (subpages). */
const FEATURE_RULES: readonly IconRule[] = [
  { match: /component|design system/i, icon: Component },
  { match: /state and data|data modell|data and forms/i, icon: Database },
  { match: /typescript|language and build|framework|runtime/i, icon: Code2 },
  { match: /test/i, icon: TestTube2 },
  { match: /accessibility|seo/i, icon: Accessibility },
  { match: /legacy|migration|modernisation|modernization|upgrade/i, icon: RefreshCw },
  { match: /api design|rest|graphql|high-performance api/i, icon: Network },
  { match: /auth/i, icon: KeyRound },
  { match: /responsive|interface|ui and styling|single-page|progressive web/i, icon: MonitorSmartphone },
  { match: /cloud deploy|hosting|infrastructure|storage and cloud/i, icon: Cloud },
  { match: /monitor|support|operations/i, icon: Radar },
  { match: /marketing|content site|content and commerce/i, icon: Globe },
  { match: /saas|web application|web platform|portal/i, icon: AppWindow },
  { match: /e-commerce|storefront|commerce/i, icon: ShoppingCart },
  { match: /multilingual|locale/i, icon: Globe },
  { match: /performance audit|performance/i, icon: Gauge },
  { match: /admin dashboard|dashboard/i, icon: LayoutDashboard },
  { match: /real-time/i, icon: Zap },
  { match: /form|workflow/i, icon: FormInput },
  { match: /microservice|queue|orchestrat|messaging/i, icon: Workflow },
  { match: /third-party|integration/i, icon: Puzzle },
  { match: /serverless/i, icon: CloudCog },
  { match: /offline/i, icon: HardDrive },
  { match: /push notification|notification/i, icon: MessageSquare },
  { match: /payment|subscription/i, icon: Wallet },
  { match: /device|hardware|native service/i, icon: Smartphone },
  { match: /app store|release pipeline|delivery|release/i, icon: Store },
  { match: /data pipeline|scraping|ingestion/i, icon: LineChart },
  { match: /machine learning|ml\b|ai\b/i, icon: Brain },
  { match: /process automation|automation/i, icon: Settings2 },
  { match: /navigation/i, icon: Compass },
  { match: /quality/i, icon: CheckCircle2 },
  { match: /core|frontend|app framework/i, icon: Code2 },
  { match: /backend|web and api|interfaces/i, icon: Server },
  { match: /data\b/i, icon: Database },
  { match: /mobile/i, icon: Smartphone },
];

/** Technology group headers. */
const TECH_GROUP_RULES: readonly IconRule[] = [
  { match: /frontend|core|language|framework|app framework|runtime/i, icon: Code2 },
  { match: /backend|web and api|interfaces/i, icon: Server },
  { match: /mobile|native|navigation/i, icon: Smartphone },
  { match: /cloud|devops|hosting|infrastructure|storage|operations|delivery|release/i, icon: CloudCog },
  { match: /state|data|messaging|auth|forms|ml\b/i, icon: Database },
  { match: /quality|test/i, icon: TestTube2 },
  { match: /content|commerce|ui and styling/i, icon: Palette },
  { match: /orchestrat|queue/i, icon: Workflow },
];

/** Engagement / services cards. */
const ENGAGEMENT_RULES: readonly IconRule[] = [
  { match: /single embedded|embedded (developer|engineer|specialist)/i, icon: Users },
  { match: /frontend pod|product pod|backend squad|python product|mobile product|data and ml pod|dedicated .+ pod|dedicated next/i, icon: Layers },
  { match: /project-based|mvp build|full product|app launch|fixed/i, icon: Rocket },
  { match: /staff augmentation|team extension/i, icon: ArrowLeftRight },
  { match: /migration sprint|migration/i, icon: RefreshCw },
  { match: /performance retainer|optimisation|optimization|maintenance/i, icon: Gauge },
  { match: /audit|architecture review|rescue/i, icon: ClipboardCheck },
  { match: /native module/i, icon: Puzzle },
  { match: /product discovery|scoping/i, icon: Search },
  { match: /ux and ui|design/i, icon: Palette },
  { match: /web application/i, icon: AppWindow },
  { match: /mobile app/i, icon: Smartphone },
  { match: /saas|platform build/i, icon: Boxes },
  { match: /ai and integration|integration/i, icon: Sparkles },
];

/** Benefits / why-us style cards. */
const WHY_RULES: readonly IconRule[] = [
  { match: /cost|cheaper|lower upfront|headcount/i, icon: Wallet },
  { match: /faster|time to market|speed|hiring cycle|prototyping|iteration|rapid/i, icon: Zap },
  { match: /feedback|user|measured outcome/i, icon: MessageSquare },
  { match: /scalable|foundation|built to scale|architecture|cloud-native/i, icon: GitBranch },
  { match: /priorit|clear priorit/i, icon: ListChecks },
  { match: /ownership|hand over|end-to-end|continuity|shared accountability/i, icon: Handshake },
  { match: /senior|bench|verified|oversight|talent pool|ecosystem|community/i, icon: Star },
  { match: /product ownership|product-minded|judgement|judgment/i, icon: Target },
  { match: /transparent|communication|delivery|honest/i, icon: MessageSquare },
  { match: /flexible|commitment|engagement/i, icon: ArrowLeftRight },
  { match: /performance|concurrency|instant/i, icon: Gauge },
  { match: /design system|reusable|component/i, icon: Component },
  { match: /risk|resilient|coverage|discipline|standards|testability/i, icon: ShieldCheck },
  { match: /seo|search|organic/i, icon: Search },
  { match: /long-term|partnership|continuity/i, icon: Handshake },
  { match: /device|native feel|native when/i, icon: Smartphone },
  { match: /ai\b|ml\b|data fluency|data leadership/i, icon: Brain },
  { match: /simplicity|maintainable|pragmatic/i, icon: CheckCircle2 },
  { match: /production experience|production/i, icon: Rocket },
  { match: /cache|hosting cost|vendor/i, icon: Cloud },
  { match: /handoff|shared language|one codebase|web synergy|simultaneous/i, icon: Layers },
  { match: /automation/i, icon: Settings2 },
  { match: /real-time ready|real-time/i, icon: Zap },
  { match: /future-proof|rich ecosystem|strong ecosystem|broad/i, icon: Globe },
  { match: /responsive by design/i, icon: MonitorSmartphone },
];

/** Pricing model cards. */
const PRICING_RULES: readonly IconRule[] = [
  { match: /monthly|retainer|dedicated monthly|dedicated (team|squad|mobile)/i, icon: Calendar },
  { match: /time and materials|hourly|phased|flexible/i, icon: Clock },
  { match: /fixed|milestone|project|sprint|launch|proof of concept|audit package|review and advisory/i, icon: Flag },
  { match: /optimisation|optimization|maintenance/i, icon: Gauge },
];

export function featureCardIcon(title: string): LucideIcon {
  return resolveIcon(title, FEATURE_RULES, Package);
}

export function techGroupIcon(title: string): LucideIcon {
  return resolveIcon(title, TECH_GROUP_RULES, Code2);
}

export function engagementCardIcon(title: string): LucideIcon {
  return resolveIcon(title, ENGAGEMENT_RULES, Users);
}

export function whyCardIcon(title: string): LucideIcon {
  return resolveIcon(title, WHY_RULES, Sparkles);
}

export function pricingCardIcon(title: string): LucideIcon {
  return resolveIcon(title, PRICING_RULES, Calendar);
}
