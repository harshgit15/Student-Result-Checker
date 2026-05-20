 


let btn = document.querySelector("button");
console.log(btn);


 

btn.addEventListener("click",()=>{
    
        let studentName = document.querySelector(".student-name").value;

        if(!isNaN(studentName)){
          alert("Enter valid name!");
         document.querySelector(".name-val").innerText = "---";
          totalMarks.innerHTML = "----";
          averageMarks.innerHTML = "----";
          document.querySelector(".result-val").innerText = "---";

        }else{
         document.querySelector(".name-val").innerText = studentName;
        }
        

        let s1 = document.querySelector(".subject-1").value;
        
        let s2 = document.querySelector(".subject-2").value;
       
        let s3 = document.querySelector(".subject-3").value;
     
       

        if (
          Number(s1) < 0 ||
          Number(s1) > 100 ||
          Number(s2) < 0 ||
          Number(s2) > 100 ||
          Number(s3) < 0 ||
          Number(s3) > 100
        ) {
          alert("Enter valid marks!");
          return;
        } else if(studentName == "" || s1 == "" || s2 =="" || s3 == ""){
            alert("Please enter all details!");
        } else {
             
          let total = Number(s1) + Number(s2) + Number(s3);

          let totalMarks = document.querySelector(".marks-val");


          totalMarks.innerHTML = total;

          let averageMarks = document.querySelector(".avg-marks-val");

          let avgMarks = Math.floor((total / 300) * 100);
          averageMarks.innerHTML = avgMarks + "%";

      
          
          if(Number(s1)<35 || Number(s2)<35 || Number(s3)<35){
            alert("You failed!");
          averageMarks.innerHTML = "-----";
          document.querySelector(".result-val").innerText = "Fail" + " ❌";


            

          }else{

          if(avgMarks>35){
            document.querySelector(".result-val").innerText = "Pass" + " ✅";
          }else{
            document.querySelector(".result-val").innerText = "Fail" + " ❌";
          }
        }
        }


       

    
});

