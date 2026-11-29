(()=>{
const prefix='gryphon-app-local:v1:230076cd-9607-4d3b-96a3-1ffe7b1bf322:';
window.gryphon={storage:{
get:async key=>JSON.parse(localStorage.getItem(prefix+key)||'null'),
set:async(key,value)=>{localStorage.setItem(prefix+key,JSON.stringify(value));return value},
remove:async key=>{localStorage.removeItem(prefix+key)}}};
})();