import React, { useState } from "react";

function PasswordChecker() {
  const [password, setpassword] = useState("");
  const [alertmsg, setalertmsg] = useState("");

  const checker = (x) => {
    const minLength = x.length >= 8;
    const upperCase = /[A-Z]/.test(x);
    const lowerCase = /[a-z]/.test(x);
    const hasNumber = /[0-9]/.test(x);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(x);

    return minLength && lowerCase && upperCase && hasNumber && hasSymbol;
  };

  const handleChange = (e) => {
    const typed = e.target.value;
    setpassword(typed);

    const valid = checker(typed);

    setalertmsg(valid ? "strong" : "weak");
  };
  return (
    <div>
      <h3>Password Validator without Module</h3>
      <input
        type="passwrord"
        name="password"
        value={password}
        onChange={handleChange}
      />
      <h3>{alertmsg}</h3>
    </div>
  );
}

export default PasswordChecker;
