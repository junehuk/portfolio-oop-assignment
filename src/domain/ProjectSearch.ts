import { ProjectCatalog } from './ProjectCatalog.ts';
import type { Project } from './Project.ts';

/** 검색 조건만 소유한다. 원본 목록은 협력 객체에 요청한다. */
export class ProjectSearch {
  readonly #catalog: ProjectCatalog;
  #query = '';
  #tag: string | null = null;
  constructor(catalog: ProjectCatalog) { this.#catalog = catalog; }
  state(): { query: string; tag: string | null } { return { query: this.#query, tag: this.#tag }; }
  setQuery(query: string): void { this.#query = query; }
  setTag(tag: string | null): void {
    // 대입보다 검증을 먼저 수행하므로 실패해도 기존 상태가 유지된다.
    if (tag !== null && !this.tags().includes(tag)) throw new Error('등록되지 않은 기술 태그입니다.');
    this.#tag = tag;
  }
  reset(): void { this.#query = ''; this.#tag = null; }
  tags(): string[] { return this.#catalog.tags(); }
  results(): Project[] {
    return this.#catalog.all().filter(item => item.matches(this.#query) && (this.#tag === null || item.hasTag(this.#tag)));
  }
}
