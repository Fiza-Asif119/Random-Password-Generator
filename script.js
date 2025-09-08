function generatePassword() {
      var lower = "abcdefghijklmnopqrstuvwxyz";
      var upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      var numbers = "0123456789";
      var symbols = "!@#$%^&*()_+[]{}<>?/";

      var chars = "";

      if (document.getElementById("lower").checked) chars += lower;
      if (document.getElementById("upper").checked) chars += upper;
      if (document.getElementById("numbers").checked) chars += numbers;
      if (document.getElementById("symbols").checked) chars += symbols;

      if (chars === "") {
        document.getElementById("password").textContent = "⚠ Select at least one option!";
        return;
      }

      var password = "";
      for (var i = 0; i < 12; i++) {
        var randomIndex = Math.floor(Math.random() * chars.length);
        password += chars.charAt(randomIndex);
      }

      document.getElementById("password").textContent = password;
    }

    function copyPassword() {
      var passwordText = document.getElementById("password").textContent;
      if (passwordText === "Click Generate" || passwordText.includes("⚠")) {
        alert("No password to copy!");
        return;
      }

      var textarea = document.createElement("textarea");
      textarea.value = passwordText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);

      alert("Password copied to clipboard!");
    }