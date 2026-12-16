import { Project } from './Project.ts';

/** 등록 순서를 유지하는 원본 목록. 등록은 검증 후에만 반영한다. */
export class ProjectCatalog {
  readonly #items = new Map<string, Project>();
  constructor(items: Project[] = []) { items.forEach(item => this.add(item)); }
  add(project: Project): void {
    if (this.#items.has(project.id)) throw new Error('이미 등록된 프로젝트 ID입니다.');
    this.#items.set(project.id, project);
  }
  all(): Project[] { return [...this.#items.values()]; }
  tags(): string[] {
    return [...new Set(this.all().flatMap(item => item.toView().techStack))];
  }
}
