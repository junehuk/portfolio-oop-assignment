import test from 'node:test';
import assert from 'node:assert/strict';
import { Project } from '../src/domain/Project.ts';
import { ProjectCatalog } from '../src/domain/ProjectCatalog.ts';
import { ProjectSearch } from '../src/domain/ProjectSearch.ts';
const data = (title, techStack) => ({title, techStack, summary: title + ' 소개', description: [], features: []});
const make = () => new ProjectCatalog([new Project('travel', data('여기도', ['React', 'TypeScript'])), new Project('focus', data('Focus AI', ['JavaScript', 'CSS']))]);
const ids = result => result.map(p => p.id);
test('T01: 공백 제목과 ID, 빈 태그를 거부한다', () => {
  assert.throws(() => new Project('x', data('  ', ['React'])));
  assert.throws(() => new Project(' ', data('정상', ['React'])));
  assert.throws(() => new Project('x', data('정상', [' '])));
});
test('T02: 외부 원본과 반환 스냅샷 수정이 객체를 오염시키지 않는다', () => {
  const source = data('여기도', ['React']); const p = new Project('x', source);
  source.techStack.push('CSS'); const view = p.toView(); view.title = '변경'; view.techStack.push('Vue');
  assert.equal(p.toView().title, '여기도'); assert.deepEqual(p.toView().techStack, ['React']);
});
test('T03: 중복 ID 등록 거부 후 기존 목록을 유지한다', () => {
  const catalog = make(); assert.throws(() => catalog.add(new Project('travel', data('중복', ['CSS']))));
  assert.deepEqual(ids(catalog.all()), ['travel', 'focus']);
});
test('T04: 제목·소개·기술을 대소문자/앞뒤 공백 없이 검색한다', () => {
  const search = new ProjectSearch(make()); search.setQuery('  FOCUS  '); assert.deepEqual(ids(search.results()), ['focus']);
  search.setQuery('typescript'); assert.deepEqual(ids(search.results()), ['travel']);
  search.setQuery('여기도 소개'); assert.deepEqual(ids(search.results()), ['travel']);
});
test('T05: 검색과 태그는 AND 조건이며 무결과를 빈 배열로 돌려준다', () => {
  const search = new ProjectSearch(make()); search.setQuery('Focus'); search.setTag('React'); assert.deepEqual(search.results(), []);
});
test('T06: 초기화는 원래 순서의 전체 목록을 복구한다', () => {
  const search = new ProjectSearch(make()); search.setTag('CSS'); search.setQuery('없는 검색어'); search.reset();
  assert.deepEqual(search.state(), {query: '', tag: null}); assert.deepEqual(ids(search.results()), ['travel', 'focus']);
});
test('T07: 존재하지 않는 태그 요청은 기존의 유효한 상태와 결과를 유지한다', () => {
  const search = new ProjectSearch(make()); search.setTag('React'); search.setQuery('여기');
  assert.throws(() => search.setTag('없는기술')); assert.deepEqual(search.state(), {query: '여기', tag: 'React'});
  assert.deepEqual(ids(search.results()), ['travel']);
});
test('T08: 검색이나 반환 배열 변경이 원본 목록에 영향을 주지 않는다', () => {
  const catalog = make(); const search = new ProjectSearch(catalog); search.setTag('CSS'); search.results().pop(); catalog.all().reverse();
  assert.deepEqual(ids(catalog.all()), ['travel', 'focus']); assert.deepEqual(ids(search.results()), ['focus']);
});
test('T09: 빈 목록의 검색·초기화가 안전하다', () => {
  const search = new ProjectSearch(new ProjectCatalog()); search.setQuery('React'); assert.deepEqual(search.results(), []);
  search.reset(); assert.deepEqual(search.tags(), []); assert.deepEqual(search.results(), []);
});
test('T10: 새 프로젝트 등록 시 기존 탐색 객체가 새 태그와 결과를 제공한다', () => {
  const catalog = make(); const search = new ProjectSearch(catalog); catalog.add(new Project('new', data('새 프로젝트', ['Spring Boot'])));
  assert.ok(search.tags().includes('Spring Boot')); search.setTag('Spring Boot'); assert.deepEqual(ids(search.results()), ['new']);
  search.reset(); assert.deepEqual(ids(search.results()), ['travel', 'focus', 'new']);
});
test('T11: 서로 다른 검색 객체의 상태가 독립적이다', () => {
  const catalog = make(); const a = new ProjectSearch(catalog), b = new ProjectSearch(catalog); a.setTag('CSS');
  assert.deepEqual(ids(b.results()), ['travel', 'focus']); assert.deepEqual(b.state(), {query: '', tag: null});
});
test('T12: 태그 공백/중복을 정리하고 부분 일치 태그는 허용하지 않는다', () => {
  const p = new Project('x', data('제목', [' React ', 'React', 'TypeScript'])); assert.deepEqual(p.toView().techStack, ['React', 'TypeScript']);
  const s = new ProjectSearch(new ProjectCatalog([p])); assert.throws(() => s.setTag('Reac')); s.setTag('React'); assert.deepEqual(ids(s.results()), ['x']);
});

test('T13: 실제 포트폴리오 데이터가 검증을 통과하고 상세 콘텐츠를 보존한다', async () => {
  const { projects } = await import('../src/data/projects.ts');
  const catalog = new ProjectCatalog(projects.map(p => new Project(p.id, p)));
  assert.deepEqual(ids(catalog.all()), ['yeogido', 'kankan', 'focus-ai']);
  const search = new ProjectSearch(catalog); search.setTag('JavaScript');
  assert.equal(search.results()[0].toView().title, 'Focus AI');
  assert.deepEqual(catalog.all()[0].toView().cases, projects[0].cases);
});
