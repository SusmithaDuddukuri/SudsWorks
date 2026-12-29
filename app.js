(function(){
const $=s=>document.querySelector(s), app=$('#app');
const USERS={admin:{pass:'admin123',role:'Admin'},sales:{pass:'sales123',role:'Sales'},production:{pass:'prod123',role:'Production'}};
const ACCESS={Admin:['dashboard','products','materials','production','sales','customers','archive'],Sales:['dashboard','products','sales','customers','archive'],Production:['dashboard','products','materials','production']};
const seed={products:[{n:'Neem soap',price:35,stock:400},{n:'Sandal soap',price:55,stock:250},{n:'Aloe soap',price:40,stock:40},{n:'Charcoal soap',price:60,stock:180}],
materials:[{n:'Coconut oil (kg)',q:500},{n:'Lye (kg)',q:120},{n:'Fragrance (L)',q:40}],
customers:[{n:'Sri Traders',phone:'9000000001'},{n:'City Mart',phone:'9000000002'}],orders:[],batches:[]};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let db=read('soapdb',seed), user=read('soapuser',null), timer;
window.ARCHIVE=window.ARCHIVE||{};
const save=()=>write('soapdb',db);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const say=t=>{$('#msg').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#msg').textContent='',2500)};
const table=(head,rows)=>`<div class="scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr><td>${r.join('</td><td>')}</td></tr>`).join('')||'<tr><td>Nothing here yet.</td></tr>'}</table></div>`;
const options=a=>a.map((x,i)=>`<option value="${i}">${esc(x.n)}</option>`).join('');
const field=(name,label,type='text')=>`<input name="${name}" type="${type}" placeholder="${label}" aria-label="${label}" ${type==='number'?'min="1" step="1"':''} required>`;
const onSubmit=(id,fn)=>{const f=$(id);if(f)f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));if(Object.values(d).some(v=>!v.trim()))return say('Fill in every field');fn(d)}};
const each=(sel,fn)=>app.querySelectorAll(sel).forEach(b=>b.onclick=()=>fn(+b.dataset.i));
const admin=()=>user.role==='Admin';
const pages={
dashboard(){
 const sum=db.orders.reduce((t,o)=>t+o.total,0),low=db.products.filter(p=>p.stock<50),short=db.materials.filter(m=>m.q<50);
 const stat=(to,value,label)=>`<a class="stat" href="#/${to}"><strong>${value}</strong><span>${label}</span></a>`;
 const bars=(title,list)=>`<section class="panel"><h2>${title}</h2>${list.map(([n,v])=>`<div class="bar"><span>${esc(n)}</span><i><b style="width:${Math.min(100,v/5)}%"></b></i><em>${v}</em></div>`).join('')}</section>`;
 const orders=`<section class="panel"><h2>Recent orders</h2>${table(['Invoice','Customer','Total ₹'],db.orders.slice(0,5).map(o=>[o.id,esc(o.c),o.total]))}</section>`;
 const view={
  Admin:['Factory overview',stat('sales','₹'+sum,'new sales')+stat('products',db.products.length,'products')+stat('production',db.batches.length,'batches')+stat('materials',short.length,'materials running low'),bars('Product stock',db.products.map(p=>[p.n,p.stock]))+orders],
  Sales:['Sales desk',stat('sales','₹'+sum,'new sales')+stat('sales',db.orders.length,'orders')+stat('customers',db.customers.length,'customers')+stat('products',low.length,'products low on stock'),orders+bars('Available to sell',db.products.map(p=>[p.n,p.stock]))],
  Production:['Production floor',stat('production',db.batches.length,'batches')+stat('production',db.batches.reduce((t,x)=>t+x.bars,0),'bars made')+stat('materials',short.length,'materials running low')+stat('products',low.length,'products to make'),bars('Raw materials',db.materials.map(m=>[m.n,m.q]))+bars('Finished stock',db.products.map(p=>[p.n,p.stock]))]
 }[user.role];
 app.innerHTML=`<div class="hero"><h1>${view[0]}</h1><p>Signed in as ${esc(user.name)} (${user.role})</p></div><div class="stats">${view[1]}</div><div class="panels">${view[2]}</div>`},
products(){app.innerHTML=`<h1>Products</h1>${admin()?`<form id="f">${field('n','Soap name')}${field('price','Price ₹','number')}<button>Add product</button></form>`:'<p>Only the admin can add or delete products.</p>'}<input id="q" placeholder="Search products" aria-label="Search products"><div id="out"></div>`;
 const draw=()=>{const q=$('#q').value.toLowerCase();$('#out').innerHTML=table(['Name','Price ₹','Stock',''],db.products.map((p,i)=>[p,i]).filter(([p])=>p.n.toLowerCase().includes(q)).map(([p,i])=>[esc(p.n),p.price,p.stock+(p.stock<50?' (low)':''),admin()?`<button data-i="${i}">Delete</button>`:'']));
  each('[data-i]',i=>{db.products.splice(i,1);save();draw();say('Product deleted')})};
 $('#q').oninput=draw;draw();
 onSubmit('#f',d=>{db.products.push({n:d.n.trim(),price:+d.price,stock:0});save();pages.products();say('Product added')})},
materials(){app.innerHTML=`<h1>Raw materials</h1>${table(['Material','Quantity',''],db.materials.map((m,i)=>[m.n,m.q,`<button data-i="${i}">Restock 50</button>`]))}`;
 each('[data-i]',i=>{db.materials[i].q+=50;save();pages.materials();say('Restocked')})},
production(){app.innerHTML=`<h1>Production</h1><p>Every 100 bars use 8 kg oil, 2 kg lye and 1 L fragrance.</p><form id="f"><select name="p" aria-label="Product">${options(db.products)}</select>${field('h','Batches of 100 bars','number')}<button>Make batch</button></form>${table(['Date','Product','Bars'],db.batches.map(b=>[b.date,esc(b.p),b.bars]))}`;
 onSubmit('#f',d=>{const h=+d.h,need=[8,2,1].map(x=>x*h),p=db.products[d.p];
  if(need.some((x,i)=>db.materials[i].q<x))return say('Not enough raw material. Restock first.');
  need.forEach((x,i)=>db.materials[i].q-=x);p.stock+=h*100;db.batches.unshift({date:new Date().toLocaleDateString(),p:p.n,bars:h*100});save();pages.production();say('Batch added to stock')})},
sales(){app.innerHTML=`<h1>Sales</h1><form id="f"><select name="c" aria-label="Customer">${options(db.customers)}</select><select name="p" aria-label="Product">${options(db.products)}</select>${field('q','Quantity','number')}<button>Create order</button></form>${table(['Invoice','Customer','Product','Qty','Total ₹',''],db.orders.map((o,i)=>[o.id,esc(o.c),esc(o.p),o.q,o.total,`<button data-i="${i}">View invoice</button>`]))}`;
 onSubmit('#f',d=>{const p=db.products[d.p],c=db.customers[d.c],q=+d.q;if(!p||!c)return say('Add a product and customer first');if(q>p.stock)return say(`Only ${p.stock} in stock`);
  p.stock-=q;db.orders.unshift({id:1001+db.orders.length,date:new Date().toLocaleDateString(),c:c.n,p:p.n,q,price:p.price,total:q*p.price});save();pages.sales();say('Order created')});
 each('[data-i]',i=>{const o=db.orders[i];app.innerHTML=`<h1>Invoice ${o.id}</h1><p>${o.date}<br>Bill to: ${esc(o.c)}</p>${table(['Item','Qty','Rate ₹','Total ₹'],[[esc(o.p),o.q,o.price,o.total]])}<p><button id="pr">Print</button> <button id="back">Back to sales</button></p>`;$('#pr').onclick=()=>print();$('#back').onclick=pages.sales})},
customers(){app.innerHTML=`<h1>Customers</h1><form id="f">${field('n','Customer name')}${field('phone','Phone','tel')}<button>Add customer</button></form>${table(['Name','Phone'],db.customers.map(c=>[esc(c.n),esc(c.phone)]))}`;
 onSubmit('#f',d=>{db.customers.push({n:d.n.trim(),phone:d.phone});save();pages.customers();say('Customer added')})},
archive(){let file=1,page=0;app.innerHTML=`<h1>Sales history (sample data)</h1><label>Month file <select id="m">${Array.from({length:window.FILES},(_,i)=>`<option>${i+1}</option>`).join('')}</select></label><div id="out"></div>`;
 const out=$('#out');
 const draw=()=>{if(!out.isConnected)return;const rows=window.ARCHIVE[file];if(!rows)return;
  out.innerHTML=`<p>Total for this file: ₹${rows.reduce((s,r)=>s+r[3],0)}</p>${table(['Sale','Product','Qty','Total ₹'],rows.slice(page*25,page*25+25))}<p><button id="pv" ${page?'':'disabled'}>Previous</button> Page ${page+1} of ${Math.ceil(rows.length/25)} <button id="nx" ${(page+1)*25<rows.length?'':'disabled'}>Next</button></p>`;
  $('#pv').onclick=()=>{page--;draw()};$('#nx').onclick=()=>{page++;draw()}};
 const load=()=>{page=0;if(window.ARCHIVE[file])return draw();out.textContent='Loading…';const s=document.createElement('script');s.src=`data/sales-${file}.js`;s.onload=draw;s.onerror=()=>out.textContent='Extract the whole zip, then reload.';document.body.appendChild(s)};
 $('#m').onchange=e=>{file=+e.target.value;load()};load()}
};
function login(){document.body.className='out';$('#nav').innerHTML='';app.innerHTML=`<h1>Sign in</h1><form id="f">${field('u','Username')}${field('p','Password','password')}<button>Sign in</button></form><p>Demo: admin / admin123, sales / sales123, production / prod123</p>`;
 onSubmit('#f',d=>{const a=USERS[d.u];if(!a||a.pass!==d.p)return say('Wrong username or password');user={name:d.u,role:a.role};write('soapuser',user);history.replaceState(null,'','#/dashboard');route()})}
function route(){if(!user||!ACCESS[user.role])return login();
 document.body.className='in '+user.role.toLowerCase();
 let p=location.hash.slice(2);if(!ACCESS[user.role].includes(p)){if(p)say('Your role cannot open that page');p='dashboard';history.replaceState(null,'','#/dashboard')}
 $('#nav').innerHTML=ACCESS[user.role].map(k=>`<a href="#/${k}" class="${k===p?'on':''}">${k[0].toUpperCase()+k.slice(1)}</a>`).join('')+'<button id="out-btn">Sign out</button>';
 $('#out-btn').onclick=()=>{user=null;write('soapuser',null);history.replaceState(null,'','#/');login()};
 pages[p]()}
addEventListener('hashchange',route);route();
})();
