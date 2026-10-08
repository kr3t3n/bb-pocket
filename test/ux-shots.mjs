// Screenshot tour against the shared demo API (POCKET_TEST_URL). Sends and creation are intercepted.
import {chromium} from '@playwright/test';import {existsSync,mkdirSync} from 'node:fs';
const base=process.env.POCKET_TEST_URL||'http://127.0.0.1:8901',out=process.env.SHOTS||'/tmp/opus-shots';mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||(existsSync('/snap/bin/chromium')?'/snap/bin/chromium':undefined),args:['--no-sandbox']});
const problems=[];
for(const width of (process.env.WIDTHS||'390,320').split(',').map(Number)){
 const ctx=await b.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});const p=await ctx.newPage();
 p.on('pageerror',e=>problems.push(width+' pageerror '+e.message));p.on('console',m=>{if(m.type()==='error')problems.push(width+' console '+m.text())});
 await p.route('**/api/thread/*/send',r=>r.fulfill({json:{state:'sent'}}));await p.route('**/api/new-thread',r=>r.fulfill({json:{state:'sent',threadId:'mock'}}));
 const shot=async name=>{await p.waitForTimeout(450);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)problems.push(`${width} ${name} overflow ${o}px`);await p.screenshot({path:`${out}/${width}-${name}.png`})};
 await p.goto(base+'/#threads');await p.locator('[data-thread-card]').first().waitFor();await p.waitForTimeout(800);await shot('threads');
 await p.locator('.usagebar').click();await shot('usage');await p.keyboard.press('Escape');
 await p.locator('.filterbtn').click();await shot('filters');await p.locator('.sheetbody').evaluate(e=>e.scrollTop=9999);await shot('filters-labels');await p.keyboard.press('Escape');
 await p.locator('[data-thread-menu]').first().click();await p.locator('[data-thread-action="pin"],[data-thread-action="unpin"]').first().waitFor();await shot('threadmenu');await p.keyboard.press('Escape');
 await p.locator('.brandbutton').click();await shot('appmenu');await p.locator('[data-action="share-setup"]').click();await shot('share');await p.keyboard.press('Escape');
 await p.locator('.fab').click();await p.locator('#new-model').waitFor();await p.waitForTimeout(500);await shot('newthread');await p.getByRole('button',{name:'Cancel'}).click();
 await p.locator('[data-thread]').first().click();await p.locator('.message').first().waitFor();await shot('conversation');
 await p.locator('#draft').fill('Draft text that should persist');await shot('composer');
 await p.goBack();await p.locator('[data-thread-card]').first().waitFor();
 await p.locator('[data-tab="tasks"]').click();await p.locator('[data-task]').first().waitFor();await shot('tasks');
 await p.locator('[data-task]').first().click();await p.locator('#taskcontent h1').waitFor();await shot('task');
 await p.locator('[data-action="back"]').click();await p.locator('[data-tab="projects"]').click();await p.locator('.projectcard').first().waitFor();await shot('projects');
 await ctx.close();
}
await b.close();console.log(problems.length?'PROBLEMS:\n'+problems.join('\n'):'OK: no overflow, no page errors');
