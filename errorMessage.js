import { render } from "./main.js";

const errorMessage = (msg) => {
  const msgContainer = document.getElementById("msg");
  msgContainer.innerHTML = `${msg} <button id="retry-button" type="button">Reload</button>`;
  const reloadButton = document.getElementById("retry-button");
  reloadButton.addEventListener("click", function () {
    msgContainer.innerHTML="";
    render();
  });
};


export default errorMessage;
