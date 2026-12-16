import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({channel: 'chrome', headless: true});
const page = await browser.newPage({viewport: {width: 1440, height: 1000}});
const rows = [], errors = [];
page.on('pageerror', e => errors.push(e.message));
const cards = () => page.locator('#projects article.project-editorial');
async function check(id, request, expected, action) { await action(); rows.push({id, request, expected, actual: 'PASS'}); }
try {
 await page.goto(process.env.TEST_URL || 'http://127.0.0.1:5186/portfolio-oop-assignment/dist/', {waitUntil: 'networkidle'});
 await check('B01', '초기 화면', '여기도, 칸칸, Focus AI 순서로 3개', async () => {
  assert.deepEqual(await cards().locator('h3').allTextContents(), ['여기도', '칸칸', 'Focus AI']);
 });
 await page.locator('#projects').scrollIntoViewIfNeeded();
 await page.waitForTimeout(500);
 await page.screenshot({path: 'docs/evidence/desktop.png'});
 await check('B02', '검색어 FOCUS', 'Focus AI 1개', async () => {
  await page.getByLabel('프로젝트 검색', {exact:true}).fill('  FOCUS  '); assert.equal(await cards().count(), 1); assert.equal(await cards().locator('h3').innerText(), 'Focus AI');
 });
 await check('B03', 'FOCUS 검색과 React 태그', '검색 결과 없음', async () => {
  await page.getByRole('button', {name: 'React', exact:true}).click(); assert.equal(await cards().count(), 0); assert.equal(await page.getByText('검색 결과가 없습니다.', {exact:true}).isVisible(), true);
 });
 await page.screenshot({path: 'docs/evidence/empty.png'});
 await check('B04', '조건 초기화', '검색어와 태그 해제, 원래 3개 복원', async () => {
  await page.getByRole('button', {name: '조건 초기화'}).click(); assert.equal(await page.getByLabel('프로젝트 검색', {exact:true}).inputValue(), ''); assert.equal(await cards().count(), 3);
  assert.equal(await page.getByRole('button', {name:'전체',exact:true}).getAttribute('aria-pressed'), 'true');
 });
 await check('B05', 'JavaScript 태그를 두 번 클릭', '첫 클릭 Focus AI만, 재클릭 전체', async () => {
  const tag=page.getByRole('button',{name:'JavaScript',exact:true}); await tag.click(); assert.equal(await cards().locator('h3').innerText(), 'Focus AI'); await tag.click(); assert.equal(await cards().count(),3);
 });
 await check('B06', '필터 후 상세보기와 이미지 탭, Escape 닫기', '상세 제목·이미지 표시, 닫은 후 필터 유지', async () => {
  await page.getByRole('button',{name:'JavaScript',exact:true}).click(); await page.getByRole('button',{name:'Focus AI 사례 읽기 ↗'}).click();
  assert.equal(await page.locator('dialog[open] h2').innerText(), 'Focus AI');
  await page.getByRole('button',{name:'커뮤니티 탐색',exact:true}).click();
  assert.equal(await page.locator('dialog .screen-viewport img').getAttribute('alt'), 'Focus AI 게시글 검색·정렬·인기글 커뮤니티');
  await page.keyboard.press('Escape'); assert.equal(await page.locator('dialog[open]').count(),0); assert.equal(await cards().count(),1);
 });
 await page.getByRole('button',{name:'조건 초기화'}).click();
 await check('B07', '저장소 하위 경로 이미지 로딩', '프로젝트 대표 이미지 3개 정상 로딩', async () => {
  await cards().last().scrollIntoViewIfNeeded();
  await page.waitForFunction(() => [...document.querySelectorAll('#projects .project-preview img')].every(img=>img.complete && img.naturalWidth>0));
 });
 await check('B08', '390px 모바일 화면 검색', '가로 넘침 없이 검색 가능', async () => {
  await page.setViewportSize({width:390,height:844}); await page.locator('#projects').scrollIntoViewIfNeeded();
  await page.getByLabel('프로젝트 검색',{exact:true}).fill('칸칸'); assert.equal(await cards().locator('h3').innerText(),'칸칸');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
  await page.screenshot({path:'docs/evidence/mobile.png'});
 });
 assert.deepEqual(errors,[]);
 rows.push({id:'B09',request:'브라우저 런타임 오류',expected:'0건',actual:'PASS'});
 console.log(JSON.stringify(rows,null,2));
 await writeFile('docs/evidence/browser-results.json',JSON.stringify({date:'2026-12-16',url:page.url(),browser:await browser.version(),results:rows,errors},null,2));
} finally { await browser.close(); }
