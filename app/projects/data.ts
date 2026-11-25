export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl: string;
  githubUrl: string;
  fullDescription: string;
  features: string[];
  technologies: string[];
}

export const projects: Project[] = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    description: 'My personal portfolio website built with Next.js and Tailwind CSS',
    image: '/projects/portfolio.webp',
    tags: ['Next.js', 'Tailwind CSS'],
    demoUrl: 'https://hasdemir.me',
    githubUrl: 'https://github.com/ahasdemir/personal-portfolio',
    fullDescription: `
      This portfolio website showcases my work and experience as a developer. 
      Built using Next.js and Tailwind CSS, it features a responsive design, 
      dark mode support, and optimized performance.

      The site includes:
      - Dynamic project pages
      - Blog with MDX support
      - Contact form with email integration
      - Resume page with downloadable PDF
      - SEO optimization with metadata and Open Graph tags
    `,
    features: [
      'Responsive design for all devices',
      'Dark/Light mode toggle',
      'Dynamic project pages with detailed information',
      'Blog system with MDX support for rich content',
      'SEO optimized with meta tags and Open Graph',
      'Fast page loads with Next.js',
    ],
    technologies: [
      'Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'MDX', 'Vercel'
    ],
  },
  {
    id: 'algo-risk-monitor',
    title: 'Algo-Risk Monitor',
    description: 'Automated risk dashboard: volatility, VaR, optimization',
    image: '/projects/the-algo-risk-monitor.webp',
    tags: ['Python', 'Quant Finance', 'Streamlit', 'Plotly'],
    demoUrl: 'https://algo-risk-monitor.streamlit.app/',
    githubUrl: 'https://github.com/ahasdemir/Algo-Risk-Monitor',
    fullDescription: `
      Algo-Risk Monitor is an automated quantitative analysis suite that blends technical momentum signals with multi-layered risk analytics to turn raw market data into actionable insight.
      
      Highlights:
      - Logarithmic Returns and 21-day Annualized Volatility for risk standardization
      - RSI/SMA momentum overlays and candlestick dashboards
      - Parametric (Normal/Hull) and Historical VaR for single tickers and portfolios
      - Mean-Variance Optimization (MPT), Efficient Frontier search, and Monte Carlo for maximum Sharpe
      - Geometric Brownian Motion (GBM) scenario engine to simulate forward portfolio values
      - Interactive Streamlit web app with multi-page navigation and exportable CSV outputs

      Supports auto-adjusted OHLCV via yfinance, including all 503 S&P 500 constituents. Built for notebook analysis and real-time web dashboards.
    `,
    features: [
      'Automated OHLCV data pipeline (yfinance)',
      'Momentum & Trend: RSI, SMA-20/50 crossovers',
      'Volatility & VaR: annualized vols, parametric (Hull) and historical VaR',
      'Portfolio analytics: expected returns, covariance, efficient frontier',
      'Optimization engine: 10,000+ Monte Carlo simulations, max Sharpe & min vol',
      'Scenario engine: GBM with percentile bands (500+ paths)',
      'Visual outputs: Plotly dashboards, Matplotlib/Seaborn distributions',
      'Streamlit web app: interactive multi-page analysis',
      'Smart weight input and validation (equal-weight option)',
      'Correlation heatmap & performance pages'
    ],
    technologies: [
      'Python', 'Pandas', 'NumPy', 'SciPy', 'yfinance', 'Plotly', 'Matplotlib', 'Seaborn', 'Streamlit', 'Jupyter'
    ],
  },
  {
    id: 'fithash',
    title: 'FitHash',
    description: 'Local-first workout tracker with progressive overload, built in React Native',
    image: '/projects/fithash.webp',
    tags: ['React Native', 'TypeScript', 'Mobile', 'Health'],
    demoUrl: 'https://github.com/ahasdemir/fithash',
    githubUrl: 'https://github.com/ahasdemir/fithash',
    fullDescription: `
      FitHash is a privacy-first, local-first strength training app. Everything lives on the
      device: no account, no cloud, no telemetry. It tracks sets, reps, weight and reps-in-reserve,
      then turns that history into next-session targets instead of leaving you to guess.

      The progression engine is the core of the app. It reads each exercise's logged history,
      estimates a working weight from recent performance, and ramps warm-up sets as a percentage
      of the working weight, so a routine with or without explicit warm-up rows produces sane
      numbers. Estimated 1RM, per-exercise PRs and a muscle recovery heatmap are derived from the
      same data.

      Built with React Native 0.81 and Expo SDK 54 in TypeScript, with a Wear OS companion for
      logging during a session and Health Connect sync on Android. 156 unit tests cover the
      progression logic and data layer.
    `,
    features: [
      'Set/reps/weight/RIR logging with a session timer',
      'Progressive overload engine: working weight, warm-up ramp, RIR targets',
      'Estimated 1RM and per-exercise PR tracking',
      'Muscle recovery heatmap across the week',
      'Drag-to-reorder exercises mid-workout',
      'Wear OS companion and Health Connect sync',
      'Analytics and history views over real session data',
      'Fully local storage — no account, no network calls',
    ],
    technologies: [
      'React Native', 'Expo', 'TypeScript', 'Wear OS', 'Health Connect', 'Vitest'
    ],
  },
  {
    id: 'quantsuite',
    title: 'QuantSuite',
    description: 'Derivatives pricing platform: Black-Scholes, Garman-Kohlhagen, Greeks, vol surfaces',
    image: '/projects/quantsuite.webp',
    tags: ['Python', 'Quant Finance', 'Streamlit', 'Derivatives'],
    demoUrl: 'https://github.com/ahasdemir/QuantSuite',
    githubUrl: 'https://github.com/ahasdemir/QuantSuite',
    fullDescription: `
      QuantSuite is a multi-asset derivatives pricing platform covering equity options and FX.
      It was built to close the gap between textbook formulas and what a desk actually needs:
      a clean surface for pricing, Greeks, implied volatility and scenario work.

      Equity options are priced with Black-Scholes, FX options with Garman-Kohlhagen. The implied
      volatility solver is a hand-written Newton-Raphson implementation with a Brent fallback for
      deep out-of-the-money strikes where vega collapses. Greeks are computed analytically and
      shown alongside the price, and volatility surfaces are rendered in 3D across strike and
      maturity.

      Also included: a volatility analysis page (realised vs implied, term structure) and a
      strategy builder for multi-leg positions with payoff and greeks aggregation.
    `,
    features: [
      'Black-Scholes pricing for equity options',
      'Garman-Kohlhagen pricing for FX options',
      'Analytic Greeks: delta, gamma, vega, theta, rho',
      'Newton-Raphson implied volatility with Brent fallback',
      '3D volatility surfaces across strike and maturity',
      'Realised vs implied volatility and term structure analysis',
      'Multi-leg strategy builder with aggregated payoff',
      'Multi-page Streamlit interface with interactive Plotly charts',
    ],
    technologies: [
      'Python', 'Streamlit', 'NumPy', 'SciPy', 'Plotly', 'Pandas'
    ],
  },
  {
    id: 'strategy-testing',
    title: 'Strategy Testing',
    description: 'Trading strategies from academic papers, backtested on Borsa İstanbul',
    image: '/projects/strategy-testing.webp',
    tags: ['Python', 'Quant Finance', 'Backtesting', 'BIST'],
    demoUrl: 'https://github.com/ahasdemir/StrategyTesting',
    githubUrl: 'https://github.com/ahasdemir/StrategyTesting',
    fullDescription: `
      A collection of trading strategies taken from papers I was reading, implemented and tested
      on Borsa İstanbul rather than on the US equities those papers usually use. Each strategy
      lives in its own folder with its own data loader, signal logic, results and plots.

      The set covers cross-sectional momentum (RAAM and a weighted multi-asset variant), a
      meta-learning portfolio that mixes strategies online (LMPS), anchored VWAP entries, gap
      continuation and a single-day momentum setup. A shared pipeline pulls daily OHLCV for 576
      BIST tickers and caches it locally so every strategy works off the same universe.

      The README documents what each strategy does, how it is parameterised and where it breaks
      down. Results are reported without transaction costs or slippage, which the caveats section
      states plainly.
    `,
    features: [
      'Cross-sectional momentum: RAAM and WMAMR variants',
      'LMPS meta-learning portfolio over multiple strategies',
      'Anchored VWAP entries and gap continuation',
      'Shared 576-ticker BIST data pipeline with local cache',
      'Per-strategy results JSON plus regenerated plots',
      'Documented caveats: no costs, no slippage, survivorship bias',
    ],
    technologies: [
      'Python', 'Pandas', 'NumPy', 'Matplotlib', 'yfinance'
    ],
  },
  {
    id: 'omarchy-whatsapp',
    title: 'Omarchy WhatsApp',
    description: 'WhatsApp docked in the status bar: unread badge, notifications, inline reply',
    image: '/projects/omarchy-whatsapp.webp',
    tags: ['QML', 'Linux', 'Desktop', 'Quickshell'],
    demoUrl: 'https://github.com/ahasdemir/omarchy-whatsapp',
    githubUrl: 'https://github.com/ahasdemir/omarchy-whatsapp',
    fullDescription: `
      A Quickshell widget that puts WhatsApp in the bar of an Omarchy/Hyprland desktop, so the
      messaging client stops needing its own window or a pinned browser tab.

      The bar icon carries an unread count, notifications arrive as clickable popups, and replies
      can be typed inline without switching focus to a chat window. It talks to a locally running
      WhatsApp session, so credentials never leave the machine.

      Written in QML against the Quickshell APIs, which means it follows the same theming and
      layout rules as the rest of the desktop shell.
    `,
    features: [
      'WhatsApp icon and unread badge in the status bar',
      'Clickable notification popups',
      'Inline reply from the popup',
      'Runs against a local session — no third-party relay',
      'Native QML theming, matches the rest of the shell',
    ],
    technologies: [
      'QML', 'Quickshell', 'Hyprland', 'Linux'
    ],
  },
  {
    id: 'hypr-ai-grammar',
    title: 'Hypr AI Grammar',
    description: 'Select text anywhere, press a hotkey, get it corrected in place',
    image: '/projects/hypr-ai-grammar.webp',
    tags: ['QML', 'AI', 'Linux', 'Wayland'],
    demoUrl: 'https://github.com/ahasdemir/hypr-ai-grammar',
    githubUrl: 'https://github.com/ahasdemir/hypr-ai-grammar',
    fullDescription: `
      An instant grammar and spelling corrector for Wayland desktops. Select text in any
      application, press the configured hotkey, and the selection is replaced with the corrected
      version — no copy-paste into a chat window and back.

      The tool grabs the current selection, sends it to an LLM with a correction-only prompt,
      and types the result back over the original text. It is deliberately minimal: one hotkey,
      no UI, no history kept.

      Built in QML for Hyprland, with the selection and injection handled through the compositor's
      virtual keyboard and clipboard interfaces.
    `,
    features: [
      'Works in any application — one global hotkey',
      'Corrects grammar and spelling in place',
      'Prompt constrained to correction only, no rewriting',
      'No history, no storage of selected text',
      'QML implementation for Hyprland/Wayland',
    ],
    technologies: [
      'QML', 'Hyprland', 'Wayland', 'LLM API'
    ],
  },
  {
    id: 'gemini-with-knowledge',
    title: 'Gemini with Knowledge',
    description: 'This project integrates a knowledge management system with the Gemini API, allowing the model to reference a knowledge base when generating responses.',
    image: '/projects/gemini-with-knowledge.webp',
    tags: ['AI', 'Gemini API', 'Knowledge Management', 'Python'],
    demoUrl: 'https://github.com/ahasdemir/gemini-with-knowledge',
    githubUrl: 'https://github.com/ahasdemir/gemini-with-knowledge',
    fullDescription: `
      This project integrates a knowledge management system with the Gemini API, allowing the model to reference a knowledge base when generating responses. I created this app as a prototype for a helping chatbot that can assist users in various contexts.
      
      The application allows users to upload documents to a knowledge base, which the Gemini AI model can then reference when answering questions. This creates more accurate and contextually relevant responses based on the specific information in the knowledge base.
      
      By combining Google's powerful Gemini AI with custom knowledge bases, this project demonstrates how to create specialized AI assistants that can leverage both general AI capabilities and specific domain knowledge.
    `,
    features: [
      'Document upload and knowledge base management',
      'Integration with Google Gemini API',
      'Context-aware responses based on uploaded knowledge',
      'Conversation history and context persistence',
      'User-friendly chat interface'
    ],
    technologies: [
      'Gemini API', 'Python', 'Express', 'Vector Database'
    ],
  },
  // Minecraft Server Management Panel - Full-stack guide and admin dashboard
  // {
  //   id: 'minecraft-rehber',
  //   title: 'Administration Guide Panel',
  //   description: 'A Next.js application containing guide and management tools for the SkyBlockTC server',
  //   image: '/projects/guide-panel.webp',
  //   tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  //   demoUrl: 'https://skyblocktc-rehber.vercel.app',
  //   githubUrl: 'https://github.com/ahasdemir/skyblocktc-rehber',
  //   fullDescription: `
  //     This project is a comprehensive guide and management panel for the SkyBlockTC server. 
  //     Built using Next.js and TypeScript, it provides an intuitive interface for server management 
  //     and player guidance.
  //
  //     The application features:
  //     - Server management tools
  //     - Player guides and documentation
  //     - Interactive UI components
  //     - Responsive design for all devices
  //     - Real-time updates and notifications
  //   `,
  //   features: [
  //     'Server management dashboard',
  //     'Player guides and documentation',
  //     'Interactive UI components',
  //     'Responsive design',
  //     'Real-time updates'
  //   ],
  //   technologies: [
  //     'Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'Vercel'
  //   ],
  // },
  // Web Scraping Tool - Automated job listing aggregation from multiple sources
  // {
  //   id: 'job-scraper',
  //   title: 'Job Scraper',
  //   description: 'A Python tool that automatically collects job listings from Youthall and Toptalent',
  //   image: '/projects/job-scraper.webp',
  //   tags: ['Python', 'pandas', 'beautifulsoup4'],
  //   demoUrl: 'https://github.com/ahasdemir/job-scraper',
  //   githubUrl: 'https://github.com/ahasdemir/job-scraper',
  //   fullDescription: `
  //     A Python tool that automatically collects job listings from Youthall and Toptalent. Extracts job titles, companies, locations, and links, then saves to CSV. Simple to use, with a modular design that makes it easy to add support for more job sites.
  //     This project demonstrates web scraping techniques using Python libraries like BeautifulSoup and pandas. It can be extended to scrape additional job sites or extract more detailed information as needed.
  //   `,
  //   features: [
  //     'Scrapes job title, company, location, and job link.',
  //     'Saves results as CSV.',
  //     'Modular design for adding new scrapers.'
  //   ],
  //   technologies: [
  //     'Python', 'pandas', 'beautifulsoup4'
  //   ],
  // },
]; 