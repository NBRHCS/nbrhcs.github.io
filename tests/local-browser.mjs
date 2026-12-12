import {spawn} from 'node:child_process';
import {server} from './static.mjs';
try {
 const child=spawn(process.execPath,['node_modules/@playwright/test/cli.js','test',...process.argv.slice(2)],{stdio:'inherit',env:{...process.env,EXTERNAL_PREVIEW:'1'}});
 process.exitCode=await new Promise((resolve,reject)=>{child.once('error',reject);child.once('exit',code=>resolve(code??1))});
}finally{server.close()}