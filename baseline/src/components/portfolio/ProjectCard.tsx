import type { Project } from '../../types/portfolio';
import { Badge } from '../ui/Badge';

export function ProjectCard({ project, onOpenDetails, index = 0 }: { project: Project; index?: number; onOpenDetails?: (project: Project) => void }) {
  const preview = project.previewImage;
  return (
    <article className={'project-editorial ' + (project.category === 'featured' ? 'project-featured' : '')}>
      <div className="project-editorial-copy">
        <p className="eyebrow">{String(index + 1).padStart(2, '0')} / {project.category === 'featured' ? 'Featured project' : project.category === 'hackathon' ? 'Hackathon project' : 'Team project'}</p>
        <div className="project-title-row"><h3>{project.title}</h3>{project.category === 'hackathon' ? <span className="hackathon-badge">해커톤 프로젝트</span> : null}{project.launched ? <span className="launch-badge">출시 완료</span> : null}</div><p className="project-summary">{project.summary}</p>
        <div className="project-contribution"><span>담당 기여</span><p>{project.contribution}</p></div>
        {project.integration ? <div className="integration-card"><span className="eyebrow">External API Integration</span><strong>{project.integration.title}</strong><p>{project.integration.description}</p></div> : null}
        {project.workPeriod ? <p className="project-period">{project.workPeriod}</p> : null}
        <div className="outcome-grid">{project.outcomes?.map(item => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
        <div className="flex flex-wrap gap-2">{project.techStack.map(tech => <Badge key={tech}>{tech}</Badge>)}</div>
        <div className="project-actions"><button type="button" onClick={() => onOpenDetails?.(project)} className="project-open">{project.title} 사례 읽기 ↗</button><a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a></div>
      </div>
      {preview ? <button type="button" className={'project-preview ' + (project.mediaKind === 'mobile' ? 'project-preview-mobile' : '')} onClick={() => onOpenDetails?.(project)} aria-label={project.title + ' 상세보기'}><img src={preview.image} alt={preview.alt} loading="lazy" /><span>담당 역할과 구현 과정 보기 ↗</span></button> : null}
    </article>
  );
}
