
function convertDollarToLE() {
      const dollar = document.getElementById("dollar").value;
      const result = document.getElementById("result");

      if (!dollar || dollar <= 0 || dollar=="" ) {
        result.textContent = "من فضلك أدخل قيمة صحيحة بالدولار";
        return false;
     }else{
             result.innerHTML = dollar *55 + "  " + "Egyption pound";
             return false;
     }
    }
