import React from "react";
import { useState } from "react";
import validator from "validator";
function Validator() {
  const [content, setContent] = useState("");
  const [alertmsg, setalertmsg] = useState("");

  const handleChange = (e) => {
    const typed = e.target.value;
    setContent(typed);
  };

  const validation = (itemtype) => {
    let msg;
    let validstatus = false;

    switch (itemtype) {
      case "Email":
        validstatus = validator.isEmail(content);
        msg = validstatus ? "valid Email" : "invalid Email";
        break;
      case "URL":
        validstatus = validator.isURL(content);
        msg = validstatus ? "valid URL" : "invalid URL";
        break;
      case "PhoneNUmber":
        validstatus = validator.isMobilePhone(content, "en-US");
        msg = validstatus ? "valid Number" : "invalid Number";
        break;
      case "AlphaNumeric":
        validstatus = validator.isAlphanumeric(content);
        msg = validstatus ? "Valid Alphanumeric" : "invalid Alphanumeric";
        break;
      case "UUID":
        validstatus = validator.isUUID(content);
        msg = validstatus ? "Valid UUID" : "Invalid UUID";
        break;
      case "Date":
        validstatus = validator.isDate(content);
        msg = validstatus ? "Valid Date" : "Invalid Date";
        break;
      default:
        msg = "Please provide input to Check";
    }
    setalertmsg(msg.toUpperCase());
  };

  return (
    <div>
      <h3>Card number Validator</h3>
      <input
        type="text"
        name="content"
        value={content}
        onChange={handleChange}
        placeholder="Enter input to validate"
      />
      <button onClick={() => validation("Email")}>Check Email</button>
      <button onClick={() => validation("URL")}>Check URL</button>
      <button onClick={() => validation("PhoneNUmber")}>
        Check Phone Number
      </button>
      <button onClick={() => validation("AlphaNumeric")}>
        Check Alphanumeric
      </button>
      <button onClick={() => validation("UUID")}>Check UUID</button>
      <button onClick={() => validation("Date")}>Check Date Format</button>

      <h3>{alertmsg}</h3>
    </div>
  );
}

export default Validator;
//test@example.com
//https://subdomain.example.com
//123-456-7890
//hello2025
//123e4567-e89b-12d3-a456-426614174000
//2025-03-10
