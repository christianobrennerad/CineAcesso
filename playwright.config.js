const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({
 testDir:'./tests/browser', workers:1, retries:0, outputDir:'artifacts/playwright-evidence',
 reporter:[['list'],['html',{outputFolder:'artifacts/playwright-report',open:'never'}],['json',{outputFile:'artifacts/playwright.json'}],['junit',{outputFile:'artifacts/playwright.xml'}]],
 use:{baseURL:'http://127.0.0.1:8000',screenshot:'only-on-failure',trace:'retain-on-failure',video:'retain-on-failure'},
 webServer:{command:'python server.py',url:'http://127.0.0.1:8000',reuseExistingServer:false,env:{CINE_TOKEN:'ci-test-token',CINE_DATA:'/tmp/sonora-browser-ci',IRIS_AI_ENABLED:'0'}}
});
