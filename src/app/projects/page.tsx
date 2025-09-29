import { CtaSection } from "@/components/cta-section";
import { PageHeaderSection } from "@/components/page-header-section";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS_DATA } from "@/lib/constants";

export default function ProjectsPage() {
  const featuredProjects = PROJECTS_DATA.filter(p => p.featured);
  const otherProjects = PROJECTS_DATA.filter(p => !p.featured);

  return (
    <>
      <PageHeaderSection
        title="My Projects"
        subtitle="A selection of my work, from academic deep-dives to fast-paced hackathons. Each project reflects my passion for solving complex problems with data and design."
      />

      {/* Featured Projects Section */}
      {featuredProjects.length > 0 && (
        <section className="pb-16 md:pb-24">
          <div className="container">
            <h2 className="text-3xl font-bold tracking-tighter mb-8">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProjects.map(project => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Projects Section */}
      <section className="pb-16 md:pb-24">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tighter mb-8">All Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map(project => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Interested in My Approach?"
        description="Every project is a journey of discovery. If you're curious about my process or want to discuss a potential collaboration, I'd love to chat."
        primaryButtonText="Let's Talk"
        secondaryButtonText="View My Resume"
        secondaryButtonLink="/Shubhasree_Sarkar_Resume.pdf"
      />
    </>
  );
}
