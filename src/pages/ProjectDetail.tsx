import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Code } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useEffect } from 'react'
import ProjectImage from '@/components/ProjectImage'

const ProjectDetail = () => {
  const { projectId } = useParams()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const navigate = useNavigate()

  // Project data - in a real app, this would come from an API or database
  const projects = {
    'personalwebsite': {
      title: "Personal Website",
      description: "A personal portfolio website built with React and Tailwind CSS.",
      longDescription: "This personal website showcases my projects, skills, and experience. It is built with modern web technologies and follows best practices for performance and accessibility.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      github: "https://github.com",
      live: "https://example.com",
      image: "../img/portfolio.png",
      duration: "0.5 months",
      team: "Solo project",
      status: "Completed",
      features: [
        "Responsive design with Tailwind CSS",
        "Dark mode support",
        "SEO optimized",
        "Fast loading times",
        "Accessible navigation",
        "Contact form with email notifications"
      ],
      challenges: [
        "Ensuring cross-browser compatibility",
        "Optimizing images for performance",
        "Implementing responsive design"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=entropy&auto=format"
      ]
    },
    'WebShopShoe': {
      title: "Web Shop Shoe",
      description: "An e-commerce platform for selling shoes online, featuring user authentication, product listings, and a shopping cart.",
      longDescription: "This e-commerce platform provides a complete solution for online shoe retail. Built with modern technologies, it offers a seamless shopping experience for customers and powerful management tools for administrators.",
      tech: ["React", "MongoDB", "Tailwind CSS"],
      github: "https://github.com",
      live: "https://example.com",
      image: "../img/image1.png",
      duration: "2 months",
      team: "3 developers",
      status: "Completed",
      features: [
        "User authentication and authorization",
        "Product listings and filtering",
        "Shopping cart and checkout process",
        "Payment integration with Stripe",
        "Admin dashboard for inventory management",
        "Order tracking and notifications"
      ],
      challenges: [
        "Implementing secure user authentication",
        "Optimizing product search and filtering",
        "Ensuring responsive design across devices"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format"
      ]
    },
    'webshopshoeadmin': {
      title: "Web Shop Shoe Admin",
      description: "An admin dashboard for managing the Web Shop Shoe e-commerce platform, featuring user management, order tracking, and inventory control.",
      longDescription: "This admin dashboard provides a comprehensive solution for managing the Web Shop Shoe e-commerce platform. Built with modern technologies, it offers powerful tools for user management, order tracking, and inventory control.",
      tech: ["React", "Redux", "Tailwind CSS"],
      github: "https://github.com",
      live: "https://example.com",
      image: "../img/image4.png",
      duration: "2 month",
      team: "Solo project",
      status: "Completed",
      features: [
        "User management with role-based access control",
        "Order tracking and management",
        "Inventory control and product management",
        "Sales analytics and reporting",
        "Responsive design for mobile and desktop",
        "Real-time notifications for order updates"
      ],
      challenges: [
        "Implementing role-based access control",
        "Ensuring data integrity and security",
        "Optimizing performance for large datasets"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop&crop=entropy&auto=format"
      ]
    },
    'homepage': {
      title: "Home Page",
      description: "The main landing page for the e-commerce platform, featuring a product showcase and user authentication.",
      longDescription: "This home page serves as the gateway to the e-commerce platform, providing users with an intuitive interface to browse products, access their accounts, and manage their shopping carts.",
      tech: ["React", "MongoDB", "Tailwind CSS", "Tanstack", "ASP.NET"],
      github: "https://github.com",
      live: "https://example.com",
      image: "../img/sc1.png",
      duration: "3 months",
      team: "4 developers",
      status: "Completed",
      features: [
        "User-friendly product browsing",
        "Seamless account management",
        "Efficient shopping cart functionality",
        "Responsive design for mobile and desktop",
        "Integration with third-party APIs",
        "Performance optimization for fast loading times"
      ],
      challenges: [
        "Implementing secure user authentication",
        "Optimizing product search and filtering",
        "Ensuring responsive design across devices"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format"
      ]
    },
    'cmshomepage':
    {
      title: "CMS HomePage",
      description: "The main landing page for the CMS platform, featuring a user-friendly interface and content management tools.",
      longDescription: "This home page serves as the gateway to the CMS platform, providing users with an intuitive interface to manage content, access their accounts, and utilize various CMS features.",
      tech: ["React", "MongoDB", "Tailwind CSS", "TypeScript", "Tanstack", "ASP.NET"],
      github: "https://github.com",
      live: "https://example.com",
      image: "../img/sc2.png",
      duration: "3 months",
      team: "4 developers",
      status: "Completed",
      features: [
        "User-friendly product browsing",
        "Seamless account management",
        "Efficient shopping cart functionality",
        "Responsive design for mobile and desktop",
        "Integration with third-party APIs",
        "Performance optimization for fast loading times",
        "User-friendly content management tools",
      ],
      challenges: [
        "Implementing secure user authentication",
        "Optimizing product search and filtering",
        "Ensuring responsive design across devices"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format",
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format"
      ]
    },
    'karaoke-system': {
      title: "Karaoke System",
      description: "A management system for a Japanese karaoke chain.",
      longDescription: "A management system developed for a Japanese karaoke chain, supporting core business operations such as room reservations, payments, store management, and other operational workflows across multiple karaoke locations.",
      tech: ["TypeScript", "Next.js", "Hono", "Prisma", "PostgreSQL", "REST API", "Git"],
      image: "",
      duration: "08/2025 - 04/2026",
      role: "Software Developer",
      status: "Completed",
      contentLabel: "Responsibilities",
      features: [
        "Worked directly with the Japanese client to understand requirements and implement requested features.",
        "Developed and maintained backend APIs based on business requirements.",
        "Implemented and updated business logic for reservation, payment, and store management workflows.",
        "Wrote unit tests to verify functionality and improve code reliability.",
        "Participated in regular meetings with the client and development team to discuss requirements, progress, and technical issues.",
        "Investigated and fixed bugs across both frontend and backend systems.",
        "Collaborated with other developers to maintain and improve existing features."
      ]
    },
    'car-transport-management-system': {
      title: "Car Transport Management System",
      description: "A transportation management system supporting vehicle delivery operations.",
      longDescription: "A transportation management system designed to support vehicle delivery operations, including transport order management, planning, driver assignment, vehicle tracking, and delivery workflows.",
      tech: ["ReactJS", "C#", "ASP.NET Core", "Entity Framework Core", "MySQL", "REST API", "Git", "GitLab", "Docker"],
      image: "",
      duration: "06/2026 - 08/2026",
      role: "Full-stack Developer",
      team: "6 members",
      contentLabel: "Responsibilities",
      features: [
        "Developed and maintained backend APIs and business logic using ASP.NET Core and Entity Framework Core.",
        "Designed and managed MySQL database structures, relationships, indexes, and migrations.",
        "Developed and integrated frontend features with backend services.",
        "Implemented transport order, planning, driver assignment, and delivery workflow features.",
        "Collaborated with BA, QA, and other developers to analyze requirements and resolve issues.",
        "Investigated and fixed application bugs, database issues, and concurrency-related problems.",
        "Participated in code review, version control, and deployment using Git/GitLab."
      ]
    }
  }

  const project = projects[projectId as keyof typeof projects]

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-foreground">
                {project.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
              {(project.github || project.live) && (
                <div className="flex gap-4">
                  {project.github && <Button asChild>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github size={16} />
                      View Code
                    </a>
                  </Button>}
                  {project.live && <Button asChild variant="outline">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </Button>}
                </div>
              )}
            </div>
            <div className="aspect-video rounded-lg">
              <ProjectImage
                src={project.image}
                alt={project.title}
                className="aspect-video rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {"role" in project && <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Code className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Role</h3>
              </div>
              <p className="text-muted-foreground">{project.role}</p>
            </CardContent>
          </Card>}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Duration</h3>
              </div>
              <p className="text-muted-foreground">{project.duration}</p>
            </CardContent>
          </Card>
          {"team" in project && <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Team</h3>
              </div>
              <p className="text-muted-foreground">{project.team}</p>
            </CardContent>
          </Card>}
          {"status" in project && <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Code className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Status</h3>
              </div>
              <p className="text-muted-foreground">{project.status}</p>
            </CardContent>
          </Card>}
        </div>

        {/* Overview */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
            <p className="text-muted-foreground leading-relaxed">
              {project.longDescription}
            </p>
          </CardContent>
        </Card>

        {/* Features & Challenges */}
        <div className={`grid gap-8 mb-12 ${"challenges" in project ? 'lg:grid-cols-2' : ''}`}>
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">
                {"contentLabel" in project ? project.contentLabel : "Key Features"}
              </h2>
              <ul className="space-y-3">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          {"challenges" in project && <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Challenges Solved</h2>
              <ul className="space-y-3">
                {project.challenges.map((challenge, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{challenge}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>}
        </div>

        {/* Gallery */}
        {/* <Card>
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6">Project Gallery</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.gallery.map((image, index) => (
                <div key={index} className="aspect-video overflow-hidden rounded-lg">
                  <img
                    src={image}
                    alt={`${project.title} screenshot ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card> */}
      </div>
    </div>
  )
}

export default ProjectDetail
