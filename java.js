// for the hours  digit2 of the clock
const t33 = document.getElementById("t33");
const ti33 = document.getElementById("ti33");
const tr33 = document.getElementById("tr33");
const m33 = document.getElementById("m33");
const ll33 = document.getElementById("ll33");
const lr33 = document.getElementById("lr33");
const b33 = document.getElementById("b33");
// for the hours  digit1 of the clock
const t3 = document.getElementById("t3");
const ti3 = document.getElementById("ti3");
const tr3 = document.getElementById("tr3");
const m3 = document.getElementById("m3");
const ll3 = document.getElementById("ll3");
const lr3 = document.getElementById("lr3");
const b3 = document.getElementById("b3");


//  for the time  digit2 of the clock
const t22 = document.getElementById("t22");
const ti22 = document.getElementById("ti22");
const tr22 = document.getElementById("tr22");
const m22 = document.getElementById("m22");
const ll22 = document.getElementById("ll22");
const lr22 = document.getElementById("lr22");
const b22 = document.getElementById("b22");
//  for the time  digit1 of the clock
const t2 = document.getElementById("t2");
const ti2 = document.getElementById("ti2");
const tr2 = document.getElementById("tr2");
const m2 = document.getElementById("m2");
const ll2 = document.getElementById("ll2");
const lr2 = document.getElementById("lr2");
const b2 = document.getElementById("b2");


// for the seconds digit2 of the clock
const ts1 = document.getElementById("ts1");
const tis2 = document.getElementById("tis2");
const trs3 = document.getElementById("trs3");
const ms4 = document.getElementById("ms4");
const lls5 = document.getElementById("lls5");
const lrs6 = document.getElementById("lrs6");
const bs7 = document.getElementById("bs7");
// for the seconds digit1 of the clock
const t = document.getElementById("t");
const ti = document.getElementById("ti");
const tr = document.getElementById("tr");
const m = document.getElementById("m");
const ll = document.getElementById("ll");
const lr = document.getElementById("lr");
const b = document.getElementById("b");


// on off and reset button
const on = document.getElementById("on");
const off = document.getElementById("off");
const reset = document.getElementById("reset");

let once = 0;
let seconds=0;
let tens=0;
let tens2=0;
let hours=0;
let hours2=0;


let timer=null;

function digitshow(once){
  // make all segment invisible first
  t.classList.remove("invisible")
  ti.classList.remove("invisible")
  tr.classList.remove("invisible")
  m.classList.remove("invisible")
  ll.classList.remove("invisible")
  lr.classList.remove("invisible")
  b.classList.remove("invisible")

  switch (once){
    case 0:
      m.classList.add("invisible")
      break;
    case 1:
      t.classList.add("invisible");
      ti.classList.add("invisible");
      m.classList.add("invisible");
      ll.classList.add("invisible");
      b.classList.add("invisible");
      break;

    case 2:
      ti.classList.add("invisible");
      lr.classList.add("invisible");
      break;
    
      case 3:
        ti.classList.add("invisible");
        ll.classList.add("invisible");
        break;

      case 4:
        t.classList.add("invisible");
        ll.classList.add("invisible");
        b.classList.add("invisible");
        break;
        
      case 5:
        tr.classList.add("invisible");
        ll.classList.add("invisible");
        
        break;

      case 6:
        tr.classList.add("invisible");
        
        break;
      case 7:
        ti.classList.add("invisible");
        ll.classList.add("invisible");
        b.classList.add("invisible");
        m.classList.add("invisible");
        break;
      case 8:
       
        break;

      case 9:
        ll.classList.add("invisible");

        break;
        }
}

