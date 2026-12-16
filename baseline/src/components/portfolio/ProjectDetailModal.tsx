import { useEffect, useRef, useState } from 'react';
import type { Project } from '../../types/portfolio';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function ProjectDetailModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [live, setLive] = useState(Boolean(project.demoUrl));
  const slide = project.slides?.[activeIndex];
  const mobileScreen = project.mediaKind === 'mobile' && (live || (!slide?.image.includes('travel-map') && !slide?.image.includes('home-hd')));
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  return (
    <dialog ref={dialogRef} aria-labelledby="project-detail-title" onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }} className="project-dialog">
      <header className="case-header">
        <div><p className="eyebrow">Project case study</p><h2 id="project-detail-title">{project.title}</h2></div>
        <button type="button" onClick={onClose} aria-label="상세보기 닫기" className="close-detail">×</button>
      </header>
      <div className="case-scroll">
        <section className="case-intro">
          <p className="case-lead">{project.summary}</p>
          <div className="case-meta"><span>{project.category === 'hackathon' ? '해커톤 팀 프로젝트' : '팀 프로젝트'} · {project.role}</span>{project.launched ? <span className="launch-badge">출시 완료</span> : null}{project.workPeriod ? <span>{project.workPeriod}</span> : null}</div>
        </section>
        <section className="case-section" aria-labelledby="case-screen-title">
          <div className="case-section-heading"><span className="eyebrow">01 / Product screens</span><h3 id="case-screen-title">{project.title === 'Focus AI' ? '집중 분석부터 함께 공부하는 경험까지.' : project.category === 'hackathon' ? '모임에서 사진 인증까지, 화면으로 확인하세요.' : '서비스를 직접 체험하고 화면을 확인하세요.'}</h3></div>
          {project.title === 'Focus AI' ? <p className="gallery-context">서비스 전체 기능을 소개하는 화면입니다. 제가 담당한 검색·정렬, 테마 및 UI 개선은 아래 구현 사례에서 구분해 설명합니다.</p> : null}
          <div className="screen-tabs" role="group" aria-label="프로젝트 화면 선택">
            {project.demoUrl ? <button type="button" aria-pressed={live} onClick={() => setLive(true)}>직접 체험 ↗</button> : null}
            {project.slides?.map((item, index) => <button type="button" key={item.title} aria-pressed={!live && index === activeIndex} onClick={() => { setActiveIndex(index); setLive(false); }}>{item.title}</button>)}
          </div>
          {slide ? <div className={'screen-layout ' + (mobileScreen ? 'screen-layout-mobile' : '')}>
            <div className={'screen-frame ' + (mobileScreen ? 'screen-frame-mobile' : 'screen-frame-desktop')}>
              <div className="screen-chrome"><span /><span /><span /><small>{live ? 'LIVE DEMO' : 'PROJECT CAPTURE'}</small></div>
              <div className="screen-viewport" key={live ? 'live' : slide.image}>
                {live && project.demoUrl ? <iframe title={project.title + ' 직접 체험'} src={project.demoUrl} /> : <a href={slide.image} target="_blank" rel="noreferrer" aria-label={slide.title + ' 원본 보기'}><img src={slide.image} alt={slide.alt} loading="lazy" /></a>}
              </div>
            </div>
            <div className="screen-copy"><p className="eyebrow">{live ? 'Interactive demo' : 'Screen ' + String(activeIndex + 1).padStart(2, '0')}</p><h4>{live ? '실제 서비스를 직접 체험하세요.' : slide.title}</h4><p>{live ? '화면 안에서 스크롤하고 메뉴를 눌러볼 수 있습니다. 개인 기록 작성에는 서비스 로그인이 필요합니다.' : slide.description}</p><p className="screen-hint">{live ? '외부 서비스의 네트워크 및 로그인 상태에 따라 일부 기능이 제한될 수 있습니다.' : '긴 화면은 프레임 안에서 스크롤할 수 있습니다.'}</p><a href={live ? project.demoUrl : slide.image} target="_blank" rel="noreferrer" className="evidence-link">{live ? '새 탭에서 체험 ↗' : '원본 크기로 보기 ↗'}</a></div>
          </div> : null}
        </section>
        <section className="case-section" aria-label="담당 역할과 기술 스택">
          {project.integration ? <aside className="integration-card integration-detail"><span className="eyebrow">Featured contribution / External API</span><h3>{project.integration.title}</h3><p>{project.integration.description}</p><div className="integration-links">{project.integration.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.title} ↗</a>)}</div></aside> : null}
          <div className="contribution-note"><span className="eyebrow">My contribution</span><p>{project.contribution}</p></div>
          <div className="flex flex-wrap gap-2">{project.techStack.map(tech => <Badge key={tech}>{tech}</Badge>)}</div>
        </section>
        <section className="case-section" aria-labelledby="case-work-title">
          <div className="case-section-heading"><span className="eyebrow">02 / Engineering</span><h3 id="case-work-title">문제를 정의하고, 근거로 해결했습니다.</h3></div>
          <div className="case-grid">{project.cases?.map((item, index) => (
            <article className="engineering-case" key={item.title}>
              <span className="case-number">0{index + 1}</span><h4>{item.title}</h4>
              <dl><div><dt>문제</dt><dd>{item.problem}</dd></div><div><dt>접근</dt><dd>{item.action}</dd></div><div className="case-result"><dt>결과</dt><dd>{item.result}</dd></div></dl>
              <a href={item.url} target="_blank" rel="noreferrer" className="evidence-link">변경 코드 확인 ↗</a>
            </article>
          ))}</div>
        </section>
        <section className="case-section case-reflection"><span className="eyebrow">03 / Takeaways</span><h3>다음 구현에도 이어갈 기준</h3>{project.details?.learned.map(item => <p key={item}>{item}</p>)}<div className="flex flex-wrap gap-3 mt-6">{project.githubUrl ? <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="secondary">GitHub 저장소 ↗</Button> : null}{project.demoUrl ? <Button href={project.demoUrl} target="_blank" rel="noreferrer">서비스 열기 ↗</Button> : null}</div></section>
      </div>
    </dialog>
  );
}
