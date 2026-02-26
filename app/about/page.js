export const metadata = {
  title: 'About - Jaswanth Thathireddy',
  description: 'Professional background and expertise in Data Engineering and DevOps',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            About Me
          </h1>
          <p className="text-xl text-gray-400">
            Data Engineer | DevOps Specialist
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            {/* Profile */}
            <div className="md:col-span-2">
              <div className="card p-8 mb-8">
                <h2 className="text-3xl font-bold text-blue-400 mb-6">Professional Summary</h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  I'm a Data Engineer with 3+ years of hands-on experience building scalable data infrastructure and cloud solutions. 
                  Currently pursuing a Master's in Data Science & Analytics at EPITA, Paris, with a focus on advanced data pipeline architecture 
                  and cloud-native technologies.
                </p>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  My expertise spans across the full data lifecycle—from ingestion and transformation to analytics and visualization. 
                  I specialize in designing ETL/ELT pipelines, optimizing SQL queries, and implementing DevOps best practices with 
                  infrastructure-as-code and CI/CD automation.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  I'm passionate about solving complex data challenges, automating infrastructure, and mentoring teams on modern 
                  data engineering practices. Always learning and exploring the latest technologies in cloud platforms and data systems.
                </p>
              </div>

              {/* Experience */}
              <div className="card p-8 mb-8">
                <h2 className="text-3xl font-bold text-blue-400 mb-6">Professional Experience</h2>
                
                <div className="mb-8 pb-8 border-b border-slate-700">
                  <h3 className="text-xl font-semibold text-gray-200 mb-2">Data Engineer - Atos</h3>
                  <p className="text-blue-400 text-sm mb-3">Jan 2024 – May 2025 | Pune, India</p>
                  <ul className="space-y-3 text-gray-300">
                    <li>✓ Automated Python & Bash-based ETL pipelines, reducing manual processing by 80%</li>
                    <li>✓ Built structured datasets, KPIs, dashboards, and automated reports for performance analytics</li>
                    <li>✓ Improved reporting latency by 40% through advanced SQL optimization techniques</li>
                    <li>✓ Designed monitoring dashboards using Prometheus & Grafana, reducing incident detection time by 25%</li>
                    <li>✓ Performed AWS cost analysis, achieving 20% cost reduction across EC2, S3, and RDS resources</li>
                  </ul>
                </div>

                <div className="mb-8 pb-8 border-b border-slate-700">
                  <h3 className="text-xl font-semibold text-gray-200 mb-2">Junior Data Engineer - Atos</h3>
                  <p className="text-blue-400 text-sm mb-3">Sep 2022 – Dec 2023 | Pune, India</p>
                  <ul className="space-y-3 text-gray-300">
                    <li>✓ Built automated data pipelines consolidating metrics across dev, test, and production environments</li>
                    <li>✓ Developed SQL-based reports and dashboards for trend and release analysis</li>
                    <li>✓ Implemented monitoring workflows using CloudWatch, Prometheus, and custom Python scripts</li>
                    <li>✓ Reduced release issues by 25% through improved anomaly detection</li>
                  </ul>
                </div>
              </div>

              {/* Education */}
              <div className="card p-8">
                <h2 className="text-3xl font-bold text-blue-400 mb-6">Education</h2>
                
                <div className="mb-6 pb-6 border-b border-slate-700">
                  <h3 className="text-xl font-semibold text-gray-200 mb-2">Master of Science - Data Science & Analytics</h3>
                  <p className="text-blue-400 mb-2">EPITA – School of Engineering & Computer Science, Paris</p>
                  <p className="text-gray-400 text-sm">2025 – 2027 (Expected)</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-200 mb-2">B.Tech - Electronics and Communication Engineering</h3>
                  <p className="text-blue-400 mb-2">Sreenivasa Institute of Technology and Management Studies</p>
                  <p className="text-gray-400 text-sm">June 2019 – July 2022</p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              {/* Quick Stats */}
              <div className="card p-6 mb-8">
                <h3 className="text-2xl font-bold text-blue-400 mb-6">Quick Stats</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-400 text-sm">Experience</p>
                    <p className="text-2xl font-bold text-blue-300">3+ Years</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Projects Completed</p>
                    <p className="text-2xl font-bold text-blue-300">15+</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">GitHub Repositories</p>
                    <p className="text-2xl font-bold text-blue-300">40+</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Current Focus</p>
                    <p className="text-lg font-bold text-blue-300">Master's Program</p>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="card p-6 mb-8">
                <h3 className="text-xl font-bold text-blue-400 mb-4">Contact</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Email</p>
                    <a href="mailto:jaswanththathireddy@gmail.com" className="text-blue-300 hover:text-blue-200">
                      jaswanththathireddy@gmail.com
                    </a>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Location</p>
                    <p className="text-gray-300">Paris, France</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">LinkedIn</p>
                    <a href="https://linkedin.com/in/t-jaswanth-0816b9202" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-blue-200">
                      View Profile
                    </a>
                  </div>
                </div>
              </div>

              {/* Core Values */}
              <div className="card p-6">
                <h3 className="text-xl font-bold text-blue-400 mb-4">Core Values</h3>
                <ul className="space-y-3 text-gray-300 text-sm">
                  <li>🎯 <span className="font-semibold">Driven</span> - Committed to excellence</li>
                  <li>🤝 <span className="font-semibold">Collaborative</span> - Team player</li>
                  <li>📚 <span className="font-semibold">Continuous Learner</span> - Stay updated</li>
                  <li>💡 <span className="font-semibold">Innovative</span> - Creative problem solver</li>
                  <li>⚡ <span className="font-semibold">Efficient</span> - Optimize processes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-slate-800">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Data Skills */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-blue-400 mb-6">📊 Data Engineering</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Pipelines & Processing</p>
                  <p className="text-gray-400">ETL/ELT, PySpark, Python (Pandas, NumPy), SQL optimization</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Databases</p>
                  <p className="text-gray-400">SQL Server, MySQL, PostgreSQL, NoSQL</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Data Modeling</p>
                  <p className="text-gray-400">Star Schema, Dimensional Modeling, Medallion Architecture</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">BI & Reporting</p>
                  <p className="text-gray-400">Tableau, Power BI, Grafana, Dashboard Design</p>
                </div>
              </div>
            </div>

            {/* DevOps Skills */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-purple-400 mb-6">☁️ DevOps & Cloud</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Cloud Platforms</p>
                  <p className="text-gray-400">AWS (EC2, ECS, RDS, S3, CloudWatch), Azure Databricks</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Containerization</p>
                  <p className="text-gray-400">Docker, Kubernetes, Docker Compose</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Infrastructure as Code</p>
                  <p className="text-gray-400">Terraform, CloudFormation, Ansible</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">CI/CD & Monitoring</p>
                  <p className="text-gray-400">Jenkins, GitHub Actions, Prometheus, CloudWatch</p>
                </div>
              </div>
            </div>

            {/* Development Skills */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-pink-400 mb-6">💻 Development</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Languages</p>
                  <p className="text-gray-400">Python, SQL, Bash, Java (basics)</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Frameworks</p>
                  <p className="text-gray-400">REST APIs, Airflow, FastAPI</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Version Control</p>
                  <p className="text-gray-400">Git, GitHub, GitLab</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Tools & OS</p>
                  <p className="text-gray-400">Linux, Bash, Vim, macOS</p>
                </div>
              </div>
            </div>

            {/* Soft Skills */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-green-400 mb-6">🎯 Soft Skills</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Leadership</p>
                  <p className="text-gray-400">Team collaboration, mentoring, problem-solving</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Communication</p>
                  <p className="text-gray-400">Technical documentation, presentations</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Project Management</p>
                  <p className="text-gray-400">Agile, Scrum, deadline management</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Languages</p>
                  <p className="text-gray-400">English (Fluent), French (Learning)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
