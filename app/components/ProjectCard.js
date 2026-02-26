export default function ProjectCard({ title, description, technologies, github, demo, image }) {
  return (
    <div className="card p-6 overflow-hidden">
      {image && (
        <div className="mb-4 h-48 bg-slate-700 rounded-lg overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      
      <h3 className="text-xl font-bold mb-3 text-blue-400">{title}</h3>
      <p className="text-gray-300 mb-4 leading-relaxed">{description}</p>
      
      {technologies && (
        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-400 mb-2">Technologies:</p>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, i) => (
              <span key={i} className="px-3 py-1 bg-blue-900/30 text-blue-300 text-xs rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
      
      <div className="flex gap-3 mt-6">
        {github && (
          <a 
            href={github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-secondary flex-1 text-center"
          >
            GitHub
          </a>
        )}
        {demo && (
          <a 
            href={demo} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-primary flex-1 text-center"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  )
}
