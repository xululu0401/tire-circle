const test=require('node:test');const assert=require('node:assert/strict');const {parseSpec,compare}=require('../core.js');
test('parses common spec',()=>{const r=parseSpec('205/55R16');assert.equal(r.width,205);assert.equal(r.side,112.75);assert.ok(r.diam>630)});
test('comparison gives proportional speed',()=>{const r=compare('205/55R16','225/45R17');assert.ok(r.diamPct<1);assert.equal(Number(r.speedAt100.toFixed(2)),Number((100*r.diam/parseSpec('205/55R16').diam).toFixed(2))) });
test('format is case and whitespace tolerant',()=>assert.equal(parseSpec(' 205/55r16 ').raw,'205/55R16'));
test('rejects malformed and out of range',()=>{assert.throws(()=>parseSpec('205-55R16'));assert.throws(()=>parseSpec('20/100R16'))});
test('geometry invariants',()=>{for(let w of [165,205,315])for(let a of [35,55,75]){const r=parseSpec(`${w}/${a}R16`);assert.ok(r.side>0&&r.diam>r.rim*25.4&&r.circumference>0)}});
test('diameter change equals twice side change plus rim change',()=>{const a=parseSpec('205/55R16'),b=parseSpec('225/45R17');assert.ok(Math.abs((b.diam-a.diam)-((b.rim-a.rim)*25.4+2*(b.side-a.side)))<1e-9)});
