const content=document.getElementById("content");

async function searchPodcast(){

const q=document.getElementById("search").value;

const r=await fetch("/search?q="+encodeURIComponent(q));

const podcasts=await r.json();

content.innerHTML="";

podcasts.forEach(p=>{

content.innerHTML+=`

<div class="card"
onclick="loadEpisodes('${encodeURIComponent(p.feedUrl)}')">

<img src="${p.artworkUrl100}">

<div>

<h3>${p.collectionName}</h3>

<p>${p.artistName}</p>

</div>

</div>

`;

});

}

async function loadEpisodes(rss){

const r=await fetch("/episodes?rss="+rss);

const feed=await r.json();

content.innerHTML=`<h2>${feed.title}</h2>`;

feed.episodes.forEach(e=>{

content.innerHTML+=`

<div class="card"
onclick="play('${e.audio}')">

${e.title}

</div>

`;

});

}

function play(url){

content.innerHTML+=`

<div class="player">

<audio controls autoplay src="${url}">
</audio>

</div>

`;

}