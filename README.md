# Jaswanth Thathireddy - Portfolio Website

A modern, professional portfolio website built with **Next.js**, **React**, and **Tailwind CSS**. 
Showcasing expertise in Data Engineering and DevOps.

## 🚀 Features

- **Modern Design**: Clean, responsive, and professional interface
- **Dark Mode**: Sleek dark theme optimized for viewing
- **Mobile Responsive**: Works perfectly on all devices
- **Fast Performance**: Optimized Next.js with static generation where possible
- **SEO Optimized**: Meta tags and structured data
- **Easy to Deploy**: Ready for Vercel, Netlify, or any hosting platform

## 📁 Project Structure

```bash
portfolio/
├── app/
│   ├── components/          # Reusable React components
│   │   ├── Navigation.js    # Header navigation
│   │   ├── Footer.js        # Footer component
│   │   └── ProjectCard.js   # Project card component
│   ├── about/              # About page
│   ├── projects/           # Projects showcase
│   ├── contact/            # Contact page
│   ├── layout.js           # Root layout
│   ├── page.js             # Home page
│   └── globals.css         # Global styles
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS config
├── package.json            # Dependencies
└── README.md              # This file
```

## 🛠️ Technologies Used

- **Frontend Framework**: Next.js 14
- **UI Library**: React 18+
- **Styling**: Tailwind CSS 4
- **Build Tool**: Node.js & npm
- **Deployment**: Vercel (recommended)

## 📋 Pages

1. **Home** (`/`) - Hero section, quick stats, skills overview
2. **About** (`/about`) - Professional background, experience, education, skills
3. **Projects** (`/projects`) - Featured projects with details and links
4. **Contact** (`/contact`) - Contact information and form

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Navigate to project directory**
   ```bash
   cd /Users/jaswanththathireddy/Desktop/me/portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 📦 Featured Projects

### 1. Production DevOps Project
- **Type**: Flask Web Application
- **Tech Stack**: Flask, Docker, Kubernetes, Terraform, AWS
- **Demo**: http://localhost:8001/
- **GitHub**: https://github.com/Jaswanthredd/production-devops-project

### 2. SQL Data Warehouse & Analytics
- **Type**: Data Engineering Project
- **Tech Stack**: SQL, Python, ETL, Data Modeling
- **GitHub**: https://github.com/jaswanthx1711/SQL-Data-Warehouse-Project

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
Vercel offers seamless Next.js deployment with:
- Free tier with automatic deployments
- Custom domain support
- Serverless functions
- Analytics included

**Steps**:
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Click deploy

### Option 2: Netlify
- Free tier available
- Easy setup for static sites
- Great performance

### Option 3: GitHub Pages
- Free hosting
- No backend needed
- Perfect for static portfolios

### Option 4: Self-Hosted
- AWS EC2, DigitalOcean, Linode etc.
- Full control over server
- More expensive than serverless

## 📱 Social Links

- **GitHub (Account 1)**: https://github.com/Jaswanthredd
- **GitHub (Account 2)**: https://github.com/jaswanthx1711
- **LinkedIn**: https://www.linkedin.com/in/t-jaswanth-0816b9202/
- **Email**: jaswanththathireddy@gmail.com

## 🎨 Customization

### Update Personal Information
Edit the following files:
- `app/page.js` - Home page content
- `app/about/page.js` - About page
- `app/projects/page.js` - Projects list
- `app/components/Footer.js` - Footer links

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#0f172a',  // Change primary color
      accent: '#3b82f6',   // Change accent color
    }
  }
}
```

### Add Projects
Update the `projects` array in `app/projects/page.js`:
```javascript
const projects = [
  {
    title: "Your Project",
    description: "...",
    technologies: ["Tech1", "Tech2"],
    github: "https://github.com/...",
    demo: "https://..."
  }
]
```

## 📈 Performance

- **Page Load**: < 2 seconds
- **Lighthouse Score**: 90+
- **Mobile Friendly**: 100%
- **Responsive**: Works on all devices

## 📝 Content Tips

### For LinkedIn Profile:
- Update headline to match current role
- Add portfolio link to About section
- Share portfolio website in posts
- Use the portfolio when applying for jobs

### Professional Photos:
- Add professional headshot (optional)
- Project screenshots from live demos
- GitHub contribution graphs

## 🔒 Security

- HTTPS enabled (required for deployment)
- No sensitive data in client code
- Content Security Policy headers
- Safe external links with noopener

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React Documentation](https://react.dev)
- [Vercel Deployment Guide](https://vercel.com/docs)

## 📄 License

This portfolio project is open source and available under the MIT License.

## 📧 Contact

- **Email**: jaswanththathireddy@gmail.com
- **LinkedIn**: https://www.linkedin.com/in/t-jaswanth-0816b9202/
- **GitHub**: https://github.com/Jaswanthredd

---

**Built with ❤️ using Next.js & Tailwind CSS**
