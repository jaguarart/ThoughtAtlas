(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Atlas=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const LIMIT=500, WIDTH=1200, HEIGHT=800;
function empty(){return {version:1,nodes:[],edges:[]};}
function validate(input){
 if(!input||input.version!==1||!Array.isArray(input.nodes)||!Array.isArray(input.edges)||input.nodes.length>LIMIT||input.edges.length>3000)throw Error('Invalid or oversized atlas.');
 const ids=new Set();const nodes=input.nodes.map(n=>{if(!n||typeof n.id!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(n.id)||ids.has(n.id)||typeof n.title!=='string'||!n.title.trim()||n.title.length>120||typeof n.note!=='string'||n.note.length>5000||!Number.isFinite(n.x)||!Number.isFinite(n.y)||n.x<0||n.x>WIDTH-160||n.y<0||n.y>HEIGHT-60)throw Error('Invalid idea.');ids.add(n.id);return {id:n.id,title:n.title,note:n.note,x:n.x,y:n.y};});
 const pairs=new Set();const edges=input.edges.map(e=>{if(!e||!ids.has(e.from)||!ids.has(e.to)||e.from===e.to)throw Error('Invalid connection.');const key=[e.from,e.to].sort().join(':');if(pairs.has(key))throw Error('Duplicate connection.');pairs.add(key);return {from:e.from,to:e.to};});return {version:1,nodes,edges};
}
function add(g,n){return validate({...g,nodes:[...g.nodes,n]});}
function edit(g,id,patch){if(!g.nodes.some(n=>n.id===id))throw Error('Idea not found.');return validate({...g,nodes:g.nodes.map(n=>n.id===id?{...n,...patch,id}:n)});}
function remove(g,id){return validate({...g,nodes:g.nodes.filter(n=>n.id!==id),edges:g.edges.filter(e=>e.from!==id&&e.to!==id)});}
function connect(g,from,to){return validate({...g,edges:[...g.edges,{from,to}]});}
function disconnect(g,from,to){return validate({...g,edges:g.edges.filter(e=>!((e.from===from&&e.to===to)||(e.from===to&&e.to===from)))});}
function search(g,q){const term=q.trim().toLocaleLowerCase();return g.nodes.filter(n=>(n.title+'\n'+n.note).toLocaleLowerCase().includes(term));}
return {empty,validate,add,edit,remove,connect,disconnect,search,WIDTH,HEIGHT};
});
