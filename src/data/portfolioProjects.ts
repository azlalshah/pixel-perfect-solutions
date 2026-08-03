import webEcommerce from '@/assets/portfolio/web-ecommerce.jpg';
import webRealestate from '@/assets/portfolio/web-realestate.jpg';
import webSaas from '@/assets/portfolio/web-saas.jpg';
import webRestaurant from '@/assets/portfolio/web-restaurant.jpg';
import mobileHealthcare from '@/assets/portfolio/mobile-healthcare.jpg';
import mobileFitness from '@/assets/portfolio/mobile-fitness.jpg';
import mobileFooddelivery from '@/assets/portfolio/mobile-fooddelivery.jpg';
import mobileBanking from '@/assets/portfolio/mobile-banking.jpg';
import designDashboard from '@/assets/portfolio/design-dashboard.jpg';
import designSystem from '@/assets/portfolio/design-system.jpg';
import designAppui from '@/assets/portfolio/design-appui.jpg';
import marketingCampaign from '@/assets/portfolio/marketing-campaign.jpg';
import marketingSeo from '@/assets/portfolio/marketing-seo.jpg';
import marketingEmail from '@/assets/portfolio/marketing-email.jpg';
import backendApi from '@/assets/portfolio/backend-api.jpg';
import backendMicroservices from '@/assets/portfolio/backend-microservices.jpg';
import cloudPipeline from '@/assets/portfolio/cloud-pipeline.jpg';
import cloudMonitoring from '@/assets/portfolio/cloud-monitoring.jpg';
import animationExplainer from '@/assets/portfolio/animation-explainer.jpg';
import animation3dproduct from '@/assets/portfolio/animation-3dproduct.jpg';
import logoFintech from '@/assets/portfolio/logo-fintech.jpg';
import logoCafe from '@/assets/portfolio/logo-cafe.jpg';
import brandingStartup from '@/assets/portfolio/branding-startup.jpg';
import brandingGuidelines from '@/assets/portfolio/branding-guidelines.jpg';
import wordpressLawfirm from '@/assets/portfolio/wordpress-lawfirm.jpg';
import wordpressBlog from '@/assets/portfolio/wordpress-blog.jpg';
import shopifyFashion from '@/assets/portfolio/shopify-fashion.jpg';
import shopifySkincare from '@/assets/portfolio/shopify-skincare.jpg';
import wixPhotography from '@/assets/portfolio/wix-photography.jpg';
import wixWellness from '@/assets/portfolio/wix-wellness.jpg';
import webflowAgency from '@/assets/portfolio/webflow-agency.jpg';
import webflowStartup from '@/assets/portfolio/webflow-startup.jpg';
import squarespaceRestaurant from '@/assets/portfolio/squarespace-restaurant.jpg';
import squarespaceHotel from '@/assets/portfolio/squarespace-hotel.jpg';
import templatesBusiness from '@/assets/portfolio/templates-business.jpg';
import templatesLanding from '@/assets/portfolio/templates-landing.jpg';
import ebookBusiness from '@/assets/portfolio/ebook-business.jpg';
import ebookLayout from '@/assets/portfolio/ebook-layout.jpg';

export interface PortfolioProject {
  id: number;
  title: string;
  category: string;
  categoryLabel: string;
  description: string;
  tech: string[];
  image: string;
  color: string;
  results?: string[];
}

