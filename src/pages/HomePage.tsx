import { assetUrl } from "../utils/assetUrl";
import { primaryPersonalHref } from "../data/personalProjects";
import { personalProjects } from "../data/personalProjects";
import { works } from "../data/works";
import SiteHeader from "../components/SiteHeader";
import { useEffect, useRef, useState } from "react";
import {
  introduction,
  contact,
  careerSection,
  careers,
  projects,
} from "../data/home";
export default function HomePage() {
  const [copyStatus, setCopyStatus] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );
  async function copyEmail() {
    if (!contact.email) return;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus("이메일을 복사했습니다.");
    } catch {
      setCopyStatus("복사하지 못했습니다. 이메일을 직접 선택해 복사해 주세요.");
    }
    copyTimer.current = setTimeout(() => setCopyStatus(""), 4000);
  }
  return (
    <>
      <a className="skip-link" href="#works">본문으로 건너뛰기</a>
      <SiteHeader active="home" />
      <main className="shell portfolio-home">
        <section className="home-intro" id="home">
          <div className="home-role">
            <p className="home-label">GAME CONTENT DESIGNER</p>
            <p>{introduction.role}</p>
          </div>
          <div>
            <h1>이야기와 시스템을<br />플레이로 연결합니다.</h1>
            <p className="home-description">{introduction.descriptionLines.join(" ")}</p>
            <div className="home-contact">
              <p className="home-label">CONTACT</p>
              <div>
                <strong>{contact.name}</strong>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <button type="button" onClick={copyEmail} disabled={!contact.email}>복사</button>
              </div>
              <p className="home-copy-status" role="status">{copyStatus}</p>
            </div>
          </div>
          <a className="home-scroll" href="#career">스크롤해서 더 보기</a>
        </section>
        <section className="home-section" id="career">
          <div className="home-section-head"><h2>경력</h2><span>{careerSection.period}</span></div>
          {careers.map((job) => (
            <article className="home-job" key={job.id}>
              <div className="home-job-identity">
                <div className="home-game-icon" aria-hidden="true">
                  {job.iconImage ? <img src={assetUrl(job.iconImage)} alt="" loading="lazy" /> : job.icon}
                </div>
                <div><h3>{job.title}</h3><p>{job.company} <span>{job.period}</span></p></div>
              </div>
              <div>
                <ul className="career-tags" aria-label="담당 업무 유형">{job.workTypes.map((type) => <li key={type}>{type}</li>)}</ul>
                <ul className="home-tasks" aria-label={careerSection.responsibilitiesLabel}>{job.responsibilities.map((task) => <li key={task}>{task}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>
        <section className="home-section" id="works">
          <div className="home-section-head"><h2>주요 작업</h2><a href="#/works">전체 작업</a></div>
          <div className="home-selected" id="works-grid">
            {projects.map((project) => {
              const year = works.find((work) => work.id === project.id)?.details?.find((fact) => fact.label === "작업 연도")?.value;
              return (
                <a className="home-work" key={project.id} href={`#/works/${encodeURIComponent(project.id)}`}>
                  {project.thumbnail && <img src={assetUrl(project.thumbnail)} alt="" loading="lazy" />}
                  <p>{project.game}{year && ` · ${year}`}</p>
                  <h3>{project.title}</h3>
                </a>
              );
            })}
          </div>
        </section>
        <section className="home-more" id="personal" aria-label="더 보기">
          <a href={primaryPersonalHref}><span>개인 프로젝트</span><strong>{personalProjects[0]?.title}</strong></a>
          <a href="#/qa" id="qa"><span>Q&amp;A</span><strong>질문과 답변</strong></a>
        </section>
        <footer className="home-footer">
          <strong>{contact.name}</strong>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </footer>
      </main>
    </>
  );
}
