import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ProjectListItem } from "@/components/ProjectListItem";
import { ProjectModal } from "@/components/ProjectModal";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { useProjectModal } from "@/hooks/useProjectModal";

// Import project images
import estateryImg from "@/assets/project-estatery.jpg";
import wepayImg from "@/assets/project-wepay.jpg";
import brandingImg from "@/assets/project-branding.jpg";
import ecommerceImg from "@/assets/project-ecommerce.jpg";

const projects = [
  {
    image: estateryImg,
    title: "Estatery",
    date: "May 5, 2023",
    description: "Website redesign focusing on user experience and modern real estate platform.",
    categories: ["UI/UX", "Website Design"]
  },
  {
    image: wepayImg,
    title: "Wepay",
    date: "April 12, 2023",
    description: "Mobile payment application with seamless user interface and secure transactions.",
    categories: ["Mobile Design", "UI/UX", "Fintech"]
  },
  {
    image: brandingImg,
    title: "Creative Brand Identity",
    date: "March 28, 2023",
    description: "Complete brand identity design including logo, guidelines and visual system.",
    categories: ["Branding", "Identity Design"]
  },
  {
    image: ecommerceImg,
    title: "Modern E-commerce",
    date: "February 15, 2023",
    description: "E-commerce platform with focus on conversion optimization and user journey.",
    categories: ["Website Design", "E-commerce", "UI/UX"]
  },
  {
    image: estateryImg,
    title: "SaaS Dashboard",
    date: "January 20, 2023",
    description: "Analytics dashboard with complex data visualization and user-friendly interface.",
    categories: ["Dashboard Design", "SaaS", "Data Viz"]
  },
  {
    image: wepayImg,
    title: "Banking App",
    date: "December 18, 2022",
    description: "Next-generation banking application with innovative features and security focus.",
    categories: ["Mobile Design", "Fintech", "Security"]
  },
  {
    image: brandingImg,
    title: "Startup Identity",
    date: "November 30, 2022",
    description: "Brand identity for tech startup including naming, logo and visual guidelines.",
    categories: ["Branding", "Startup", "Logo Design"]
  },
  {
    image: ecommerceImg,
    title: "Fashion Platform",
    date: "October 25, 2022",
    description: "Fashion e-commerce platform with editorial design and premium user experience.",
    categories: ["Fashion", "E-commerce", "Editorial"]
  }
];

const Index = () => {
  const { isOpen, selectedProject, openModal, closeModal } = useProjectModal();

  return (
    <div className="min-h-screen bg-background font-inter-tight">
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Projects List */}
      <section className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="space-y-0">
            {projects.map((project, index) => (
              <ProjectListItem
                key={index}
                title={project.title}
                date={project.date}
                description={project.description}
                categories={project.categories}
                onClick={() => openModal(project)}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <ContactSection />
      
      {/* Footer */}
      <Footer />
      
      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          isOpen={isOpen}
          onClose={closeModal}
          project={selectedProject}
        />
      )}
    </div>
  );
};

export default Index;
