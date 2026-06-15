// mini project

//Q76

function analyze(code){

  return {

    tryCatch:
      (code.match(/try\s*{/g)||[]).length,

    imports:
      (code.match(/import\s/g)||[]).length,

    exports:
      (code.match(/export\s/g)||[]).length
  };
}

const result=analyze(sourceCode);

console.log(result);


//Q77->
const box =
document.getElementById("errors");

function addError(type,msg,stack){

  const div =
  document.createElement("div");

  div.innerHTML=`
    <h4>${type}</h4>
    <p>${msg}</p>
    <small>${new Date()}</small>
  `;

  box.prepend(div);
}

window.onerror =
(msg,url,line,col,error)=>{
  addError(
    "Error",
    msg,
    error?.stack
  );
};

window.addEventListener(
"unhandledrejection",
e=>{
  addError(
   "Promise",
   e.reason
  );
});

document
.getElementById("clear")
.onclick=()=>{
  box.innerHTML="";
};

//Q80->

class PluginNotFoundError extends Error {}

class PluginManager {

  constructor(){
    this.plugins={};
  }

  register(name,module){
    this.plugins[name]=module;
  }

  run(name,...args){

    if(!this.plugins[name]){
      throw new PluginNotFoundError();
    }

    return this.plugins[name](...args);
  }

  unregister(name){
    delete this.plugins[name];
  }
}

const pm=new PluginManager();

pm.register("sum",(a,b)=>a+b);

pm.register("mul",(a,b)=>a*b);

pm.register("hello",
(name)=>`Hello ${name}`);

console.log(
 pm.run("sum",5,10)
);

//Q94->

function withErrorLogging(fn){

  return function(...args){

    try{

      return fn(...args);

    }catch(err){

      console.log({
        fnName:fn.name,
        args,
        error:err.message,
        timestamp:new Date()
      });

      throw err;
    }
  };
}

//Q