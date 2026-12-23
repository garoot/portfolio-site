import React from 'react';
import { ArrowDown } from 'lucide-react';
import { SectionLabel } from './ui/Primitives';
import s from '../styles/about.module.css';

export default function About() {
  return (
    <section id="about" className={s.about} aria-labelledby="about-title">
      <div className={s.grid}>
        <div>
          <SectionLabel>About</SectionLabel>

          <h2 id="about-title" className={s.title}>
            Software &amp; AI Engineer focused on project delivery and model evaluation.
          </h2>

          <p className={s.body}>
            I bring a Master of Data Science and experience building products
            from the ground up. Guided by CPMAI principles, I connect business
            goals with data readiness, measurable requirements, model evaluation,
            and integration.
          </p>

          <a className={s.jump} href="#work">
            See the systems behind the work
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>

        <ol className={s.principles} aria-label="Solution delivery approach">
          <li>
            <span className={s.num}>01</span>
            <span>
              <strong>Understand the problem</strong>
              <span>Clarify requirements and define what a useful result looks like.</span>
            </span>
          </li>
          <li>
            <span className={s.num}>02</span>
            <span>
              <strong>Evaluate the approach</strong>
              <span>Compare quality, latency, and cost against the intended use.</span>
            </span>
          </li>
          <li>
            <span className={s.num}>03</span>
            <span>
              <strong>Build with controls</strong>
              <span>Integrate validation, human review, and traceability into the workflow.</span>
            </span>
          </li>
        </ol>
      </div>
    </section>
  );
}
