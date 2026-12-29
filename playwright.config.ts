import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'./tests/e2e',
 timeout:120_000,
 workers:2,
 use:{baseURL:'http://127.0.0.1:'+(process.env.TEST_PORT||4321)},
 projects:[{name:'chromium',use:{browserName:'chromium',channel:process.env.CHROME_CHANNEL,launchOptions:process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:undefined}},{name:'firefox',use:{browserName:'firefox'}},{name:'webkit',use:{browserName:'webkit'}}],
 webServer:process.env.EXTERNAL_PREVIEW==='1'?undefined:{command:'node tests/static.mjs',url:'http://127.0.0.1:4321',reuseExistingServer:!process.env.CI},
 reporter:[['list'],['json',{outputFile:'docs/browser-results-1.1.0.json'}]],
});
