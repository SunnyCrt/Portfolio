import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import { works, worksPage, workTypes, type WorkType } from "../data/works";
import "./WorksPage.css";

export default function WorksPage() {
  const [filter, setFilter] = useState<WorkType | "ALL">("ALL");
  const visible = works.filter(
    (work) => filter === "ALL" || work.types.includes(filter),
  );
  return (
    <>
      <a className="skip-link" href="#works-content">
        본문으로 건너뛰기
      </a>
      <SiteHeader active="works" />
      <main className="all-works-page" id="works-content" tabIndex={-1}>
        <div className="shell">
          <div className="all-works-intro">
            <p className="all-works-label">{worksPage.label}</p>
            <h1>전체 작업</h1>
            <p className="all-works-description">{worksPage.description}</p>
          </div>
          <div className="all-works-layout">
            <div
              className="all-works-filters"
              role="group"
              aria-label={worksPage.filterLabel}
            >
              {(["ALL", ...workTypes] as const).map((type) => (
                <button
                  key={type === "ALL" ? "전체" : type}
                  type="button"
                  aria-pressed={filter === type}
                  aria-controls="all-works-list"
                  onClick={() => setFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>
            <div>
              <div id="all-works-list" className="all-works-list">
                <div className="archive-row archive-labels" aria-hidden="true">
                  <span>프로젝트</span><span>작업</span><span>분야</span><span>연도</span>
                </div>
                {visible.map((work) => (
                  <a
                    href={`#/works/${encodeURIComponent(work.id)}`}
                    className="archive-row"
                    key={work.id}
                    data-work-id={work.id}
                  >
                    <span>{work.project}</span>
                    <strong>{work.title}</strong>
                    <span>{work.types.join(" · ")}</span>
                    <span>{work.details?.find((fact) => fact.label === "작업 연도")?.value}</span>
                  </a>
                ))}
                {visible.length === 0 && (
                  <p className="all-works-empty">{worksPage.emptyMessage}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
