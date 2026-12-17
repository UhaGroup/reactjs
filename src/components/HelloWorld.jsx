import React from "react";

function HelloWorld({ hello , world }) {
    return <h1>{hello} {world ===  "hi" ? "Hi" : "Hello"}</h1>;
}



export default HelloWorld;