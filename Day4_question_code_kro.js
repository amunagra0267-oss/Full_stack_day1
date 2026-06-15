// CODE KRO

//Q11-> 
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

class NetworkError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "NetworkError";
    this.statusCode = statusCode;
  }
}

class AuthError extends Error {
  constructor(message, userId) {
    super(message);
    this.name = "AuthError";
    this.userId = userId;
  }
}

function handle(err) {
  if (err instanceof ValidationError) {
    console.log("Field:", err.field);
  } else if (err instanceof NetworkError) {
    console.log("Status:", err.statusCode);
  } else if (err instanceof AuthError) {
    console.log("User:", err.userId);
  }
}


//Q12->
class DivisionByZeroError extends Error {
  constructor() {
    super("Cannot divide by zero");
    this.name = "DivisionByZeroError";
  }
}

function safeDiv(a, b) {
  try {
    if (b === 0) {
      throw new DivisionByZeroError();
    }

    return a / b;
  } catch (err) {
    console.log(err.message);
  }
}

console.log(safeDiv(10, 2));
console.log(safeDiv(10, 0));

//Q13->

class MaxRetriesError extends Error {
  constructor(attempts) {
    super(`Failed after ${attempts} attempts`);
    this.attempts = attempts;
  }
}

async function retry(fn, times) {
  let attempt = 0;

  while (attempt < times) {
    try {
      return await fn();
    } catch (err) {
      attempt++;
      console.log(`Attempt ${attempt}:`, err.message);
    }
  }

  throw new MaxRetriesError(attempt);
}


//Q14->
export const add = (a,b)=>a+b;
export const sub = (a,b)=>a-b;
export const mul = (a,b)=>a*b;

export function div(a,b){
  if(b===0){
    throw new Error("Divide by zero");
  }
  return a/b;
}
// main.js
import {add,sub,mul,div} from "./mathUtils.js";

console.log(add(10,5));
console.log(sub(10,5));
console.log(mul(10,5));
console.log(div(10,5));


//Q15->
//logger.js
function log(level,msg){
  console.log(`[${level}] ${msg}`);
}

module.exports = log;

//app.js
const log = require("./logger");

log("INFO","Server Started");


//Q16->
class PluginNotFoundError extends Error {
  constructor(plugin) {
    super(`Plugin ${plugin} not found`);
  }
}

async function loadPlugin(name) {
  try {
    return await import(`./plugins/${name}.js`);
  } catch {
    throw new PluginNotFoundError(name);
  }
}


//Q17->
//config.js
const config = {
  env:"development",
  port:3000,
  dbUrl:"mongodb://localhost"
};

export default config;

//main.js
import config from "./config.js";

for(let key in config){
  if(!config[key]){
    throw new Error(`${key} missing`);
  }
}

console.log(config);



//Q18->
async function errorBoundary(fn){

  try{
    const result = await fn();

    return {
      ok:true,
      data:result
    };

  }catch(err){

    return {
      ok:false,
      error:err.message
    };
  }
}


//Q19->



//Q20->
class TimeoutError extends Error {
  constructor() {
    super("Request Timeout");
  }
}

async function fetchWithTimeout(url, ms) {

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, ms);

  try {

    const res = await fetch(url,{
      signal:controller.signal
    });

    clearTimeout(timeout);

    return res;

  } catch(err){

    if(err.name==="AbortError"){
      throw new TimeoutError();
    }

    throw err;
  }
}



//Q21->
class EventEmitter {

  constructor() {
    this.events = {};
  }

  on(event, cb) {
    if (!this.events[event]) {
      this.events[event] = [];
    }

    this.events[event].push(cb);
  }

  off(event, cb) {
    this.events[event] =
      this.events[event].filter(fn => fn !== cb);
  }

  emit(event, ...args) {

    if (!this.events[event]) return;

    this.events[event].forEach(fn => {

      try {
        fn(...args);
      } catch(err) {
        console.error(err);
      }

    });
  }
}



//Q22->
function parseJSON(str){

  try{

    return JSON.parse(str);

  }catch(err){

    console.error(err.message);
    return null;

  }finally{

    console.log("Parsing Complete");
  }
}



//Q61->
class PipelineError extends Error {
  constructor(index,msg){
    super(msg);
    this.step=index;
  }
}

function pipe(...fns){

  return async function(input){

    let result=input;

    for(let i=0;i<fns.length;i++){

      try{

        result=await fns[i](result);

      }catch(err){

        throw new PipelineError(i,err.message);
      }
    }

    return result;
  };
}

//Q62->

async function tryCatch(fn,fallback){

  try{

    return await fn();

  }catch(err){

    return typeof fallback==="function"
      ? fallback(err)
      : fallback;
  }
}

//Q63->
class Config {

  constructor(){

    if(Config.instance){
      return Config.instance;
    }

    this.env="prod";

    Config.instance=this;
  }
}

const a=new Config();
const b=new Config();

console.log(a===b);

//Q64->
// user.js
export const age = 20;

export default "Ammu";

//main.js
import name,{age} from "./user.js";

console.log(name);
console.log(age);

//Q65->
class KeyNotFoundError extends Error {}

class SafeMap {

  constructor(){
    this.map=new Map();
  }

  set(key,val){
    this.map.set(key,val);
  }

  get(key,defaultVal){
    return this.map.has(key)
      ? this.map.get(key)
      : defaultVal;
  }

  getOrThrow(key){

    if(!this.map.has(key)){
      throw new KeyNotFoundError("Key Missing");
    }

    return this.map.get(key);
  }

  has(key){
    return this.map.has(key);
  }

  delete(key){
    return this.map.delete(key);
  }
}

//Q71->
class Result {

  constructor(value,error){
    this.value=value;
    this.error=error;
  }

  static ok(v){
    return new Result(v,null);
  }

  static err(e){
    return new Result(null,e);
  }

  map(fn){
    if(this.error) return this;

    return Result.ok(fn(this.value));
  }

  getOrElse(def){
    return this.error
      ? def
      : this.value;
  }

  isOk(){
    return !this.error;
  }
}

