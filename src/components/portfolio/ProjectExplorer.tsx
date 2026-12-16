import { useState } from 'react';
import { projects } from '../../data/projects';
import { Project } from '../../domain/Project.ts';
import { ProjectCatalog } from '../../domain/ProjectCatalog.ts';
import { ProjectSearch } from '../../domain/ProjectSearch.ts';
import type { Project as ProjectView } from '../../types/portfolio';
import { ProjectCard } from './ProjectCard';

export function ProjectExplorer({ onOpenDetails }: { onOpenDetails: (project: ProjectView) => void }) {
  const [search] = useState(() => new ProjectSearch(new ProjectCatalog(
    projects.map(project => new Project(project.id, project)),
  )));
  // 도메인 객체는 조건을 소유하고 React는 변경 후 표시만 다시 요청한다.
  const [state, setState] = useState(search.state());
  const refresh = () => setState(search.state());
  const result = search.results();
  return (
    <div>
      <div className="project-explorer-controls" role="search" aria-label="프로젝트 탐색">
        <div className="project-search-row">
          <div className="project-search-field"><label htmlFor="project-query">프로젝트 검색</label>
            <input id="project-query" type="search" value={state.query} placeholder="프로젝트명, 소개, 기술 검색"
              onChange={event => { search.setQuery(event.target.value); refresh(); }} />
          </div>
          <button type="button" className="project-search-reset" onClick={() => { search.reset(); refresh(); }}>조건 초기화</button>
        </div>
        <div className="project-tag-list" role="group" aria-label="기술 태그 필터">
          <button type="button" aria-pressed={state.tag === null} onClick={() => { search.setTag(null); refresh(); }}>전체</button>
          {search.tags().map(tag => <button key={tag} type="button" aria-pressed={state.tag === tag}
            onClick={() => { search.setTag(state.tag === tag ? null : tag); refresh(); }}>{tag}</button>)}
        </div>
        <p className="project-result-count" role="status">전체 {projects.length}개 중 {result.length}개 프로젝트</p>
      </div>
      {result.length ? <div className="grid gap-10">{result.map((item, index) =>
        <ProjectCard key={item.id} index={index} project={item.toView()} onOpenDetails={onOpenDetails} />)}</div>
        : <div className="project-empty"><h3>검색 결과가 없습니다.</h3><p>검색어나 기술 태그를 바꾸거나 조건을 초기화해 주세요.</p></div>}
    </div>
  );
}
