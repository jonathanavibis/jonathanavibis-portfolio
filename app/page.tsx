import Navbar from "@/app/component/navbar";
import Home from "@/app/component/home";
import AboutSection from "@/app/component/about/about";
import ProjectsSection from "@/app/component/projects/projects";
import ContactSection from "@/app/component/Contact/contact";
import Footer from "@/app/component/footer";
import { getProjectsFromDB } from "@/lib/getProjects";

export const dynamic = "force-dynamic";

export default async function Page() {
  const projects = await getProjectsFromDB();

  return (
    <main>
      <Navbar />
      <Home projectCount={projects.length} />
      <AboutSection />
      <ProjectsSection initialProjects={projects} />
      <ContactSection />
      <Footer />
    </main>
  );
}