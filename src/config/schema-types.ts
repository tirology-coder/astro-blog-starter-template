/** Curated Schema.org vocabulary supported by the template's structured-data config. */
export const schemaOrgTypes = [
  "Organization", "Corporation", "NGO", "EducationalOrganization", "GovernmentOrganization",
  "LocalBusiness", "ProfessionalService", "Store", "Restaurant", "FoodEstablishment",
  "AutomotiveBusiness", "AutoRepair", "MedicalBusiness", "LegalService", "FinancialService",
  "LodgingBusiness", "TravelAgency", "Person", "WebSite", "WebPage", "AboutPage",
  "ContactPage", "CollectionPage", "BreadcrumbList", "ItemPage", "ProfilePage", "SearchResultsPage",
  "Blog", "BlogPosting", "Article", "NewsArticle", "Product", "Service",
  "SoftwareApplication", "MobileApplication", "Event", "Course", "JobPosting",
  "FAQPage", "HowTo",
] as const;

export type SchemaOrgType = (typeof schemaOrgTypes)[number];
