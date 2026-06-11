import React from "react";
import { useState } from "react";
import validator from "validator";

function PasswordCheckerValidator() {
  const [password, setpassword] = useState("");
  const [alertmsg, setalertmsg] = useState("");

  const handleChange = (e) => {
    const typed = e.target.value;
    setpassword(typed);
    const valid = validator.isStrongPassword(typed, {
      minLength: 4,
      minNumbers: 1,
      minSymbols: 1,
      minLowercase: 1,
      minUppercase: 1,
    });
    setalertmsg(valid ? "strong" : "weak");
  };
  return (
    <div>
      <h3>Password Validator</h3>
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

export default PasswordCheckerValidator;
