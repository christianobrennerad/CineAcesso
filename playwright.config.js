const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests/browser',use:{baseURL:'http://127.0.0.1:8000'},webServer:{command:'python server.py',url:'http://127.0.0.1:8000',reuseExistingServer:false,env:{CINE_TOKEN:'ci-test-token',CINE_DATA:'/tmp/sonora-browser-ci'}}});
