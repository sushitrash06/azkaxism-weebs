import AppShell from "./components/AppShell";
import { getProfile, getExperiences, getProjects } from "./lib/api";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const profile = await getProfile();
  const apiExperiences = await getExperiences();
  const apiProjects = await getProjects();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Azka Andya Safira",
    url: "https://azkaxism.com",
    jobTitle: "Frontend Engineer",
    description: "Frontend Engineer with 4+ years of experience in building sleek interfaces and solving complex problems.",
    sameAs: [
      "https://linkedin.com/in/azkaxism",
      "https://github.com/azkaxism",
    ],
    workLocation: {
      "@type": "Place",
      name: "Bekasi, Jawa Barat, Indonesia",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <AppShell
        profile={profile}
        apiExperiences={apiExperiences}
        apiProjects={apiProjects}
      />
    </>
  );
}
