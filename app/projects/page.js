import ProjectCard from '../components/ProjectCard'

export const metadata = {
  title: 'Featured Projects - Jaswanth Thathireddy',
  description: 'Production-level DevOps and Data Engineering projects',
}

export default function ProjectsPage() {
  const projects = [
    {
      title: "Production DevOps Project",
      description: "Enterprise-level Flask web application with complete DevOps pipeline. Features automated CI/CD, containerization, cloud infrastructure management, and comprehensive monitoring. Deployed on AWS with ECS Fargate, RDS, and Application Load Balancer.",
      technologies: [
        "Flask",
        "Docker",
        "Kubernetes",
        "Terraform",
        "AWS (ECS, RDS, ALB)",
        "GitHub Actions",
        "CloudWatch",
        "CI/CD"
      ],
      github: "https://github.com/Jaswanthredd/production-devops-project",
      demo: "http://localhost:8001",
      image: null
    },
    {
      title: "SQL Data Warehouse & Analytics",
      description: "Modern Data Warehouse solution showcasing ETL best practices. Implements Medallion Architecture with Bronze (raw), Silver (cleaned), and Gold (analytics-ready) layers. Includes SQL optimization, data modeling, dashboards, and comprehensive documentation.",
      technologies: [
        "SQL Server",
        "Python (Pandas, NumPy)",
        "ETL Pipelines",
        "Data Modeling",
        "Star Schema",
        "Tableau/Power BI",
        "Data Quality",
        "Git"
      ],
      github: "https://github.com/jaswanthx1711/SQL-Data-Warehouse-Project",
      demo: null,
      image: null
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            Featured Projects
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Production-ready projects demonstrating expertise in DevOps, Cloud Architecture, and Data Engineering
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 mb-20">
            {projects.map((project, index) => (
              <div key={index}>
                <ProjectCard {...project} />
              </div>
            ))}
          </div>

          {/* Project Details */}
          <div className="mt-20 border-t border-slate-700 pt-20">
            <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
              Project Highlights
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card p-8">
                <h3 className="text-2xl font-bold text-blue-400 mb-4">Production DevOps Project</h3>
                <div className="space-y-4 text-gray-300">
                  <div>
                    <p className="font-semibold text-blue-300 mb-2">🏗️ Architecture</p>
                    <p>AWS VPC with ECS Fargate, RDS PostgreSQL, Application Load Balancer, and comprehensive monitoring via CloudWatch.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-blue-300 mb-2">🔄 CI/CD Pipeline</p>
                    <p>GitHub Actions automated testing, Docker image building, ECR push, and Terraform infrastructure deployment.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-blue-300 mb-2">🔒 Security</p>
                    <p>IAM roles with least privilege, VPC security groups, secrets management, and secure environment variables.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-blue-300 mb-2">📊 Live Demo</p>
                    <p className="text-sm">Access at: <code className="bg-slate-700 px-2 py-1 rounded">http://localhost:8001/</code></p>
                  </div>
                </div>
              </div>

              <div className="card p-8">
                <h3 className="text-2xl font-bold text-purple-400 mb-4">SQL Data Warehouse</h3>
                <div className="space-y-4 text-gray-300">
                  <div>
                    <p className="font-semibold text-purple-300 mb-2">🏛️ Medallion Architecture</p>
                    <p>Bronze: Raw data ingestion from CSV files. Silver: Data cleansing & transformation. Gold: Analytics-ready star schema.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-purple-300 mb-2">🔍 Data Modeling</p>
                    <p>Fact and dimension tables optimized for analytical queries, with comprehensive documentation and data flow diagrams.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-purple-300 mb-2">📈 Analytics</p>
                    <p>Advanced SQL reporting, KPI design, dashboard creation (Tableau/Power BI), and performance optimization.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-purple-300 mb-2">✅ Testing</p>
                    <p>Data quality frameworks, validation scripts, and comprehensive test coverage for all ETL processes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mt-20 border-t border-slate-700 pt-20">
            <h2 className="text-3xl font-bold mb-8 text-center gradient-text">
              Technology Stack
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="card p-6">
                <h3 className="font-semibold text-blue-400 mb-4">Cloud & Infrastructure</h3>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li>• AWS (ECS, EC2, RDS, S3)</li>
                  <li>• Terraform</li>
                  <li>• Docker & Kubernetes</li>
                  <li>• Networking & VPC</li>
                </ul>
              </div>

              <div className="card p-6">
                <h3 className="font-semibold text-purple-400 mb-4">Data & Databases</h3>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li>• SQL Server/MySQL</li>
                  <li>• Python (Pandas, NumPy)</li>
                  <li>• ETL Pipelines</li>
                  <li>• Data Modeling</li>
                </ul>
              </div>

              <div className="card p-6">
                <h3 className="font-semibold text-pink-400 mb-4">CI/CD & Monitoring</h3>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li>• GitHub Actions</li>
                  <li>• Jenkins</li>
                  <li>• CloudWatch</li>
                  <li>• Prometheus & Grafana</li>
                </ul>
              </div>

              <div className="card p-6">
                <h3 className="font-semibold text-green-400 mb-4">Development</h3>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li>• Flask & Python</li>
                  <li>• REST APIs</li>
                  <li>• Git Version Control</li>
                  <li>• Linux & Bash</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
