import { useState } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { Section } from '../components/layout/Section';
import { ProjectCard } from '../components/portfolio/ProjectCard';
import { ProjectDetailModal } from '../components/portfolio/ProjectDetailModal';
import { Button } from '../components/ui/Button';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import type { Project } from '../types/portfolio';

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return (
    <div id="home" className="min-h-screen bg-white text-slate-900">
      <Header />
      <main>
        <section className="portfolio-hero">
          <div className="hero-main">
            <p className="eyebrow">Frontend Developer · 컴퓨터공학 전공</p>
            <h1 className="hero-identity"><span className="hero-name">이준혁</span><span className="hero-name-ending">입니다.</span></h1>
            <h2 className="hero-statement">사용자 경험을 구현하고,<br />서비스를 출시까지 이어갑니다.</h2>
            <p className="hero-description">React와 TypeScript로 여행 서비스 ‘여기도’의<br className="hidden sm:block" /> 기록·지도 기능을 개발하고 팀과 함께 출시했습니다.<br />Spring Boot를 활용한 백엔드 개발도 다룹니다.</p>
            <div className="flex flex-wrap gap-3 mt-8"><Button href="#projects">프로젝트 살펴보기 ↓</Button><Button href={'mailto:' + profile.email} variant="secondary">이메일 보내기 ↗</Button></div>
            <p className="hero-footnote">React / TypeScript / Spring Boot</p>
          </div>
          <a href="#projects" className="hero-proof">
            <p className="eyebrow">Launched service · 출시 완료</p><h2 className="hero-service-name">여기도</h2><p className="hero-service-summary">여행을 탐색하고 기록하는 서비스.<br />팀과 함께 개발하고 출시했습니다.</p><div className="launch-proof"><strong>31 → 0</strong><span>271개 지역 매칭 전수 검사 오류 개선</span></div><span className="evidence-link">담당 역할과 출시 서비스 살펴보기 ↙</span>
          </a>
        </section>
        <Section id="projects" title="Selected Projects" description="출시 서비스 · 해커톤 · 팀 프로젝트에서 맡은 기능과 해결한 문제를 소개합니다.">
          <div className="grid gap-10">{projects.map((project, index) => <ProjectCard key={project.title} index={index} project={project} onOpenDetails={setSelectedProject} />)}</div>
        </Section>
        <div className="approach-background">
          <Section id="about" title="How I Work" description="구현에서 끝내지 않고, 데이터가 흐르는 경로를 확인합니다.">
            <div className="working-grid">
              <article><span className="eyebrow">01 / Trace</span><h3>증상에서 요청까지 추적</h3><p>화면의 이상을 API 응답, 상태 변환, 저장 요청으로 나눠 확인합니다. 지역 API의 올바른 ID를 하드코딩이 덮어쓰던 원인도 이 흐름에서 찾았습니다.</p></article>
              <article><span className="eyebrow">02 / Preserve</span><h3>사용자가 만든 데이터 보호</h3><p>값을 불러오지 못한 상태와 사용자가 지운 상태를 구분합니다. 편집 상태의 복원 실패가 삭제 요청으로 이어지지 않도록 데이터 계약을 명시합니다.</p></article>
              <article><span className="eyebrow">03 / Verify</span><h3>예외 흐름까지 검증</h3><p>정상 저장뿐 아니라 계정 전환, 조회 실패, 버전 충돌을 확인합니다. 데이터 변환 단위 테스트와 API 모킹 기반 브라우저 테스트로 회귀를 확인했습니다.</p></article>
            </div>
          </Section>
        </div>
        <Section id="skills" title="Tech Stack" description="프론트엔드를 중심으로, Spring Boot를 활용한 백엔드 개발도 다룹니다.">
          <div className="skills-context">
            <article><h3>React · TypeScript</h3><p>여기도의 다단계 여행 기록 작성과 편집 화면을 구현하고, API 응답을 화면에서 사용하는 타입과 상태로 연결했습니다.</p><a href="https://github.com/yeogido/frontend/pull/184" target="_blank" rel="noreferrer">여행 기록 API 연동 ↗</a></article>
            <article><h3>TanStack Query · API</h3><p>지도 조회 캐시를 사용자·인증 세션 기준으로 분리하고, 기록 변경 후 지도 갱신과 수정 버전 검증을 처리했습니다.</p><a href="https://github.com/yeogido/frontend/pull/480" target="_blank" rel="noreferrer">캐시와 수정 일관성 ↗</a></article>
            <article><h3>JavaScript · CSS</h3><p>Focus AI에서 게시글의 검색·정렬 상태와 렌더링을 분리하고, 테마 변수와 반응형 레이아웃을 여러 화면에 적용했습니다.</p><a href="https://github.com/junehuk/FocusAI/commit/98bcaf5f1e8a68a7d65dc50a789760def00cfe5d" target="_blank" rel="noreferrer">커뮤니티 탐색 구현 ↗</a></article>
            <article><span className="eyebrow">Backend</span><h3>Spring Boot</h3><p>Spring Boot를 활용한 백엔드 개발이 가능합니다. 프론트엔드와 함께 서버 측 개발까지 다루며 구현 범위를 넓히고 있습니다.</p></article>
          </div>
        </Section>
        <section id="contact" className="contact-section"><div><p className="eyebrow">Let's build together</p><h2>함께 만들고 개선할<br />기회를 기다립니다.</h2><p>프로젝트와 프론트엔드 개발에 대해 이야기 나눠요.</p></div><div className="contact-links"><a href={'mailto:' + profile.email}>{profile.email} ↗</a><a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub / junehuk ↗</a></div></section>
      </main>
      <Footer />
      {selectedProject ? <ProjectDetailModal key={selectedProject.title} project={selectedProject} onClose={() => setSelectedProject(null)} /> : null}
    </div>
  );
}
