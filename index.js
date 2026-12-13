const hours = document.querySelector(".hour");
const minute =  document.querySelector(".minute");
const second = document.querySelector(".second");
 const ampm = document.querySelector(".ampm");

      
      const updateClock=()=>{
       
         const now =  new Date();
           const h =  String(now.getHours()).padStart(2,0);
            const m =  String(now.getMinutes()).padStart(2,0);
             const s =  String(now.getSeconds()).padStart(2,0);
console.log(h)
      if(h>12){
         const div =  h-12;
      ampm.textContent = "PM";
      hours.textContent =  div + ":"
      }
      else{
         ampm.textContent =  "AM";
         hours.textContent = h +":"
      }
      minute.textContent =  m +":";
      second.textContent = s ;
      
      
      }
      updateClock();
       setInterval(updateClock ,1000);