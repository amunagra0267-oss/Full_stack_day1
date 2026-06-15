/*

// PRIDICT OUTPUT


(Q1.)try { throw new Error('oops') }
catch(e) {
 console.log(e.message, e instanceof Error)
}
finally { console.log('done') }
ANs->
oops true
done

(Q2.)try { null.x }
catch(e) { console.log(e.constructor.name) }
ANs->TypeError


(Q3.)try {
  try { throw 42 }
  finally { console.log('inner') }
}
catch(e) { console.log('caught', e) }
finally { console.log('outer') }
ANs->
inner
caught 42
outer


(Q4.)function f() {
  try { return 1 }
  finally { return 2 }
}
console.log(f())
ANs->2

(Q5.)async function go() {
 try { await Promise.reject('bad') }
 catch(e) { console.log(e) }
 finally { console.log('fin') }
}
go()
ANs->
bad
fin

(Q6.)try { undeclaredVar }
catch(e) { console.log(e.constructor.name) }
ANs->ReferenceError

(Q7.)class AppError extends Error {
 constructor(msg, code) {
   super(msg);
   this.code = code;
 }
}

try {
 throw new AppError('fail',404)
}
catch(e){
 console.log(e.message,e.code,e instanceof Error)
}
ANs->fail 404 true

(Q8.)try {
 JSON.parse('{bad}')
}
catch(e){
 console.log(e instanceof SyntaxError)
}
ANs->true

(Q9.)Promise.resolve()
.then(() => { throw new Error('p') })
.catch(e => console.log('c', e.message));

try {
 throw new Error('s')
}
catch(e){
 console.log('s',e.message)
}
ANs->
s s
c p

(Q10.)const obj = {};
obj.foo.bar;
ANs->TypeError


(Q23.)const obj = {
 get val() {
   throw new Error('no')
 }
};

try {
 const { val } = obj;
}
catch(e){
 console.log(e.message)
}
//ANs->no

//(Q24.)function* gen() {
 try {
   yield 1;
   yield 2;
 }
 finally {
   yield 3;
 }
}

const g = gen();

console.log(
 g.next(),
 g.return('done'),
 g.next()
)
//ANs->{ value:1, done:false }
{ value:3, done:false }
{ value:'done', done:true }

//(Q25.)
//ANs->true true E

//(Q51.)
//ANs->SyntaxError

//(Q52.)
//ANs->SyntaxError

//(Q53.)
//ANs->HTTP 500
HttpError: HTTP 500

//(Q54.)
//ANs->const x = require('./a.js')



//(Q55.)
//ANs->true true false

(Q73.)
ANs->caught: sync


(Q85.)
ANs->range caught

(Q89.)
ANs->Custom: msg



*/


