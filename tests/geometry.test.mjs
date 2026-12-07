import test from 'node:test';
import assert from 'node:assert/strict';
import {dimensions} from '../geometry.mjs';
test('rotate and retain ratio',()=>assert.deepEqual(dimensions(100,50,200,90),{width:200,height:100,outWidth:100,outHeight:200}));
test('bounded output',()=>assert.equal(dimensions(1,100,4096).outHeight,4096));
test('invalid input',()=>assert.throws(()=>dimensions(0,20,10)));