function digitshowseconds(seconds){
  // make all segment invisible first
   ts1.classList.remove("invisible")
   tis2.classList.remove("invisible")
   trs3.classList.remove("invisible")
   ms4.classList.remove("invisible")
   lls5.classList.remove("invisible")
   lrs6.classList.remove("invisible")
   bs7.classList.remove("invisible")

   switch (seconds){
    case 0:
      ms4.classList.add("invisible")
      break;
    case 1:
      ts1.classList.add("invisible");
      tis2.classList.add("invisible");
      ms4.classList.add("invisible");
      lls5.classList.add("invisible");
      bs7.classList.add("invisible");
      break;

    case 2:
      tis2.classList.add("invisible");
      lrs6.classList.add("invisible");
      break;
    
      case 3:
        tis2.classList.add("invisible");
        lls5.classList.add("invisible");
        break;

      case 4:
        ts1.classList.add("invisible");
        lls5.classList.add("invisible");
        bs7.classList.add("invisible");
        break;
        
      case 5:
        trs3.classList.add("invisible");
        lls5.classList.add("invisible");
        
        break;

      case 6:
        trs3.classList.add("invisible");
        
        break;
      case 7:
        tis2.classList.add("invisible");
        lls5.classList.add("invisible");
        bs7.classList.add("invisible");
        ms4.classList.add("invisible");
        break;
      case 8:
       
        break;

      case 9:
        lls5.classList.add("invisible");

        break;
        }

      }
  

function digitshowtens(tens){
  // make all segment invisible first
  t2.classList.remove("invisible")
  ti2.classList.remove("invisible")
  tr2.classList.remove("invisible")
  m2.classList.remove("invisible")
  ll2.classList.remove("invisible")
  lr2.classList.remove("invisible")
  b2.classList.remove("invisible")

  switch (tens){
    case 0:
      m2.classList.add("invisible")
      break;
    case 1:
      t2.classList.add("invisible");
      ti2.classList.add("invisible");
      m2.classList.add("invisible");
      ll2.classList.add("invisible");
      b2.classList.add("invisible");
      break;

    case 2:
      ti2.classList.add("invisible");
      lr2.classList.add("invisible");
      break;
    
      case 3:
        ti2.classList.add("invisible");
        ll2.classList.add("invisible");
        break;

      case 4:
        t2.classList.add("invisible");
        ll2.classList.add("invisible");
        b2.classList.add("invisible");
        break;
        
      case 5:
        tr2.classList.add("invisible");
        ll2.classList.add("invisible");
        
        break;

      case 6:
        tr2.classList.add("invisible");
        
        break;
      case 7:
        ti2.classList.add("invisible");
        ll2.classList.add("invisible");
        b2.classList.add("invisible");
        m2.classList.add("invisible");
        break;
      case 8:
       
        break;

      case 9:
        ll2.classList.add("invisible");

        break;
        }
}
function digitshowtens2(tens2){
  // make all segment invisible first
  t22.classList.remove("invisible")
  ti22.classList.remove("invisible")
  tr22.classList.remove("invisible")
  m22.classList.remove("invisible")
  ll22.classList.remove("invisible")
  lr22.classList.remove("invisible")
  b22.classList.remove("invisible")

  switch (tens2){
    case 0:
      m22.classList.add("invisible")
      break;
    case 1:
      t22.classList.add("invisible");
      ti22.classList.add("invisible");
      m22.classList.add("invisible");
      ll22.classList.add("invisible");
      b22.classList.add("invisible");
      break;

    case 2:
      ti22.classList.add("invisible");
      lr22.classList.add("invisible");
      break;
    
      case 3:
        ti22.classList.add("invisible");
        ll22.classList.add("invisible");
        break;

      case 4:
        t22.classList.add("invisible");
        ll22.classList.add("invisible");
        b22.classList.add("invisible");
        break;
        
      case 5:
        tr22.classList.add("invisible");
        ll22.classList.add("invisible");
        
        break;

      case 6:
        tr22.classList.add("invisible");
        
        break;
      case 7:
        ti22.classList.add("invisible");
        ll22.classList.add("invisible");
        b22.classList.add("invisible");
        m22.classList.add("invisible");
        break;
      case 8:
       
        break;

      case 9:
        ll22.classList.add("invisible");

        break;
        }
}


