// TALENTC ENTERPRISE
// Owner: Tinashe Chabwinja, Harare
// Contact: +263 777 647 498
function wa(t){location.href='https://wa.me/263777647498?text='+encodeURIComponent(t)}
function showPage(id){closeExample();document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active')});document.getElementById(id).classList.add('active');window.scrollTo(0,0);document.getElementById('profileDrop').classList.remove('open')}
function goSection(id){showPage('home');setTimeout(function(){document.getElementById(id).scrollIntoView({behavior:'smooth'})},100)}
function toast(m){var t=document.createElement('div');t.textContent=m;t.style.cssText='position:fixed;top:72px;left:50%;transform:translateX(-50%);background:#14141a;border:1px solid #d4af37;color:#fff;padding:10px 16px;border-radius:999px;font-weight:800;z-index:130;font-size:13px';document.body.appendChild(t);setTimeout(function(){t.remove()},2400)}
function openPop(html){document.getElementById('tcPopBody').innerHTML=html;document.getElementById('tcOverlay').classList.add('open')}
function closePop(){document.getElementById('tcOverlay').classList.remove('open')}
document.getElementById('tcOverlay').addEventListener('click',function(e){if(e.target.id==='tcOverlay')closePop()});
document.addEventListener('error',function(e){if(e.target.tagName==='IMG'&&!e.target.dataset.fbk){e.target.dataset.fbk='1';e.target.src='https://picsum.photos/seed/talentc'+Math.floor(Math.random()*999)+'/900/600';e.target.alt=''}},true);

var products=[
['Luxury Salon Website','Braids, Nails, Makeup, Wigs','Braids $20','photo-1560066984-138dadb4c035'],
['Barber Shop Website','Haircut, Beard Trim, Kids Cut, VIP Cut','Cut $5','photo-1503951914875-452162b0f3f1'],
['Restaurant Website','Breakfast, Burgers, Chicken, Drinks','Burger $6','photo-1517248135467-4c7edcad34c4'],
['Online Shop','Shoes, Phones, Clothes, Home Items','From $35','photo-1441986300917-64674bd600d8'],
['Movie Platform','Horror, Comedy, Action, Family','Watch now','photo-1489599849927-2ee91cede3ba'],
['Music Platform','Zim Music, Gospel, Amapiano, International','Play previews','photo-1493225457124-a3eb161ffa5f'],
['School Website','Admissions, Fees, Classes, Results','Apply online','photo-1580582932707-520aed937b7b'],
['Church Website','Sunday Service, Sermons, Youth, Prayer','Sunday 9am','photo-1438032005730-c779502df39b'],
['Gym Website','Monthly Plan, Personal Training, Classes, Diet Plan','$20/month','photo-1534438327276-14e5300c3a48'],
['Real Estate','Rentals, Houses for Sale, Stands, Viewing','Harare','photo-1560518883-ce09059eeffa'],
['Car Sales','Toyota, Honda, Nissan, Test Drive','From $4,500','photo-1503376780353-7e6692767b70'],
['Hotel and Lodge','Standard Room, Family Room, Events, Restaurant','$40/night','photo-1566073771259-6a8506099945'],
['Clinic Website','Consultation, Pharmacy, Maternity, Dental','Book visit','photo-1666214280557-f1b5022eb634'],
['Fashion Boutique','Dresses, Shoes, Bags, New Arrivals','Dress $25','photo-1445205170230-053b83016050'],
['Photography','Weddings, Birthdays, Studio, Events','From $200','photo-1516035069371-29a1b244cc32'],
['Transport','Local Delivery, Nationwide, Furniture, Parcels','Quote today','photo-1519003722824-194d4455a60c'],
['Farming Website','Broilers, Eggs, Feed, Vegetables','Order today','photo-1500382017468-9049fed747ef'],
['Construction','Houses, Renovations, Tiling, Painting','Free quote','photo-1541888946425-d81bb19240f5'],
['Law Firm','Family Law, Business Law, Property, Court','Book','photo-1589829545856-d10d557cf95f'],
['Finance','Personal Loans, Business Loans, Calculator, Apply','Fast approval','photo-1554224155-6726b3ff858f'],
['Game Platform','Action Games, Puzzle Games, Scores, Tournaments','Play','photo-1552820728-b15a04b8d7f5'],
['WhatsApp Orders Website','Menu, Prices, Orders, Bookings','24/7','photo-1531746790731-6c087fecd65a'],
['Business Dashboard','Sales, Stock, Reports, Staff','For SMEs','photo-1551288049-bebda4e38f71'],
['Food Delivery','Pizza, Chicken, Burgers, Drinks','30 minutes','photo-1526367790999-0150786686a2'],
['Booking System','Calendar, Time Slots, Confirm, Reminder','Book','photo-1506784983877-45594efa4cbe'],
['Portfolio Website','About, Services, Projects, Reviews','From $80','photo-1467232004584-a241de8bcf5d'],
['News Blog','Local News, Sports, Business, Entertainment','Daily','photo-1504711434969-e33886168f5c'],
['Pharmacy Website','Medicine, Baby Care, Delivery, Advice','24 hours','photo-1587854692152-cbe660dbde88'],
['Hardware Shop','Cement, Paint, Tools, Plumbing','Delivery','photo-1530124566582-a618bc2615dc'],
['Business Orders App','Orders, Support, Prices, Bookings','Orders','photo-1677442136019-21780ecad995']
];
function imgUrl(id,w){return 'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w='+(w||800)+'&q=80'}
function cardHTML(p,i){return '<div class="card" data-name="'+p[0].toLowerCase()+'" onclick="openExample('+i+')"><img class="cover" src="'+imgUrl(p[3],800)+'" alt=""><h3>'+p[0]+'</h3><b style="color:#e8c766;font-size:13px">Open its own website</b></div>'}
document.getElementById('catalogGrid').innerHTML=products.map(cardHTML).join('');
document.getElementById('homeGrid').innerHTML=products.slice(0,6).map(cardHTML).join('');
function filterCards(q){document.querySelectorAll('#catalogGrid .card').forEach(function(c){c.style.display=c.dataset.name.indexOf(q.toLowerCase())>-1?'flex':'none'})}

function audienceFor(name){
if(name.indexOf('School')>-1)return{brand:'TALENTC ACADEMY',color:'#7dd3fc',bg:'#0d141d',hero:'Admissions open for 2027. Give your child a strong start.',sub:'For school heads and parents: fees, classes, results and application in one place.',cta:'Apply for Admission',proof:'Trusted by parents | Safe campus | Qualified teachers',extra:'<div class="card"><h3>Message from the Head</h3><p>Discipline, results and character. Visit or apply online.</p></div><div class="card"><h3>Fees & Payment</h3><p>Clear term fees and payment details.</p></div><div class="card"><h3>Results</h3><p>Grade 7, O Level and A Level results.</p></div>'};
if(name.indexOf('Salon')>-1)return{brand:'TALENTC SALON',color:'#e879a0',bg:'#171017',hero:'Look beautiful this weekend. Book your chair now.',sub:'Braids, nails, makeup and wigs with clear prices.',cta:'Book Appointment',proof:'Loved by Harare ladies | Clean salon | EcoCash',extra:'<div class="card"><h3>Before & After</h3><p>Real client photos sell the style.</p></div><div class="card"><h3>Choose Your Stylist</h3><p>Clients book a person they trust.</p></div><div class="card"><h3>Weekend Special</h3><p>Braids and nails combo.</p></div>'};
if(name.indexOf('Barber')>-1)return{brand:'TALENTC BARBER',color:'#f87171',bg:'#140d0d',hero:'Sharp cut. No waiting in line.',sub:'Book your barber and time.',cta:'Book My Cut',proof:'Sharp fades | Clean tools | Walk-ins welcome',extra:''};
if(/Shop|Fashion|Hardware|Pharmacy/.test(name))return{brand:'TALENTC SHOP',color:'#fbbf24',bg:'#14110a',hero:'Shop today. Pay EcoCash. Delivery in Harare.',sub:'Real prices and photos. Checkout on WhatsApp.',cta:'Shop Now',proof:'EcoCash | Delivery | Prices shown',extra:'<div class="card"><h3>Delivery</h3><p>Harare today, nationwide by courier.</p></div><div class="card"><h3>Lay-Bye</h3><p>Pay deposit and finish later.</p></div><div class="card"><h3>Returns</h3><p>Exchange policy written clearly.</p></div>'};
if(name.indexOf('Restaurant')>-1||name.indexOf('Food')>-1)return{brand:'TALENTC KITCHEN',color:'#fb923c',bg:'#17100a',hero:'Hot food, fast delivery, order now.',sub:'Photo menu with prices, WhatsApp order ready.',cta:'Order Food',proof:'Hot & fresh | 30 min | EcoCash',extra:''};
if(name.indexOf('Church')>-1)return{brand:'TALENTC CHURCH',color:'#d4af37',bg:'#17130a',hero:'You are welcome this Sunday.',sub:'Service times, sermons, youth, prayer and giving.',cta:'Plan Your Visit',proof:'Sunday 9am | Youth | Prayer line',extra:'<div class="card"><h3>New Visitor?</h3><p>What to expect and who to ask for.</p></div><div class="card"><h3>Sermons</h3><p>Listen during the week.</p></div><div class="card"><h3>Prayer Request</h3><p>Send privately on WhatsApp.</p></div>'};
if(name.indexOf('Movie')>-1)return{brand:'TALENTC MOVIES',color:'#f87171',bg:'#0d0d14',hero:'Watch free classics now.',sub:'Horror, comedy, action and family movies.',cta:'Watch Now',proof:'Free classics | No sign-up | Phone friendly',extra:''};
if(name.indexOf('Music')>-1)return{brand:'TALENTC MUSIC',color:'#c4b5fd',bg:'#130f1d',hero:'Search your artist. Press play.',sub:'Zim music, gospel, amapiano and international.',cta:'Search Music',proof:'Jah Prayzah | Winky D | Gospel | Amapiano',extra:''};
if(name.indexOf('Clinic')>-1)return{brand:'TALENTC CLINIC',color:'#7dd3fc',bg:'#0d141d',hero:'Book a doctor without queuing all day.',sub:'Consultation, pharmacy and medical aid information.',cta:'Book Consultation',proof:'Qualified staff | Private | Medical aid info',extra:''};
if(name.indexOf('Real Estate')>-1||name.indexOf('Car')>-1)return{brand:'TALENTC LISTINGS',color:'#d4af37',bg:'#14141a',hero:'See photos and price before you travel.',sub:'Listings with location, price and WhatsApp viewing.',cta:'Book Viewing',proof:'Real photos | Clear prices | Harare',extra:''};
return{brand:'TALENTC ENTERPRISE',color:'#d4af37',bg:'#14141a',hero:'Quality service in Harare. Book on WhatsApp.',sub:'Clear prices, real photos and one-tap contact.',cta:'Book / Order',proof:'Trusted | Harare | EcoCash / USD',extra:''};
}

var cart=[],total=0,selectedTime='';
function addCart(n,p){cart.push(n);total+=p;var b=document.getElementById('cartbar');if(b)b.textContent='Cart $'+total+' - WhatsApp Checkout';toast('Added '+n)}
function playFree(t,u){document.getElementById('player').innerHTML='<h3>'+t+'</h3><iframe width="100%" height="320" style="border:0;border-radius:16px" src="'+u+'" allowfullscreen></iframe>'}
function book(service){selectedTime='';var today=new Date().toISOString().split('T')[0];
var times=['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00'].map(function(t){return '<button onclick="pickTime(this,\''+t+'\')">'+t+'</button>'}).join('');
openPop('<h3>Book '+service+'</h3><p>Choose date and time.</p><input type="date" id="bookDate" min="'+today+'" value="'+today+'"><div class="timeGrid">'+times+'</div><input id="bookName" placeholder="Your name"><button class="btn gold" style="width:100%" onclick="confirmBook(\''+service+'\')">Confirm Booking</button>')}
function pickTime(btn,t){selectedTime=t;document.querySelectorAll('.timeGrid button').forEach(function(b){b.classList.remove('sel')});btn.classList.add('sel')}
function confirmBook(service){if(!selectedTime){toast('Please choose a time');return}var name=document.getElementById('bookName').value||'Customer';var date=document.getElementById('bookDate').value;closePop();wa('Hello, I am '+name+'. I want to book '+service+' on '+date+' at '+selectedTime)}
function closeExample(){
var w=document.getElementById('exampleWindow');w.classList.remove('open');w.innerHTML='';
document.getElementById('mainSite').style.display='block';
document.getElementById('mainHeader').style.display='flex';
document.getElementById('proBar').style.display='grid';
document.body.style.overflow='auto';
}
function openExample(i){
var p=products[i],a=audienceFor(p[0]),f=p[1].split(', ');
var bookColor=/Salon|Barber/.test(p[0])?'#be185d':'#dc2626';
var services=f.map(function(x,idx){
return '<section class="miniSection"><p class="label" style="color:'+a.color+'">'+a.brand+'</p><h3 style="color:'+a.color+';font-size:28px">'+(idx+1)+'. '+x+'</h3>'+
'<img class="cover" style="height:250px" src="'+imgUrl(p[3],1000)+'" alt="">'+
'<p>'+x+' at '+a.brand+', with photos, prices and WhatsApp booking.</p>'+
'<div class="grid"><div class="card"><h3>Standard</h3><p class="price">'+p[2]+'</p><p>Clear price, WhatsApp confirmation.</p><button class="btn" style="background:'+bookColor+';color:#fff;border-color:'+bookColor+';width:100%" onclick="book(\''+a.brand+' '+x+'\')">'+a.cta+'</button></div>'+
'<div class="card"><h3>Premium</h3><p class="price">'+p[2]+'</p><p>Priority service, best experience.</p><button class="btn gold" style="width:100%" onclick="book(\''+a.brand+' '+x+' Premium\')">Premium Booking</button></div></div></section>'}).join('');
var w=document.getElementById('exampleWindow');
w.innerHTML='<div style="background:'+a.bg+';min-height:100vh"><div class="miniWrap">'+
'<div class="miniNav"><button class="btn ghost" style="margin:0;min-height:40px;padding:8px 14px" onclick="closeExample()">← TALENTC</button><b style="color:'+a.color+'">'+a.brand+'</b>'+
'<button class="btn" style="background:'+bookColor+';color:#fff;border-color:'+bookColor+';margin:0;padding:9px 16px;min-height:40px" onclick="book(\''+a.brand+'\')">'+a.cta+'</button></div>'+
'<section><img class="cover" style="height:340px;border-radius:0;margin:0" src="'+imgUrl(p[3],1400)+'" alt="">'+
'<div style="padding:32px 6%"><p class="label" style="color:'+a.color+'">'+a.brand+' - HARARE</p><h1>'+a.hero+'</h1><p style="font-size:17px">'+a.sub+'</p>'+
'<p style="color:#fff;font-weight:800">'+a.proof+'</p>'+
'<button class="btn green" onclick="wa(\'Hello '+a.brand+', I want to book or order\')">WhatsApp Order</button>'+
'<button class="btn gold" onclick="wa(\'Hello Tinashe, I want a website like '+a.brand+'\')">I Want This Website</button></div></section>'+
'<div style="padding:10px 6%" id="miniDemo"></div>'+
(a.extra?'<section class="miniSection"><p class="label" style="color:'+a.color+'">WHY CUSTOMERS CHOOSE US</p><div class="grid">'+a.extra+'</div></section>':'')+
services+
'<section class="miniSection"><h3 style="color:'+a.color+';font-size:28px">Gallery</h3><div class="grid">'+
'<img class="cover" style="height:230px" src="'+imgUrl(p[3],900)+'" alt="">'+
'<img class="cover" style="height:230px" src="https://picsum.photos/seed/talentc'+i+'a/900/600" alt=""></div></section>'+
'<section class="miniSection"><h3 style="color:'+a.color+';font-size:28px">Reviews</h3><div class="grid">'+
'<div class="card"><p>⭐⭐⭐⭐⭐</p><p>Beautiful service, booking was easy.</p><b>Happy Customer</b></div>'+
'<div class="card"><p>⭐⭐⭐⭐⭐</p><p>Prices clear, reply was fast.</p><b>Regular Client</b></div></div></section>'+
'<section class="miniSection"><h3 style="color:'+a.color+';font-size:28px">Contact '+a.brand+'</h3><div class="card">'+
'<p>Harare, Zimbabwe<br>Mon-Sat 8am-6pm<br>+263 777 647 498</p>'+
'<input id="miniName" placeholder="Your name"><input id="miniWant" placeholder="What do you want?">'+
'<button class="btn green" style="width:100%" onclick="wa(\'Hello '+a.brand+', I am \'+document.getElementById(\'miniName\').value+\'. I want \'+document.getElementById(\'miniWant\').value)">Send WhatsApp</button></div>'+
'<p style="text-align:center;margin-top:20px"><button class="btn ghost" onclick="closeExample()">Back to TALENTC</button></p></section>'+
'<footer>'+a.brand+'<br>Website by TALENTC ENTERPRISE, Tinashe Chabwinja, +263 777 647 498</footer>'+
'</div></div>';
document.getElementById('mainSite').style.display='none';
document.getElementById('mainHeader').style.display='none';
document.getElementById('proBar').style.display='none';
document.getElementById('helpBox').style.display='none';
document.body.style.overflow='hidden';
w.classList.add('open');w.scrollTop=0;
var demo=document.getElementById('miniDemo');
if(p[0].indexOf('Movie')>-1)demo.innerHTML='<div class="card"><h3>Free Classic Movies</h3><div id="player"><p>Choose a movie</p></div><button class="btn gold" onclick="playFree(\'Horror Classic\',\'https://archive.org/embed/night_of_the_living_dead\')">Play Horror</button><button class="btn" onclick="playFree(\'Charade\',\'https://archive.org/embed/Charade_1963\')">Play Charade</button></div>';
if(p[0].indexOf('Music')>-1)demo.innerHTML='<div class="card"><h3>Search Music</h3><input id="musicQ" placeholder="Artist name"><button class="btn gold" onclick="searchMusic()">Search and Play</button><div id="musicResults" class="grid"></div></div>';
if(/Shop|Fashion|Hardware|Restaurant/.test(p[0]))demo.innerHTML='<div class="card"><h3>Shop Now</h3><button class="btn gold" onclick="addCart(\'Premium item\',35)">Add Premium $35</button><div id="cartbar" class="btn green" onclick="wa(\'Order: \'+cart.join(\', \')+\' Total $\'+total)">WhatsApp Checkout</div></div>';
}
async function searchMusic(){
var q=document.getElementById('musicQ').value||'Jah Prayzah';
var box=document.getElementById('musicResults');box.innerHTML='<p>Searching...</p>';
try{var r=await fetch('https://itunes.apple.com/search?term='+encodeURIComponent(q)+'&media=music&limit=9');var d=await r.json();
box.innerHTML=d.results.map(function(s){return '<div class="card"><img class="cover" src="'+s.artworkUrl100.replace('100x100','400x400')+'" alt=""><h3>'+s.trackName+'</h3><p>'+s.artistName+'</p><audio controls src="'+s.previewUrl+'" style="width:100%"></audio></div>'}).join('')||'<p>No songs found</p>';
}catch(e){box.innerHTML='<p>Network error. Please try again.</p>'}
}
