import type { CSSProperties } from "react";
import { jobs } from "../data/experience";
import Frame from "./Frame";
import TechList from "./TechList";

/** Months since year 0, so that dates can be subtracted. */
const toMonth = (date: string) => {
  const [year, month] = date.split("-").map(Number);
  return year * 12 + month - 1;
};

const monthName = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });
const format = (date: string) => monthName.format(new Date(`${date}-01T00:00:00Z`));

const now = new Date();
const thisMonth = now.getFullYear() * 12 + now.getMonth();
const firstYear = Math.floor(Math.min(...jobs.map((job) => toMonth(job.start))) / 12);
const origin = firstYear * 12;
const months = thisMonth - origin + 1;
const years = Array.from({ length: Math.ceil(months / 12) }, (_, index) => firstYear + index);

const placed = jobs.map((job) => {
  const start = toMonth(job.start);
  const end = job.end ? toMonth(job.end) : thisMonth;
  return { ...job, start, end, current: !job.end, dates: `${format(job.start)} to ${job.end ? format(job.end) : "now"}` };
});

/** Jobs held at the same time sit in different rows: count the overlapping jobs that began earlier. */
const rowOf = (job: (typeof placed)[number]) =>
  2 + placed.filter((other) => other.start < job.start && other.end >= job.start).length;

/** A panorama: on the sideways film, one month is a fixed length and each bar is as long as the job. */
function Experience() {
  return (
    <Frame id="experience" labelledBy="experience-title" className="frame-experience">
      <h2 id="experience-title" className="text-title">Experience</h2>
      <div className="timeline" style={{ "--months": months } as CSSProperties}>
        {years.map((year) => (
          <span
            key={year}
            className="year"
            aria-hidden="true"
            style={{ "--start": (year - firstYear) * 12 + 1 } as CSSProperties}
          >
            {year}
          </span>
        ))}
        {placed.map((job) => (
          <article
            key={job.title}
            className="job"
            data-current={job.current}
            style={{
              "--start": job.start - origin + 1,
              "--length": job.end - job.start + 1,
              "--row": rowOf(job),
            } as CSSProperties}
          >
            <div className="job-text">
              <h3 className="text-lead font-semibold">{job.title}</h3>
              <p>{job.place}, {job.dates}</p>
              <p className="mt-2">{job.description}</p>
              <TechList items={job.tools} className="mt-3" />
            </div>
          </article>
        ))}
      </div>
    </Frame>
  );
}

export default Experience;
