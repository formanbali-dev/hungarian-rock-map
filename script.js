fetch('data/bands.json')
  .then(r=>r.json())
  .then(data=>{
    const s=document.getElementById('search');
    const r=document.getElementById('results');
    function render(list){
      r.innerHTML=list.map(b=>`
        <div class="card">
          <h2>${b.name}</h2>
          <p><b>Évek:</b> ${b.years}</p>
          <p><b>Stílus:</b> ${b.style}</p>
          <p><b>Tagok:</b> ${b.members.join(', ')}</p>
          <p><b>Albumok:</b> ${b.albums.join(', ')}</p>
          <p><b>Dalok:</b> ${b.topSongs.join(', ')}</p>
          <p><b>Hatások:</b> ${b.influences.join(', ')}</p>
        </div>`).join('');
    }
    render(data);
    s.oninput=()=>render(data.filter(b=>b.name.toLowerCase().includes(s.value.toLowerCase())));
  });
