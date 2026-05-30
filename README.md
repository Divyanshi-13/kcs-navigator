# KCS Navigator

**AI-Powered KCS Article Recommendations for OpenShift Container Platform**

KCS Navigator is an intelligent web application that analyzes customer case summaries and automatically recommends the most relevant Knowledge-Centered Service (KCS) articles. Built with React, TypeScript, and Tailwind CSS, it reduces manual effort and accelerates resolution times for OpenShift support cases.

## ✨ Features

### 🚀 Instant Case Analysis
- Paste case summaries and receive immediate AI-powered analysis
- Keyword extraction with weighted importance scoring  
- Automatic severity detection (Critical, High, Medium, Low)
- Intent classification (Troubleshooting, Error Resolution, How-To, Configuration)
- Component and version detection

### 🎯 Intelligent Article Matching
- Advanced multi-factor scoring algorithm
- Semantic grouping and keyword overlap analysis
- Confidence scores (0-100%) for each recommendation
- Match reason explanations
- Top 5 ranked article recommendations

### 📚 Comprehensive Article Library
- 26 realistic KCS articles covering OCP scenarios
- Searchable and filterable by category, severity, and tags
- Grid and list view modes
- Full article previews with resolution steps
- Article metadata (views, success rate, supported versions)

### 📊 Analytics Dashboard
- Performance metrics and insights
- Category distribution charts
- Top article tracking
- Success rate analytics

## 🛠️ Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 3
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Utilities**: clsx

## 📦 Installation

### Prerequisites
- Node.js 18 or higher
- npm

### Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   Application available at `http://localhost:5173`

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 🚀 Deployment to Vercel

1. **Push code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: KCS Navigator"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy via Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure build settings:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`
   - Click "Deploy"

3. **Automatic deployments**:
   - Pushes to `main` branch auto-deploy
   - Pull requests create preview deployments
   - Access live URL from Vercel dashboard

## 📝 Usage Guide

### Analyzing a Case

1. Navigate to **Analyze Case** page
2. Paste case summary or try a sample (CASE-001, CASE-002, CASE-003)
3. Click **Analyze Case**
4. Review AI analysis and article recommendations
5. Click articles to view full resolution steps

### Browsing Articles

1. Navigate to **Article Library**
2. Search by title, tags, or ID
3. Filter by category and severity
4. Toggle grid/list view
5. Click articles for detailed information

## 📊 Mock Data Coverage

### Categories
- **Networking** (8): OVN-Kubernetes, DNS, Routes, Ingress, Network Policies
- **Authentication** (5): Certificates, OAuth, LDAP, RBAC
- **Provisioning** (6): Nodes, Machine Configs, Operators, Autoscaling
- **Storage** (4): PVCs, CSI Drivers, Image Registry
- **Performance** (3): etcd, Memory, API Server

### Sample Cases
20 realistic OCP support case summaries covering common issues

## 🧠 AI Analysis Engine

Multi-factor scoring algorithm using:
- Keyword extraction with weighted importance
- Semantic term grouping
- Category matching (30 pts)
- Severity alignment (10 pts)
- Tag and component correlation
- Version compatibility checks
- Success rate bonuses

## 🏗️ Project Structure

```
kcs-navigator/
├── src/
│   ├── components/         # Reusable UI components
│   ├── data/              # Mock data and AI engine
│   ├── pages/             # Route pages
│   ├── types/             # TypeScript definitions
│   └── App.tsx
├── public/
└── dist/                  # Production build
```

## 🔧 Development

### Scripts
- `npm run dev` - Start dev server
- `npm run build` - Production build
- `npm run preview` - Preview build

### Adding Articles
Edit `src/data/mockArticles.ts` following existing pattern

### Customizing Analysis
Modify `src/data/analysisEngine.ts` to adjust scoring weights and matching logic

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📈 Performance

- Build size: ~321 KB (gzipped: ~98 KB)
- First Contentful Paint: < 1s
- Lighthouse Score: 95+

## 🚀 Future Enhancements

- Real AI/LLM integration (Claude API, OpenAI)
- Salesforce API integration for live cases
- User feedback and rating system
- Advanced time-series analytics
- PDF export functionality
- Admin panel for article management

## 📄 License

MIT License

## 🙏 Acknowledgments

Built with React, Vite, Tailwind CSS, and Lucide icons

---

**Note**: This is a prototype with simulated AI analysis and mock data for demonstration purposes.
