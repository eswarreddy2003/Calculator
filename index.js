const output=document.getElementById("display");
function displaycontent(x){
   if(output.value=='0'||output.value=='Error'){
      output.value ="";
   }
   output.value +=x;
}
function calculate(){
   try{

      output.value=eval(output.value);
   }catch(err){
      output.value="Error"
   }
}
function cleardis(){
   output.value ="";
}