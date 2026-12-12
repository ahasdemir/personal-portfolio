import {
  ActionLink,
  ArrowUpRightIcon,
  PageHeader,
  SectionHeading,
} from 'app/components/ui'

export const metadata = {
  title: 'Resume',
  description: 'Curriculum vitae and background of Ahmet Hasdemir.',
}

const contactLinks = [
  { href: 'mailto:ahmet@hasdemir.me', label: 'ahmet@hasdemir.me' },
  { href: 'https://hasdemir.me', label: 'hasdemir.me' },
  { href: 'https://github.com/ahasdemir', label: 'GitHub' },
  { href: 'https://linkedin.com/in/ahasdemir', label: 'LinkedIn' },
]

export default function ResumePage() {
  return (
    <section>
      <PageHeader
        title="Resume"
        description="Economics Junior at Hacettepe University minoring in Mathematics, specializing in quantitative finance, econometric modeling, and financial engineering."
        action={
          <ActionLink
            href="/resume.pdf"
            download="Ahmet_Hasdemir_CV.pdf"
            variant="primary"
          >
            Download PDF
          </ActionLink>
        }
        className="mb-6"
      />

      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-10 text-sm text-neutral-500 dark:text-neutral-400">
        {contactLinks.map(({ href, label }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            <span>{label}</span>
            <ArrowUpRightIcon />
          </a>
        ))}
      </div>

      <div className="space-y-10">
        <div>
          <SectionHeading>Experience</SectionHeading>
          <div className="space-y-6">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  Hacettepe Management Consulting Club (HMCC)
                </h3>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                  Oct 2026 – Present
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 mb-2.5">
                Finance Coordinator · Ankara, Türkiye
              </p>
              <ul className="list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300 space-y-1.5 leading-relaxed">
                <li>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">
                    Research &amp; Co-authorship:
                  </strong>{' '}
                  Co-authored the club&rsquo;s 2027 outlook and a BIST 30
                  valuation table built from reported financials; co-author on
                  future reports.
                </li>
                <li>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">
                    Sponsorship &amp; Venue:
                  </strong>{' '}
                  Leads sponsorship outreach and foyer arrangements for club
                  events, from prospect list to signed agreements.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  DenizBank
                </h3>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                  Dec 2024 – Jan 2025
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 mb-2.5">
                Intern (Remote)
              </p>
              <ul className="list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300 space-y-1.5 leading-relaxed">
                <li>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">
                    Global Insight:
                  </strong>{' '}
                  Gained a comprehensive understanding of international banking
                  dynamics and global financial trends through exposure to
                  cross-border operations within the DenizBank and Emirates NBD
                  ecosystem.
                </li>
                <li>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">
                    Strategic Collaboration:
                  </strong>{' '}
                  Actively contributed to innovative projects by bridging the
                  gap between local execution and global strategy, enhancing
                  analytical thinking and problem-solving capabilities in a
                  multinational setting.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading>Education</SectionHeading>
          <div className="space-y-5">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  Hacettepe University, Ankara
                </h3>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                  2024 – 2028 (Expected)
                </span>
              </div>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 mt-0.5">
                B.S. in Economics (Junior / 3rd Year)
              </p>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                Minor in Mathematics, Department of Mathematics (2026 – 2028)
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5 leading-relaxed">
                Relevant Coursework: Econometrics I, Linear Algebra, Calculus
                &amp; Real Analysis III, Machine Learning for Economists,
                Financial Markets, Differential Equations.
              </p>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  Hacı Ömer Tarman Anatolian High School, Ankara
                </h3>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                  June 2024
                </span>
              </div>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 mt-0.5">
                High School Diploma (Mathematics &amp; Science)
              </p>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading>Selected Projects</SectionHeading>
          <ul className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
            <li>
              <a
                href="https://github.com/ahasdemir/QuantSuite"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
              >
                QuantSuite
              </a>{' '}
              — multi-asset option pricing with Black-Scholes-Merton and
              Garman-Kohlhagen, vectorised Greeks, Newton-Raphson implied
              volatility and 3D volatility surfaces.
            </li>
            <li>
              <a
                href="https://github.com/ahasdemir/Algo-Risk-Monitor"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
              >
                Algo-Risk Monitor
              </a>{' '}
              — portfolio risk dashboard: efficient frontier from 10,000+ Monte
              Carlo paths, parametric and historical VaR, GBM scenario
              projections.
            </li>
            <li>
              <a
                href="https://gpa.hasdemir.me"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
              >
                GPA &amp; CGPA Estimator
              </a>{' '}
              — parses e-Devlet and BİLSİS transcript PDFs in the browser,
              verifies each semester against the official GPA, and solves for
              the grades a target CGPA requires.
            </li>
            <li>
              <a
                href="https://github.com/ahasdemir/fithash"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
              >
                FitHash
              </a>{' '}
              — offline-first React Native training tracker with Epley-based
              1RM autoregulation and wearable sync.
            </li>
          </ul>
        </div>

        <div>
          <SectionHeading>Skills</SectionHeading>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Quantitative Finance &amp; Econometrics
              </h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Econometric Estimation (OLS, EKF State-Space, Time Series),
                Modern Portfolio Theory (MPT), Value-at-Risk (VaR), Stochastic
                Calculus, Black-Scholes-Merton &amp; Garman-Kohlhagen Option
                Pricing, Monte Carlo Simulations.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Programming &amp; Data
              </h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Python (NumPy, SciPy, Pandas, Statsmodels, Scikit-learn,
                Matplotlib, Plotly), SQL, R, TypeScript/JavaScript.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Developer Tools &amp; Platforms
              </h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Linux (Arch/Hyprland), Git/GitHub, Docker, React Native, REST
                APIs, Vercel.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Languages
              </h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Turkish (Native), English (Professional Working Proficiency /
                Fluent)
              </p>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading>Certificates &amp; Training</SectionHeading>
          <ul className="list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300 space-y-1.5">
            <li>Python — Kaggle (advanced data manipulation, vectorisation)</li>
            <li>HackerRank SQL (Intermediate) — Verified Skill</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