export const portfolioCategories = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Development' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'design', label: 'UI/UX Design' },
  { id: 'marketing', label: 'Digital Marketing' },
  { id: 'animation', label: 'Video Animation' },
  { id: 'logo', label: 'Logo Design' },
  { id: 'branding', label: 'Branding' },
  { id: 'backend', label: 'Backend' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'wordpress', label: 'WordPress' },
  { id: 'shopify', label: 'Shopify' },
  { id: 'wix', label: 'Wix' },
  { id: 'webflow', label: 'Webflow' },
  { id: 'squarespace', label: 'Squarespace' },
  { id: 'templates', label: 'Templates' },
  { id: 'ebook', label: 'Ebook Design' },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'web',
    categoryLabel: 'Web Development',
    description: 'A full-featured e-commerce platform with payment integration, inventory management, and an analytics dashboard.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: webEcommerce,
    color: 'from-purple-500 to-pink-500',
    results: ['+180% conversion rate', '2.1s average load time', '50k monthly orders'],
  },
  {
    id: 2,
    title: 'Real Estate Portal',
    category: 'web',
    categoryLabel: 'Web Development',
    description: 'Property listing platform with map search, virtual tours, mortgage calculator, and an agent portal.',
    tech: ['Next.js', 'PostgreSQL', 'Mapbox'],
    image: webRealestate,
    color: 'from-indigo-500 to-purple-500',
    results: ['12k listings indexed', '+240% organic traffic', '4.9 agent rating'],
  },
  {
    id: 3,
    title: 'SaaS Analytics Web App',
    category: 'web',
    categoryLabel: 'Web Development',
    description: 'Multi-tenant SaaS application with subscription billing, role-based access, and real-time reporting.',
    tech: ['React', 'TypeScript', 'Supabase', 'Stripe'],
    image: webSaas,
    color: 'from-blue-500 to-cyan-500',
    results: ['99.98% uptime', '8k active teams', '-35% churn'],
  },
  {
    id: 4,
    title: 'Restaurant Booking System',
    category: 'web',
    categoryLabel: 'Web Development',
    description: 'Online reservation system with table management, automated customer notifications, and an admin panel.',
    tech: ['Next.js', 'PostgreSQL', 'Tailwind'],
    image: webRestaurant,
    color: 'from-orange-500 to-red-500',
    results: ['+65% bookings', '-90% no-shows', '15 locations live'],
  },
  {
    id: 5,
    title: 'Healthcare Mobile App',
    category: 'mobile',
    categoryLabel: 'Mobile Apps',
    description: 'Patient management app with appointment scheduling, health tracking, and telemedicine video calls.',
    tech: ['React Native', 'Firebase', 'Node.js'],
    image: mobileHealthcare,
    color: 'from-green-500 to-teal-500',
    results: ['120k downloads', '4.8 App Store rating', 'HIPAA compliant'],
  },
  {
    id: 6,
    title: 'Fitness Tracking App',
    category: 'mobile',
    categoryLabel: 'Mobile Apps',
    description: 'Workout planner with progress charts, wearable sync, and social challenges to keep users engaged.',
    tech: ['Flutter', 'Firebase', 'HealthKit'],
    image: mobileFitness,
    color: 'from-pink-500 to-orange-500',
    results: ['+70% retention', '1.2M workouts logged', 'Top 50 Health'],
  },
  {
    id: 7,
    title: 'Food Delivery App',
    category: 'mobile',
    categoryLabel: 'Mobile Apps',
    description: 'On-demand delivery app with live order tracking, driver routing, and in-app payments.',
    tech: ['React Native', 'Maps SDK', 'Stripe'],
    image: mobileFooddelivery,
    color: 'from-amber-500 to-red-500',
    results: ['28 min avg delivery', '300+ restaurants', '4.7 rating'],
  },
  {
    id: 8,
    title: 'Mobile Banking App',
    category: 'mobile',
    categoryLabel: 'Mobile Apps',
    description: 'Secure banking app with biometric login, instant transfers, cards management, and spend insights.',
    tech: ['Swift', 'Kotlin', 'Biometrics'],
    image: mobileBanking,
    color: 'from-blue-600 to-indigo-600',
    results: ['Bank-grade security', '+45% mobile logins', '0 fraud incidents'],
  },
  {
    id: 9,
    title: 'SaaS Dashboard Design',
    category: 'design',
    categoryLabel: 'UI/UX Design',
    description: 'Modern analytics dashboard design with data visualization patterns and dark mode support.',
    tech: ['Figma', 'Prototyping', 'User Testing'],
    image: designDashboard,
    color: 'from-blue-500 to-purple-500',
    results: ['-40% task time', '+32% feature adoption', '92 SUS score'],
  },
  {
    id: 10,
    title: 'Enterprise Design System',
    category: 'design',
    categoryLabel: 'UI/UX Design',
    description: 'Component library with tokens, accessibility guidelines, and documentation for 6 product teams.',
    tech: ['Figma', 'Design Tokens', 'Storybook'],
    image: designSystem,
    color: 'from-violet-500 to-fuchsia-500',
    results: ['120+ components', '3x faster handoff', 'WCAG AA'],
  },
  {
    id: 11,
    title: 'Mobile App UI Kit',
    category: 'design',
    categoryLabel: 'UI/UX Design',
    description: 'End-to-end app UI design from wireframes to polished high-fidelity screens and prototypes.',
    tech: ['Figma', 'Wireframes', 'Interaction Design'],
    image: designAppui,
    color: 'from-sky-500 to-blue-600',
    results: ['48 screens delivered', '2 week turnaround', '+28% signup rate'],
  },
  {
    id: 12,
    title: 'Multi-Channel Ad Campaign',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    description: 'Paid social and search campaign with creative testing, audience segmentation, and full funnel tracking.',
    tech: ['Google Ads', 'Meta Ads', 'GA4'],
    image: marketingCampaign,
    color: 'from-rose-500 to-orange-500',
    results: ['4.2x ROAS', '-38% cost per lead', '1.8M impressions'],
  },
  {
    id: 13,
    title: 'SEO Growth Program',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    description: 'Technical SEO fixes, content clusters, and link building that tripled organic visibility in 6 months.',
    tech: ['SEO', 'Content Strategy', 'Ahrefs'],
    image: marketingSeo,
    color: 'from-teal-500 to-green-500',
    results: ['+300% organic traffic', '85 keywords in top 3', '+2.4x MQLs'],
  },
  {
    id: 14,
    title: 'Email Marketing Automation',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    description: 'Lifecycle email program with segmentation, onboarding drips, and win-back automations.',
    tech: ['Klaviyo', 'Automation', 'A/B Testing'],
    image: marketingEmail,
    color: 'from-cyan-500 to-blue-500',
    results: ['46% open rate', '+22% repeat purchases', '18% of revenue'],
  },
  {
    id: 15,
    title: 'API Gateway System',
    category: 'backend',
    categoryLabel: 'Backend',
    description: 'Scalable API gateway with rate limiting, authentication, caching, and observability built in.',
    tech: ['Node.js', 'Redis', 'PostgreSQL', 'Docker'],
    image: backendApi,
    color: 'from-slate-600 to-gray-800',
    results: ['12k req/sec', '45ms p95 latency', '99.99% uptime'],
  },
  {
    id: 16,
    title: 'Microservices Architecture',
    category: 'backend',
    categoryLabel: 'Backend',
    description: 'Event-driven microservices platform with message queues, service discovery, and tracing.',
    tech: ['Go', 'Kubernetes', 'RabbitMQ', 'MongoDB'],
    image: backendMicroservices,
    color: 'from-cyan-600 to-blue-600',
    results: ['24 services', '-60% deploy time', 'Zero-downtime releases'],
  },
  {
    id: 17,
    title: 'CI/CD Cloud Pipeline',
    category: 'cloud',
    categoryLabel: 'Cloud & DevOps',
    description: 'Automated build, test, and deploy pipeline with infrastructure as code across multiple environments.',
    tech: ['AWS', 'Terraform', 'GitHub Actions'],
    image: cloudPipeline,
    color: 'from-orange-500 to-amber-500',
    results: ['14 deploys/day', '-70% infra cost', '6 min build time'],
  },
  {
    id: 18,
    title: 'Cloud Monitoring Platform',
    category: 'cloud',
    categoryLabel: 'Cloud & DevOps',
    description: 'Centralised observability stack with dashboards, alerting, and log aggregation for production workloads.',
    tech: ['Grafana', 'Prometheus', 'Loki'],
    image: cloudMonitoring,
    color: 'from-emerald-500 to-teal-600',
    results: ['-80% MTTR', '100% alert coverage', 'Real-time SLOs'],
  },
  {
    id: 19,
    title: 'Product Explainer Video',
    category: 'animation',
    categoryLabel: 'Video Animation',
    description: '2D animated explainer video showcasing SaaS product features with voiceover and sound design.',
    tech: ['After Effects', '2D Animation', 'Motion Graphics'],
    image: animationExplainer,
    color: 'from-red-500 to-pink-500',
    results: ['+58% landing conversions', '1.4M views', '75% watch-through'],
  },
  {
    id: 20,
    title: '3D Product Animation',
    category: 'animation',
    categoryLabel: 'Video Animation',
    description: 'Photoreal 3D product visualisation and animation produced for a global marketing campaign.',
    tech: ['Cinema 4D', '3D Animation', 'Rendering'],
    image: animation3dproduct,
    color: 'from-purple-600 to-pink-600',
    results: ['4K delivery', '+41% ad CTR', '6 campaign cutdowns'],
  },
  {
    id: 21,
    title: 'Fintech Logo Design',
    category: 'logo',
    categoryLabel: 'Logo Design',
    description: 'Modern, minimalist logo mark and wordmark system for a financial technology startup.',
    tech: ['Illustrator', 'Logo Design', 'Brand Mark'],
    image: logoFintech,
    color: 'from-blue-600 to-indigo-600',
    results: ['3 concept routes', 'Full mark variations', 'Vector asset pack'],
  },
  {
    id: 22,
    title: 'Cafe Logo & Identity',
    category: 'logo',
    categoryLabel: 'Logo Design',
    description: 'Warm, inviting logo and identity applications for an artisan coffee shop including packaging.',
    tech: ['Illustrator', 'Branding', 'Packaging'],
    image: logoCafe,
    color: 'from-amber-600 to-orange-600',
    results: ['Cup & bag artwork', 'Signage kit', 'Social templates'],
  },
  {
    id: 23,
    title: 'Tech Startup Branding',
    category: 'branding',
    categoryLabel: 'Branding',
    description: 'Complete brand identity including logo, colour palette, typography, and visual language.',
    tech: ['Brand Strategy', 'Illustrator', 'Guidelines'],
    image: brandingStartup,
    color: 'from-yellow-500 to-orange-500',
    results: ['Full identity system', '+52% brand recall', 'Investor deck ready'],
  },
  {
    id: 24,
    title: 'Brand Guidelines Book',
    category: 'branding',
    categoryLabel: 'Branding',
    description: 'Comprehensive brand book covering logo usage, tone of voice, imagery, and print applications.',
    tech: ['InDesign', 'Brand Book', 'Art Direction'],
    image: brandingGuidelines,
    color: 'from-fuchsia-500 to-purple-600',
    results: ['64-page guide', 'Print + digital', 'Team onboarding kit'],
  },
  {
    id: 25,
    title: 'Law Firm Website',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    description: 'Professional WordPress site with case studies, attorney profiles, and consultation forms.',
    tech: ['WordPress', 'Custom Theme', 'SEO'],
    image: wordpressLawfirm,
    color: 'from-blue-700 to-indigo-700',
    results: ['+120% enquiries', '95 PageSpeed score', 'Fully editable'],
  },
  {
    id: 26,
    title: 'Editorial Blog Platform',
    category: 'wordpress',
    categoryLabel: 'WordPress',
    description: 'High-traffic WordPress publication with custom post types, newsletter capture, and ad slots.',
    tech: ['WordPress', 'ACF', 'Performance'],
    image: wordpressBlog,
    color: 'from-slate-500 to-blue-600',
    results: ['900k monthly views', '+38% subscribers', 'Core Web Vitals pass'],
  },
  {
    id: 27,
    title: 'Fashion E-commerce Store',
    category: 'shopify',
    categoryLabel: 'Shopify',
    description: 'High-converting Shopify store with custom theme, product recommendations, and fast checkout.',
    tech: ['Shopify', 'Liquid', 'Custom Apps'],
    image: shopifyFashion,
    color: 'from-green-600 to-emerald-500',
    results: ['+3.4% conversion rate', '+27% AOV', '1.9s LCP'],
  },
  {
    id: 28,
    title: 'Skincare Brand Store',
    category: 'shopify',
    categoryLabel: 'Shopify',
    description: 'DTC skincare storefront with subscriptions, bundles, and reviews integration.',
    tech: ['Shopify', 'Subscriptions', 'Klaviyo'],
    image: shopifySkincare,
    color: 'from-rose-400 to-pink-600',
    results: ['+44% repeat orders', 'Subscription launch', '4.9 review score'],
  },
  {
    id: 29,
    title: 'Photography Portfolio',
    category: 'wix',
    categoryLabel: 'Wix',
    description: 'Wix portfolio site for a professional photographer with galleries and online booking.',
    tech: ['Wix', 'Wix Bookings', 'Custom Design'],
    image: wixPhotography,
    color: 'from-yellow-500 to-orange-500',
    results: ['Booking automation', '+90% enquiries', 'Mobile optimised'],
  },
  {
    id: 30,
    title: 'Wellness Studio Site',
    category: 'wix',
    categoryLabel: 'Wix',
    description: 'Calm, welcoming Wix site for a wellness studio with class schedules and memberships.',
    tech: ['Wix', 'Scheduling', 'Payments'],
    image: wixWellness,
    color: 'from-teal-400 to-emerald-500',
    results: ['Online class booking', '+61% memberships', 'Self-managed'],
  },
  {
    id: 31,
    title: 'Creative Agency Site',
    category: 'webflow',
    categoryLabel: 'Webflow',
    description: 'Award-worthy Webflow site with scroll animations, CMS collections, and interactions.',
    tech: ['Webflow', 'Animations', 'CMS'],
    image: webflowAgency,
    color: 'from-violet-500 to-purple-600',
    results: ['Featured in galleries', '+2.5x time on site', 'CMS driven'],
  },
  {
    id: 32,
    title: 'Startup Landing Page',
    category: 'webflow',
    categoryLabel: 'Webflow',
    description: 'Conversion-focused Webflow landing page with waitlist capture and A/B tested sections.',
    tech: ['Webflow', 'CRO', 'Integrations'],
    image: webflowStartup,
    color: 'from-indigo-400 to-blue-600',
    results: ['9.1% signup rate', 'Launched in 10 days', '5k waitlist'],
  },
  {
    id: 33,
    title: 'Restaurant Website',
    category: 'squarespace',
    categoryLabel: 'Squarespace',
    description: 'Elegant Squarespace site for an upscale restaurant with menus and reservation integration.',
    tech: ['Squarespace', 'OpenTable', 'Custom CSS'],
    image: squarespaceRestaurant,
    color: 'from-gray-700 to-slate-900',
    results: ['Online reservations', '+48% table bookings', 'Menu CMS'],
  },
  {
    id: 34,
    title: 'Boutique Hotel Site',
    category: 'squarespace',
    categoryLabel: 'Squarespace',
    description: 'Luxury Squarespace website for a boutique hotel with room galleries and direct booking.',
    tech: ['Squarespace', 'Booking Widget', 'Photography'],
    image: squarespaceHotel,
    color: 'from-amber-500 to-yellow-600',
    results: ['+35% direct bookings', 'Lower OTA fees', 'Multi-language'],
  },
  {
    id: 35,
    title: 'Business Starter Template',
    category: 'templates',
    categoryLabel: 'Templates',
    description: 'Ready-to-use business website template with every essential page and section prebuilt.',
    tech: ['React', 'Tailwind', 'Pre-built'],
    image: templatesBusiness,
    color: 'from-teal-500 to-cyan-500',
    results: ['12 page layouts', 'Deploy in 1 day', 'Fully responsive'],
  },
  {
    id: 36,
    title: 'Landing Page Template Pack',
    category: 'templates',
    categoryLabel: 'Templates',
    description: 'A pack of high-converting landing page templates for launches, apps, and lead generation.',
    tech: ['React', 'Tailwind', 'CRO'],
    image: templatesLanding,
    color: 'from-lime-500 to-emerald-500',
    results: ['8 templates', 'Copy blocks included', 'A/B ready'],
  },
  {
    id: 37,
    title: 'Business Ebook Design',
    category: 'ebook',
    categoryLabel: 'Ebook Design',
    description: 'Lead-magnet ebook design with cover art, infographics, and print-ready layout.',
    tech: ['InDesign', 'Layout', 'Illustration'],
    image: ebookBusiness,
    color: 'from-orange-400 to-rose-500',
    results: ['+3.2k downloads', 'Cover + 40 pages', 'Print & PDF'],
  },
  {
    id: 38,
    title: 'Ebook Interior Layout',
    category: 'ebook',
    categoryLabel: 'Ebook Design',
    description: 'Editorial interior layout system with typographic hierarchy, charts, and pull quotes.',
    tech: ['InDesign', 'Typography', 'Data Viz'],
    image: ebookLayout,
    color: 'from-sky-400 to-indigo-500',
    results: ['Reflowable EPUB', 'Consistent grid', 'Accessible text'],
  },
];

export const getProjectsByCategory = (category: string, limit?: number) => {
  const filtered = portfolioProjects.filter((p) => p.category === category);
  return typeof limit === 'number' ? filtered.slice(0, limit) : filtered;
};