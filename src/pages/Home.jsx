import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen bg-light-bg py-4 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <article className="bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="p-4 sm:p-6">
            {/* Header */}
            <header className="text-center pb-2">
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Ritika Bhattia</h1>
              <p className="mt-0.5 text-xs text-gray-500">Full Stack Developer | Bachelor's of Computer Applications | Eternal University</p>
              <div className="mt-2 flex items-center justify-center flex-wrap gap-x-3 gap-y-1 text-[10px] text-gray-600">
                <a className="flex items-center text-gray-800 hover:underline" href="mailto:ritikakangra2005@gmail.com">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  ritikakangra2005@gmail.com
                </a>
                <a className="flex items-center text-gray-800 hover:underline" href="tel:+918091451830">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +918091451830
                </a>
                <Link to="/github" className="flex items-center text-gray-800 hover:underline">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                  GitHub
                </Link>
                <Link to="/linkedin" className="flex items-center text-gray-800 hover:underline">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  LinkedIn
                </Link>
                <span className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Vill. Bhojpur(Badala), Teh. - Indora , Distt. - Kanrga, PIN - 176058(H.P.)
                </span>
              </div>
            </header>

            {/* Full-width sections */}
            <main className="mt-4 space-y-3">
              {/* Profile Section */}
              <section className="pb-2">
                <h2 className="text-sm uppercase font-bold text-blue-700 tracking-wider pb-0.5 mb-1.5">PROFILE</h2>
                <p className="text-xs text-gray-700 leading-tight">
                  Self-driven BCA student with a solid understanding of modern web technologies, problem-solving, and software development principles. Skilled in React, JavaScript, Python, and DSA. Seeking an opportunity to leverage my skills, learn from industry professionals, and contribute to impactful projects. I am passionate about building efficient, user-focused applications and continuously improving my technical abilities. Known for quick learning, attention to detail, and a strong commitment to delivering quality work within deadlines. Motivated to grow in a collaborative environment and take on real-world challenges in the field of software development.
                </p>
              </section>

              {/* Education */}
              <section className="pb-2">
                <h2 className="text-sm uppercase font-bold text-blue-700 tracking-wider pb-0.5 mb-1.5">Education</h2>
                <div className="space-y-1.5">
                  {/* Entry 1 */}
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Eternal University</div>
                        <div className="text-xs text-gray-600">Bachelor of Computer Applications (BCA)</div>
                      </div>
                      <div className="text-[10px] text-gray-500 whitespace-nowrap">2024 — 2027</div>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-700 leading-tight">
                      Currently pursuing BCA with a focus on programming, software development, and computer science fundamentals.
                    </p>
                    <p className="mt-0.5 text-xs text-gray-700">Current CGPA: <span className="font-semibold text-indigo-600">8.71</span></p>
                  </div>
                  {/* Entry 2 */}
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Higher Secondary Education (Class 12)</div>
                      </div>
                      <div className="text-[10px] text-gray-500 whitespace-nowrap">2024</div>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-700 leading-tight">
                      Completed Class 12 with 80%, focusing on core subjects and academic development.
                    </p>
                  </div>
                  {/* Entry 3 */}
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Secondary Education (Class 10)</div>
                      </div>
                      <div className="text-[10px] text-gray-500 whitespace-nowrap">2022</div>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-700 leading-tight">
                      Completed Class 10 with 90%, demonstrating strong academic performance.
                    </p>
                  </div>
                </div>
              </section>

              {/* Skills */}
              <section className="pb-2">
                <h2 className="text-sm uppercase font-bold text-blue-700 tracking-wider pb-0.5 mb-1.5">Technical Skills</h2>
                <div className="space-y-1.5">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-0.5">Programming Languages</h4>
                    <p className="text-xs text-gray-700">HTML, CSS, JavaScript, Python (with Data Structures & Algorithms)</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-0.5">Frameworks & Libraries</h4>
                    <p className="text-xs text-gray-700">React.js, Node.js, Tailwind CSS</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-0.5">Databases</h4>
                    <p className="text-xs text-gray-700">MongoDB, SQL</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-0.5">Cloud & Tools</h4>
                    <p className="text-xs text-gray-700">Amazon Web Services (AWS), Git, GitHub</p>
                  </div>
                </div>
              </section>

              {/* Work Experience */}
              <section className="pb-2">
                <h2 className="text-sm uppercase font-bold text-blue-700 tracking-wider pb-0.5 mb-1.5">Work Experience</h2>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
                  <li>
                    <span className="font-semibold">Council Member – Facility In-Charge:</span> Selected as a council member and entrusted with the role of Facility In-Charge, demonstrating leadership, responsibility, and organizational abilities.
                  </li>
                  <li>
                    <span className="font-semibold">Selected for React Bootcamp:</span> Chosen to participate in an intensive React Bootcamp, reflecting strong interest in frontend development and commitment to upskilling in modern web technologies.
                  </li>
                </ul>
              </section>

              {/* Projects */}
              <section className="pb-2">
                <h2 className="text-sm uppercase font-bold text-blue-700 tracking-wider pb-0.5 mb-1.5">Projects</h2>
                <div className="space-y-2 divide-y divide-gray-200">
                  {/* Project 3 */}
                  <div className="pt-0 pb-1.5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 bg-indigo-100 text-indigo-700 rounded-md flex items-center justify-center flex-shrink-0 text-[10px]">▣</div>
                        <h4 className="text-xs font-semibold text-gray-900">
                          <Link to="/project3" className="hover:underline">TripMind – Travel Destination Explorer</Link>
                        </h4>
                      </div>
                      <div className="text-[10px] text-gray-500 whitespace-nowrap">2025</div>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-700">
                      A comprehensive travel destination explorer built with React that helps users discover and explore travel destinations worldwide. Features an intuitive interface with rich visual content and detailed destination information.
                    </p>
                    <ul className="mt-1 list-disc list-inside text-xs text-gray-700 space-y-0.5">
                      <li>
                        <span className="font-semibold">Visual Discovery:</span> Browse destinations with high-quality images, descriptions, and key highlights to inspire travel planning.
                      </li>
                      <li>
                        <span className="font-semibold">Responsive Design:</span> Smooth, responsive, and user-friendly interface optimized for seamless browsing across all devices.
                      </li>
                      <li>
                        <span className="font-semibold">Interactive Exploration:</span> Easily discover and learn about new and exciting places with organized categories and search functionality.
                      </li>
                      <li>
                        <span className="font-semibold">Rich Content:</span> Detailed information including attractions, best time to visit, and travel tips for each destination.
                      </li>
                    </ul>
                  </div>

                  {/* Project 1 */}
                  <div className="pt-1.5 pb-1.5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 bg-indigo-100 text-indigo-700 rounded-md flex items-center justify-center flex-shrink-0 text-[10px]">▣</div>
                        <h4 className="text-xs font-semibold text-gray-900">
                          <Link to="/project1" className="hover:underline">Countries Data Explorer</Link>
                        </h4>
                      </div>
                      <div className="text-[10px] text-gray-500 whitespace-nowrap">2024</div>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-700">
                      An interactive data visualization application that provides comprehensive information about countries worldwide. Built with React and data visualization libraries to present complex geographical and demographic data in an accessible format.
                    </p>
                    <ul className="mt-1 list-disc list-inside text-xs text-gray-700 space-y-0.5">
                      <li>
                        <span className="font-semibold">Comprehensive Data Display:</span> Detailed country information including population, capital, area, languages, currencies, and geographical data.
                      </li>
                      <li>
                        <span className="font-semibold">Data Visualization:</span> Interactive charts and graphs for visualizing population trends, area comparisons, and demographic statistics.
                      </li>
                      <li>
                        <span className="font-semibold">Advanced Sorting:</span> Multi-criteria sorting functionality allowing users to sort by country name, capital, population, and area for easy comparison.
                      </li>
                      <li>
                        <span className="font-semibold">Search & Filter:</span> Quick search capabilities and filtering options to find specific countries or regions efficiently.
                      </li>
                    </ul>
                  </div>

                  {/* Project 2 */}
                  <div className="pt-1.5 pb-1.5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 bg-indigo-100 text-indigo-700 rounded-md flex items-center justify-center flex-shrink-0 text-[10px]">▣</div>
                        <h4 className="text-xs font-semibold text-gray-900">
                          <Link to="/project2" className="hover:underline">Quiz Web Application</Link>
                        </h4>
                      </div>
                      <div className="text-[10px] text-gray-500 whitespace-nowrap">2025</div>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-700">
                      A full-stack quiz application built with the MERN stack (MongoDB, Express.js, React, Node.js) that enables users to test their knowledge across various topics. Features a modern, intuitive interface with comprehensive backend functionality for seamless quiz management and user experience.
                    </p>
                    <ul className="mt-1 list-disc list-inside text-xs text-gray-700 space-y-0.5">
                      <li>
                        <span className="font-semibold">Interactive Quiz Experience:</span> Users can select from multiple quiz categories, answer timed questions, and receive real-time feedback on their performance with detailed score breakdowns.
                      </li>
                      <li>
                        <span className="font-semibold">Dynamic Content Management:</span> Questions and quiz categories are fetched from MongoDB backend, allowing for easy content updates, expansion, and customization without code changes.
                      </li>
                      <li>
                        <span className="font-semibold">User Authentication & Progress Tracking:</span> Secure JWT-based sign-up and login functionality to track individual user progress, quiz history, and cumulative scores over time.
                      </li>
                      <li>
                        <span className="font-semibold">RESTful API Architecture:</span> Well-structured Express.js backend with clean API endpoints for quiz retrieval, answer submission, and user data management.
                      </li>
                      <li>
                        <span className="font-semibold">Responsive Design:</span> Mobile-first responsive interface ensuring optimal user experience across all devices and screen sizes.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Certifications */}
              <section className="pb-2">
                <h2 className="text-sm uppercase font-bold text-blue-700 tracking-wider pb-0.5 mb-1.5">Certifications</h2>
                <div className="space-y-1.5">
                  {/* Certification 1 */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900">Git & GitHub</h3>
                    <p className="mt-0.5 text-xs text-gray-700 leading-tight">
                      Learned how Git works for version control and how GitHub is used for collaboration, including repositories, branches, commits, pull requests, merging, and resolving conflicts.
                    </p>
                    <ul className="mt-0.5 list-disc ml-4 text-xs text-gray-700 space-y-0.5">
                      <li>Learned Git fundamentals — repositories, staging, commits, branching</li>
                      <li>Worked with GitHub — pull requests, issues, code reviews</li>
                      <li>Understood collaborative workflows and version history management</li>
                      <li>Practiced resolving merge conflicts and managing remote repos</li>
                    </ul>
                    <a href="https://drive.google.com/file/d/1H8kbg3AxE35ingftRrxijyQ8G0gzmegj/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="mt-0.5 inline-block text-xs text-indigo-600 hover:underline">
                      View Certificate
                    </a>
                  </div>
                  {/* Certification 2 */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900">Version Control</h3>
                    <p className="mt-0.5 text-xs text-gray-700 leading-tight">
                      This course covered version control concepts, tracking changes, collaborating with teams, and managing code efficiently.
                    </p>
                    <ul className="mt-0.5 list-disc ml-4 text-xs text-gray-700 space-y-0.5">
                      <li>Learned the importance of version control in software development</li>
                      <li>Understood change tracking, snapshots, and repository structure</li>
                      <li>Learned branching strategies and collaborative workflows</li>
                      <li>Gained hands-on practice with real development scenarios</li>
                    </ul>
                    <a href="https://drive.google.com/file/d/1eDBylntcMW5DySfz-DeHAarR915iR9-g/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="mt-0.5 inline-block text-xs text-indigo-600 hover:underline">
                      View Certificate
                    </a>
                  </div>
                </div>
              </section>

              {/* Languages */}
              <section>
                <h2 className="text-sm uppercase font-bold text-blue-700 tracking-wider pb-0.5 mb-1.5">Languages</h2>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
                  <li>Hindi (Native)</li>
                  <li>Punjabi (Intermediate)</li>
                  <li>English (Intermediate)</li>
                </ul>
              </section>
            </main>
          </div>
        </article>
      </div>
    </div>
  )
}
