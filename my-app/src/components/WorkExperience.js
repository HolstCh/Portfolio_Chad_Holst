import React from "react";
import { BriefcaseIcon, CalendarDaysIcon, MapPinIcon } from "@heroicons/react/24/solid";
import { experiences } from "./data";
import "../styles/width.css";

export default function WorkExperience() {
  return (
    <section id="experience">
      <div className="responsive-width landing-text mx-auto flex px-10 py-5 flex-col items-center">
        <BriefcaseIcon className="mx-auto inline-block w-10 mb-4 text-gray-400" />
        <h1 className="sm:text-4xl text-2xl font-medium title-font mb-4 text-black">
          Work Experience
        </h1>
        <p className="projects-text lg:w-2/3 sm:text-xl mx-auto leading-relaxed text-base text-center text-gray-400">
          My employment history that has been essential to my software engineering journey
        </p>
      </div>

      <div className="mx-auto max-w-4xl px-5 pb-10 space-y-6">
        {experiences.map((job) => (
          <article
            key={`${job.company}-${job.start}`}
            className="rounded-xl border-4 border-gray-800 bg-gray-900 p-6 md:p-8 shadow-lg"
          >
            <header className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-xl md:text-2xl font-semibold text-white">{job.title}</h2>
                <p className="text-lg font-medium text-blue-400">{job.company}</p>
              </div>
              <div className="flex flex-col gap-1 text-sm md:text-base text-gray-400 md:items-end">
                <span className="flex items-center gap-2">
                  <CalendarDaysIcon className="w-4 h-4" aria-hidden="true" />
                  {job.start} – {job.end}
                </span>
                <span className="flex items-center gap-2">
                  <MapPinIcon className="w-4 h-4" aria-hidden="true" />
                  {job.location}
                </span>
              </div>
            </header>

            <ul className="mt-6 space-y-3">
              {job.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-gray-300 leading-relaxed">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-blue-500" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {job.tech && (
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-gray-800 pt-5" aria-label="Technologies used">
                {job.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-gray-800 px-3 py-1 text-sm font-medium text-blue-400"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
