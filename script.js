let moods =
JSON.parse(localStorage.getItem("moods")) || [];

let history =
JSON.parse(localStorage.getItem("history")) || [];

window.onload = ()=>{

  let h=document.getElementById("history");

  if(h){

    history.forEach(x=>{

      let li=document.createElement("li");

      li.innerText=x;

      h.appendChild(li);
    });
  }
};

function addMood(score,text){

  moods.push(score);

  history.push(text);

  localStorage.setItem("moods",
  JSON.stringify(moods));

  localStorage.setItem("history",
  JSON.stringify(history));

  location.reload();
}

function calculateMood(){

  if(moods.length===0){

    result.innerText="Select a mood first!";

    return;
  }

  let avg=
  moods.reduce((a,b)=>a+b,0)/moods.length;

  score.innerText=
  "Bat Score: "+avg.toFixed(2);

  let html="";

  if(avg>=1.5){

    result.innerHTML=
    "🦇 Gotham Protector Mode Activated!";

    html=`

    <h3>🛡 Batman Advice</h3>

    <p>
    Keep your routine strong and support others.
    </p>

    <a href='https://www.headspace.com/'
    target='_blank'>
    Meditation Resources
    </a>
    `;
  }

  else if(avg>=0){

    result.innerHTML=
    "🌙 Detective Mode: Rest is important.";

    html=`

    <h3>💡 Batman Advice</h3>

    <p>
    Recharge your mind like Batman in the Batcave.
    </p>

    <a href='https://www.calm.com/'
    target='_blank'>
    Relaxation Exercises
    </a>
    `;
  }

  else{

    result.innerHTML=
    "⚠ Gotham Crisis Detected.";

    html=`

    <h3>❤️ Support Resources</h3>

    <a href=
    'https://www.who.int/health-topics/mental-health'
    target='_blank'>
    WHO Mental Health
    </a>

    <br><br>

    <a href=
    'https://www.helpguide.org/articles/mental-health'
    target='_blank'>
    Self Help Guide
    </a>
    `;
  }

  document.getElementById("resources")
  .innerHTML=html;
}

function clearData(){

  localStorage.clear();

  location.reload();
}