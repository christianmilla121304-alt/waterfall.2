const waterfalls = [
  {name:"Daranak Falls", location:"Brgy. Tandang Kutyo", fee:"₱50", img:"https://upload.wikimedia.org/wikipedia/commons/5/5b/Daranak_Falls_Tanay_Rizal.jpg", history:"Popular for family picnics.", map:"https://www.google.com/maps?q=daranak+falls+tanay"},
  {name:"Batlag Falls", location:"Brgy. Tandang Kutyo", fee:"₱100", img:"https://upload.wikimedia.org/wikipedia/commons/f/f4/Batlag_Falls_Tanay_Rizal.jpg", history:"Serene twin cascades.", map:"https://www.google.com/maps?q=batlag+falls+tanay"},
  {name:"Calinawan Falls", location:"Brgy. Tandang Kutyo", fee:"₱60", img:"https://upload.wikimedia.org/wikipedia/commons/8/83/Calinawan_Cave_Tanay_Rizal.jpg", history:"Near Calinawan Cave.", map:"https://www.google.com/maps?q=calinawan+falls+tanay"},
  {name:"Regina Rica Falls", location:"Brgy. Sampaloc", fee:"₱80", img:"https://upload.wikimedia.org/wikipedia/commons/3/36/Regina_RICA_Tanay_Rizal.jpg", history:"Inside pilgrimage site.", map:"https://www.google.com/maps?q=regina+rica+tanay"},
  {name:"Wawa Falls", location:"Brgy. Wawa", fee:"₱60", img:"https://upload.wikimedia.org/wikipedia/commons/2/2a/Wawa_Dam_and_Waterfall.jpg", history:"Natural pools for swimming.", map:"https://www.google.com/maps?q=wawa+falls+tanay"}
];

// Generate cards dynamically
const container = document.getElementById('waterfall-container');
waterfalls.forEach((w,i)=>{
  const card=document.createElement('div');
  card.className='card';
  card.innerHTML=`
    <img src="${w.img}" alt="${w.name}">
    <h3>${w.name}</h3>
    <p><strong>Location:</strong> ${w.location}</p>
    <p><strong>Entrance Fee:</strong> ${w.fee}</p>
    <button onclick="openAbout(${i})">About Waterfall</button>
    <button onclick="window.open('${w.map}','_blank')">See Location</button>
  `;
  container.appendChild(card);
});

// Modal controls
function openAbout(index){
  const w = waterfalls[index];
  document.getElementById('modal-title').innerText = w.name;
  document.getElementById('modal-history').innerText = w.history;
  document.getElementById('waterfall-modal').style.display = 'flex';
}
function closeModal(){ document.getElementById('waterfall-modal').style.display = 'none'; }

// Floating bubbles animation
function createBubble(){
  const bubble=document.createElement('div');
  bubble.classList.add('bubble');
  const size=Math.random()*20+10+'px';
  bubble.style.width=size;
  bubble.style.height=size;
  bubble.style.left=Math.random()*window.innerWidth+'px';
  bubble.style.animationDuration=8+Math.random()*5+'s';
  document.body.appendChild(bubble);
  setTimeout(()=>bubble.remove(),10000);
}
setInterval(createBubble,400);