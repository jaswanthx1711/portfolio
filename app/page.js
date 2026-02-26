import Link from 'next/link'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container-custom text-center">
          <div className="mb-6">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-blue-500 flex items-center justify-center bg-slate-800">
              <span className="text-5xl">👨‍💻</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
            Jaswanth Thathireddy
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
            Data Engineer | DevOps Specialist
          </h2>
          
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Building scalable data pipelines, robust DevOps infrastructure, and cloud-native solutions.
            3+ years of experience with AWS, Kubernetes, Terraform, Python, and SQL.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/projects" className="btn-primary">
              View My Projects
            </Link>
            <Link href="/contact" className="btn-secondary">
              Get in Touch
            </Link>
          </div>

          <div className="text-gray-400 text-sm">
            <p>Master's in Data Science & Analytics | EPITA, Paris</p>
            <p>Based in Paris, France</p>
          </div>
        </div>
      </section>

      {/* Skills Preview Section */}
      <section className="py-20 bg-slate-800">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
            Core Expertise
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Data Engineering */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-blue-400 mb-4">📊 Data Engineering</h3>
              <ul className="space-y-3 text-gray-300">
                <li>✓ ETL/ELT Pipeline Design</li>
                <li>✓ SQL & Data Modeling</li>
                <li>✓ PySpark & Airflow</li>
                <li>✓ Data Warehousing</li>
                <li>✓ BI & Reporting (Tableau, Power BI)</li>
              </ul>
            </div>

            {/* DevOps & Cloud */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-purple-400 mb-4">☁️ DevOps & Cloud</h3>
              <ul className="space-y-3 text-gray-300">
                <li>✓ AWS (EC2, S3, RDS, ECS)</li>
                <li>✓ Docker & Kubernetes</li>
                <li>✓ Terraform & IaC</li>
                <li>✓ CI/CD Pipelines</li>
                <li>✓ Monitoring & Logging</li>
              </ul>
            </div>

            {/* Programming */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-pink-400 mb-4">💻 Programming</h3>
              <ul className="space-y-3 text-gray-300">
                <li>✓ Python & Bash</li>
                <li>✓ SQL & NoSQL</li>
                <li>✓ REST APIs & Web Services</li>
                <li>✓ Git & Version Control</li>
                <li>✓ Linux & Cloud Platforms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6 gradient-text">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <Link href="/contact" className="btn-primary inline-block">
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  )
}