function digitshowhours(hours){
  // make all segment invisible first
  t3.classList.remove("invisible")
  ti3.classList.remove("invisible")
  tr3.classList.remove("invisible")
  m3.classList.remove("invisible")
  ll3.classList.remove("invisible")
  lr3.classList.remove("invisible")
  b3.classList.remove("invisible")

  switch (hours){
    case 0:
      m3.classList.add("invisible")
      break;
    case 1:
      t3.classList.add("invisible");
      ti3.classList.add("invisible");
      m3.classList.add("invisible");
      ll3.classList.add("invisible");
      b3.classList.add("invisible");
      break;

    case 2:
      ti3.classList.add("invisible");
      lr3.classList.add("invisible");
      break;
    
      case 3:
        ti3.classList.add("invisible");
        ll3.classList.add("invisible");
        break;

      case 4:
        t3.classList.add("invisible");
        ll3.classList.add("invisible");
        b3.classList.add("invisible");
        break;
        
      case 5:
        tr3.classList.add("invisible");
        ll3.classList.add("invisible");
        
        break;

      case 6:
        tr3.classList.add("invisible");
        
        break;
      case 7:
        ti3.classList.add("invisible");
        ll3.classList.add("invisible");
        b3.classList.add("invisible");
        m3.classList.add("invisible");
        break;
      case 8:
       
        break;

      case 9:
        ll3.classList.add("invisible");

        break;
        }
}
function digitshowhours2(hours2){
  // make all segment invisible first
  t33.classList.remove("invisible")
  ti33.classList.remove("invisible")
  tr33.classList.remove("invisible")
  m33.classList.remove("invisible")
  ll33.classList.remove("invisible")
  lr33.classList.remove("invisible")
  b33.classList.remove("invisible")

  switch (hours2){
    case 0:
      m33.classList.add("invisible")
      break;
    case 1:
      t33.classList.add("invisible");
      ti33.classList.add("invisible");
      m33.classList.add("invisible");
      ll33.classList.add("invisible");
      b33.classList.add("invisible");
      break;

    case 2:
      ti33.classList.add("invisible");
      lr33.classList.add("invisible");
      break;
    
      case 3:
        ti33.classList.add("invisible");
        ll33.classList.add("invisible");
        break;

      case 4:
        t33.classList.add("invisible");
        ll33.classList.add("invisible");
        b33.classList.add("invisible");
        break;
        
      case 5:
        tr33.classList.add("invisible");
        ll33.classList.add("invisible");
        
        break;

      case 6:
        tr33.classList.add("invisible");
        
        break;
      case 7:
        ti33.classList.add("invisible");
        ll33.classList.add("invisible");
        b33.classList.add("invisible");
        m33.classList.add("invisible");
        break;
      case 8:
       
        break;

      case 9:
        ll33.classList.add("invisible");

        break;
        }
}


on.addEventListener("click",()=>{
  if (timer !== null) return;
  timer = setInterval(() => {

    once++;
    if(once>9){
      once=0;
      seconds++;
    }
    if(seconds>5){
      seconds=0;
      tens++;
      
    }
    if(tens>9){
      tens=0;
      tens2++;
    }
    if(tens2>5){
      tens2=0;
      hours++;
    }
    if(hours>9){
      hours2++;
    }
    if(hours2>2 && hours==4){
      
      once=0;
      seconds=0;
      tens=0;
      tens2=0;
      hours=0;
      hours2=0;
    
    }
    

    digitshow(once);
    digitshowseconds(seconds);
    digitshowtens(tens);
    digitshowtens2(tens2);
    digitshowhours(hours);
    digitshowhours2(hours2);

  },1000);

});

off.addEventListener("click",()=>{
   clearInterval(timer);
   timer=null;
    
});

reset.addEventListener("click",()=>{
   clearInterval(timer);
   
   once=0;
   seconds=0;
   tens=0;
   tens2=0;
   hours=0;
   hours2=0;
   timer=null;

   digitshow(once);
   digitshowseconds(seconds);
   digitshowtens(tens);
   digitshowtens2(tens2);
   digitshowhours(hours);
   digitshowhours2(hours2);
});