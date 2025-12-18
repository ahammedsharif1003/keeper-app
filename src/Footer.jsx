import React from "react";

const currentYear = new Date().getFullYear();

function Footer() {
  return <p className={"footer"}> copyrights - {currentYear} </p>;
}

export default Footer;
