import type { Project as ProjectView } from '../types/portfolio.ts';

/** 콘텐츠의 유효성과 외부 변경으로부터의 보호를 책임진다. */
export class Project {
  readonly #id: string;
  readonly #data: ProjectView;

  constructor(id: string, data: ProjectView) {
    if (!id.trim()) throw new Error('프로젝트 ID가 필요합니다.');
    if (!data.title.trim()) throw new Error('프로젝트 제목이 필요합니다.');
    if (data.techStack.some(tag => !tag.trim())) throw new Error('빈 기술 태그는 사용할 수 없습니다.');
    this.#id = id.trim();
    this.#data = structuredClone(data);
    this.#data.title = data.title.trim();
    this.#data.techStack = [...new Set(data.techStack.map(tag => tag.trim()))];
  }

  get id(): string { return this.#id; }
  /** ID, 콘텐츠 자체를 바꾸는 setter는 제공하지 않는다. */
  toView(): ProjectView { return structuredClone(this.#data); }
  hasTag(tag: string): boolean { return this.#data.techStack.includes(tag); }
  matches(query: string): boolean {
    const text = [this.#data.title, this.#data.summary, ...this.#data.description, ...this.#data.techStack].join(' ').toLocaleLowerCase();
    return text.includes(query.trim().toLocaleLowerCase());
  }
}
