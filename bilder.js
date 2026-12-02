(function(){
var css=".tile{background-size:cover;background-position:center}.tile.ph{color:#fff;min-height:120px}.tile.ph .tc{color:#e8ede8}.item{align-items:flex-start}.pic{flex:none;width:84px;height:84px;object-fit:cover;border-radius:10px;background:var(--chip)}.fn{display:block;font:12px monospace;color:var(--sand);margin-top:4px;word-break:break-all}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function slug(s){return s.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
var show=/[?&]namen/.test(location.search);
var B="bilder/";
document.querySelectorAll(".tile").forEach(function(t){
  var f=B+slug(t.querySelector(".tn").textContent)+"/kachel.jpg";
  if(show){var s=document.createElement("small");s.className="fn";s.textContent=f;t.appendChild(s)}
  var im=new Image();
  im.onload=function(){t.classList.add("ph");t.style.backgroundImage="linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.7)),url("+f+")"};
  im.src=f;
});
document.querySelectorAll(".item").forEach(function(it){
  var cat=slug(it.closest("section").querySelector("h2").textContent);
  var n=it.querySelector(".nr"),nr=n?n.textContent:"";
  var name=it.querySelector(".t").textContent.slice(nr.length);
  var f=B+cat+"/"+(nr||slug(name))+".jpg";
  var txt=it.firstElementChild;
  if(show){var s=document.createElement("small");s.className="fn";s.textContent=f;txt.appendChild(s)}
  var img=document.createElement("img");
  img.className="pic";img.loading="lazy";img.alt="";img.src=f;
  img.onerror=function(){img.remove()};
  it.insertBefore(img,txt);
});
var hd=document.querySelector("header");
var hf=B+"header.jpg";
if(show){var hs=document.createElement("small");hs.className="fn";hs.textContent=hf;hd.appendChild(hs)}
var hi=new Image();
hi.onload=function(){hd.style.backgroundImage="linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.6)),url("+hf+")";hd.style.backgroundSize="cover";hd.style.backgroundPosition="center"};
hi.src=hf;
})();