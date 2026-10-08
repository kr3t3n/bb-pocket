// Interaction checks against the shared demo API. Every mutation is intercepted locally.
import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {existsSync} from 'node:fs';
const base=process.env.POCKET_TEST_URL||'http://127.0.0.1:8901';
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||(existsSync('/snap/bin/chromium')?'/snap/bin/chromium':undefined),args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const p=await ctx.newPage();const errors=[],posts=[],lists=[];
p.on('pageerror',e=>errors.push(e.message));
p.on('request',r=>{const u=new URL(r.url());if(u.pathname==='/api/threads')lists.push(u.search)});
await p.route('**/api/**',async r=>{const req=r.request(),u=new URL(req.url());if(req.method()!=='POST')return r.continue();
 let json={};const path=u.pathname;posts.push({path,body:path.endsWith('/attachments')?null:req.postDataJSON()});
 if(path.endsWith('/attachments'))json={id:'att-'+posts.length,name:decodeURIComponent(req.headers()['x-pocket-filename']),sizeBytes:2048};
 else if(path.endsWith('/send'))json={state:'sent'};
 else if(path==='/api/new-thread')json={state:'sent',threadId:'mock-created'};
 else if(path.endsWith('/action'))json={result:req.postDataJSON().action==='children'?{nonDeletedChildCount:0}:{}};
 else json={};
 await r.fulfill({json})});
