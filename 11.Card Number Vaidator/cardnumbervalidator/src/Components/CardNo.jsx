import React from "react";
import { useState } from "react";
import validator from "validator";

function CardNo() {
  const [cardno, setCardno] = useState("");
  const [alertmsg, setalertmsg] = useState("");

  const handleChange = (e) => {
    const typed = e.target.value;
    setCardno(typed);
    const valid = validator.isCreditCard(typed);
    setalertmsg(valid ? "valid" : "not valid");
  };
  return (
    <div>
      <h3>Card Number8 Validator</h3>
      <input
        type="number"
        name="cardno"
        value={cardno}
        onChange={handleChange}
      />
      <h3>{alertmsg}</h3>
    </div>
  );
}

export default CardNo;
