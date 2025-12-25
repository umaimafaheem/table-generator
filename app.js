function generateTable() {
      let num = +document.getElementById("num").value;
      let output = document.getElementById("output");

      if (!num) {
        output.innerHTML = "Please enter a valid number!";
        return;
      }

      let result = "";
      for (let i = 1; i <= 10; i++) {
        result += `${num} x ${i} = ${num * i}<br>`;
      }

      output.innerHTML = result;
    }
    