const step=m=>console.log('✓ '+m);
try{
 await p.goto(base+'/#threads');await p.locator('[data-thread-card]').first().waitFor();
 // Usage header: icons and percentages only.
 await p.locator('.usagebar .usagepill').first().waitFor();const usageText=(await p.locator('.usagebar').innerText()).replace(/\s+/g,'');assert.match(usageText,/^(\d{1,3}%|—)+$/);assert.equal(await p.locator('.usagepill.stacked b').count(),2);assert.equal(await p.locator('.usagepill svg').count(),await p.locator('.usagepill').count());step('header usage shows icons and percentages only: '+usageText);
 const tones=await p.locator('.usagepill b').evaluateAll(bs=>bs.map(b=>[b.textContent,b.className]));for(const [t,c] of tones){const n=parseInt(t);if(Number.isFinite(n))assert.equal(c,n<=15?'usage-critical':n<=40?'usage-low':'usage-ok')}step('threshold colours: '+tones.map(t=>t.join('=')).join(', '));
 // Default automation exclusion, removable, combined filters.
 assert(lists.at(-1).includes('exclude=automation'));const countText=async()=>(await p.locator('.listhead span').first().innerText());const before=await countText();
 await p.getByRole('button',{name:'Remove exclude automation'}).click();await p.waitForFunction(b=>document.querySelector('.listhead span')?.textContent!==b,before);const after=await countText();assert.notEqual(before,after);assert(!lists.at(-1).includes('exclude=automation'));step(`automation exclusion removed: ${before} → ${after}`);
 await p.locator('[data-quick="running"]').click();await p.locator('[data-quick="unread"]').click();await p.waitForTimeout(400);assert(lists.at(-1).includes('status=running')&&lists.at(-1).includes('unread=true'));step('combined quick filters: running + unread');
 await p.locator('.filterbtn').click();await p.locator('#filterform').waitFor();await p.locator('.segopt:has(input[name="label:design"][value="include"])').click();await p.locator('.segopt:has(input[name="label:automation"][value="exclude"])').click();await p.getByRole('button',{name:'Apply filters'}).click();await p.waitForTimeout(400);assert(/include=design/.test(lists.at(-1))&&/exclude=automation/.test(lists.at(-1))&&/status=running/.test(lists.at(-1)));assert.equal(await p.locator('.filterbtn .badge').innerText(),'4');step('filter sheet adds label rules and keeps quick filters');
 await p.locator('.filterbtn').click();await p.locator('[data-action="reset"]').first().click();await p.waitForTimeout(400);assert(/exclude=automation/.test(lists.at(-1))&&!/status=running/.test(lists.at(-1)));step('reset restores default automation exclusion');
 await p.locator('#search').fill('keyboard');await p.waitForTimeout(500);assert(lists.at(-1).includes('q=keyboard'));assert((await p.locator('.rowtitle').count())>=1);await p.locator('#search').fill('');await p.waitForTimeout(400);step('search');
 // Overflow menu and long press.
 await p.locator('[data-thread-menu]').first().click();await p.locator('[data-thread-action="rename"]').waitFor();const items=await p.locator('.menuitem').allTextContents();assert(items.includes('Copy thread ID')&&items.includes('Delete'));await p.keyboard.press('Escape');
 const row=p.locator('[data-thread-card]').nth(1);const box=await row.boundingBox();await row.dispatchEvent('pointerdown',{button:0,isPrimary:true,pointerType:'touch',clientX:box.x+60,clientY:box.y+20});await p.waitForTimeout(650);await row.dispatchEvent('pointerup',{});await p.locator('[data-thread-action="rename"]').waitFor();assert.equal(await p.locator('.threadview').count(),0);
 await p.locator('[data-thread-action="rename"]').click();await p.locator('#thread-name').fill('Renamed by test');await p.getByRole('button',{name:'Save name'}).click();await p.waitForFunction(()=>!document.querySelector('#sheet').open);assert.deepEqual(posts.at(-1).body,{action:'rename',title:'Renamed by test'});step('overflow menu, long-press and rename (mocked)');
 await p.waitForTimeout(1100);await row.dispatchEvent('pointerdown',{button:0,isPrimary:true,pointerType:'touch',clientX:box.x+60,clientY:box.y+20});await row.dispatchEvent('pointermove',{clientX:box.x+60,clientY:box.y+60});await p.waitForTimeout(650);await row.dispatchEvent('pointerup',{});assert.equal(await p.locator('#sheet').evaluate(e=>e.open),false);step('long press cancels on movement');
 // Conversation, draft, attachments, send.
 await p.locator('[data-thread]').first().click();await p.locator('.message').first().waitFor();const tid=(await p.evaluate(()=>location.hash)).slice(8);
 await p.locator('#draft').fill('Persist me');await p.reload();await p.locator('.message').first().waitFor();assert.equal(await p.locator('#draft').inputValue(),'Persist me');step('draft persists across reload');
 await p.locator('#attachfiles').setInputFiles([{name:'notes.pdf',mimeType:'application/pdf',buffer:Buffer.from('pdf')}]);await p.locator('.draftfile').waitFor();await p.locator('#attachfiles').setInputFiles([{name:'photo.jpg',mimeType:'image/jpeg',buffer:Buffer.from('jpg')}]);await p.waitForFunction(()=>document.querySelectorAll('.draftfile').length===2);await p.getByRole('button',{name:'Remove photo.jpg'}).click();assert.equal(await p.locator('.draftfile').count(),1);step('attachment chips upload (mocked) and remove');
 await p.getByRole('button',{name:'Send message'}).click();await p.locator('.delivery.d-sent').waitFor();const sent=posts.find(x=>x.path.endsWith('/send'));assert.equal(sent.body.text,'Persist me');assert.equal(sent.body.attachmentIds.length,1);assert.equal(await p.locator('#draft').inputValue(),'');assert.equal(await p.locator('.draftfile').count(),0);step('send (mocked) with attachment, delivery card, draft cleared');
 await p.locator('[data-action="dismissdelivery"]').click();
 await p.locator('#draft').focus();await p.evaluate(()=>{Object.defineProperty(visualViewport,'height',{configurable:true,value:420});Object.defineProperty(visualViewport,'offsetTop',{configurable:true,value:90});visualViewport.dispatchEvent(new Event('resize'));visualViewport.dispatchEvent(new Event('scroll'))});await p.waitForTimeout(100);const cb=await p.locator('.composer').boundingBox();assert(Math.abs(cb.y+cb.height-510)<2,'composer bottom '+(cb.y+cb.height));step('composer sits on top of the simulated keyboard');
 await p.evaluate(()=>{Object.defineProperty(visualViewport,'height',{configurable:true,value:844});Object.defineProperty(visualViewport,'offsetTop',{configurable:true,value:0});visualViewport.dispatchEvent(new Event('resize'))});
 await p.locator('[data-action="threadmenu"]').click();await p.locator('[data-thread-action="pin"],[data-thread-action="unpin"]').first().waitFor();await p.keyboard.press('Escape');step('thread header overflow menu');
 await p.locator('[data-action="back"]').click();await p.locator('[data-thread-card]').first().waitFor();
 // New thread with all options.
 await p.locator('.fab').click();await p.locator('#new-model').waitFor();const provs=await p.locator('input[name="providerId"]').count();assert(provs>=1);
 if(provs>1){await p.locator('.segopt:has(input[name="providerId"])').nth(1).click();await p.waitForTimeout(600);await p.locator('#new-model').waitFor()}
 const eff=p.locator('input[name="reasoningLevel"]');if(await eff.count()>1)await p.locator('.segopt:has(input[name="reasoningLevel"])').last().click();const perm=p.locator('input[name="permissionMode"]');if(await perm.count()>1)await p.locator('.segopt:has(input[name="permissionMode"])').nth(1).click();
 await p.getByLabel('First message').fill('Start mocked work');await p.getByLabel('Title (optional)').fill('Mock title');await p.getByRole('button',{name:'Start thread'}).click();await p.waitForFunction(()=>location.hash==='#thread/mock-created');const create=posts.find(x=>x.path==='/api/new-thread').body;assert.equal(create.text,'Start mocked work');assert.equal(create.title,'Mock title');assert(create.model&&create.providerId);step(`new thread (mocked): ${create.providerId}/${create.model} effort=${create.reasoningLevel||'default'} perm=${create.permissionMode||'default'}`);
 // Tasks, projects with full acronyms.
 await p.goto(base+'/#tasks');await p.locator('[data-task]').first().waitFor();await p.locator('[data-quick-status="in_progress"]').click();await p.waitForTimeout(400);const st=await p.locator('.taskrow .state').allTextContents();assert(st.length&&st.every(s=>s==='In progress'));step('task quick status filter');
 await p.locator('[data-tab="projects"]').click();await p.locator('.projectcard').first().waitFor();const acr=await p.locator('.monogram').allTextContents();assert(acr.includes('RESEARCH')&&acr.includes('POCKET'));const clipped=await p.locator('.monogram').evaluateAll(ms=>ms.some(m=>m.scrollWidth>m.clientWidth));assert(!clipped);step('projects show full acronyms: '+acr.join(', '));
 // Share to Pocket receiving flow.
 await p.goto(base+'/#share?text='+encodeURIComponent('Shared link https://example.com'));await p.locator('.sharebanner').waitFor();await p.locator('[data-thread]').first().click();await p.locator('#draft').waitFor();assert.match(await p.locator('#draft').inputValue(),/Shared link https:\/\/example.com/);step('share text lands in the chosen thread draft');
 assert.equal(posts.filter(x=>!['/api/new-thread'].includes(x.path)&&!/\/(send|attachments|action)$/.test(x.path)).length,0);
 assert.deepEqual(errors,[]);console.log('PASS: all flows (mutations intercepted: '+posts.length+')');
}finally{await b.close()}
