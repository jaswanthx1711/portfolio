export default function Footer() {
  return (
    <footer className="bg-slate-800 border-t border-slate-700 mt-20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Jaswanth Thathireddy</h3>
            <p className="text-gray-400">Data Engineer | DevOps Engineer | Cloud Architect</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-blue-400">Home</a></li>
              <li><a href="/about" className="hover:text-blue-400">About</a></li>
              <li><a href="/projects" className="hover:text-blue-400">Projects</a></li>
              <li><a href="/contact" className="hover:text-blue-400">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://github.com/Jaswanthredd" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400">
                  GitHub (Jaswanthredd)
                </a>
              </li>
              <li>
                <a href="https://github.com/jaswanthx1711" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400">
                  GitHub (jaswanthx1711)
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/t-jaswanth-0816b9202" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:jaswanththathireddy@gmail.com" className="text-gray-400 hover:text-blue-400">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-8">
          <p className="text-center text-gray-500 text-sm">
            © 2026 Jaswanth Thathireddy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
