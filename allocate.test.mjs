import {allocate} from './allocate.mjs';import assert from 'node:assert/strict';import test from 'node:test';
const p=(id,capacity,skills=[])=>({id,name:id,capacity,skills}),t=(id,effort,skill='')=>({id,name:id,effort,skill});
test('respects required skills',()=>{const r=allocate([p('a',5,['design']),p('b',5,['code'])],[t('x',3,'code')]);assert.equal(r.members[1].items[0].id,'x')});
test('never exceeds capacity and warns about insufficient capacity',()=>{let r=allocate([p('a',4),p('b',4)],[t('x',5),t('y',4),t('z',4)]);assert.equal(r.unassigned.length,1);assert.ok(r.members.every(m=>m.used<=m.capacity))});
test('balances relative load',()=>{let r=allocate([p('a',10),p('b',10)],[t('1',3),t('2',3)]);assert.deepEqual(r.members.map(m=>m.used),[3,3])});
test('explains missing skill',()=>assert.equal(allocate([p('a',5)],[t('x',1,'design')]).unassigned[0].reason,'No matching skill'));
test('does not mutate input and rejects invalid data',()=>{const people=[p('a',4)],tasks=[t('x',3)];const before=JSON.stringify({people,tasks});allocate(people,tasks);assert.equal(JSON.stringify({people,tasks}),before);assert.throws(()=>allocate([p('a',0)],tasks))});
