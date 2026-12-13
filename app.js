const homePanel = document.getElementById("homePanel");
const loginPanel = document.getElementById("loginPanel");
const registerPanel = document.getElementById("registerPanel");

const loginButton = document.getElementById("loginButton");
const registerButton = document.getElementById("registerButton");

function showPanel(panel) {
  homePanel.classList.add("hidden");
  loginPanel.classList.add("hidden");
  registerPanel.classList.add("hidden");

  panel.classList.remove("hidden");
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

loginButton.addEventListener("click", () => {
  showPanel(loginPanel);
});

registerButton.addEventListener("click", () => {
  showPanel(registerPanel);
});

document.querySelectorAll(".backButton").forEach(button => {
  button.addEventListener("click", () => {
    showPanel(homePanel);
  });
});

document.getElementById("registerForm").addEventListener("submit", event => {
  event.preventDefault();

  alert(
    "Cadastro de demonstração preenchido!\n\n" +
    "Os dados ainda não foram enviados a um servidor. " +
    "A conexão segura será implementada em uma próxima etapa."
  );
});

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();

  alert(
    "Área de login em desenvolvimento.\n\n" +
    "A autenticação real será configurada em uma próxima etapa."
  );
});

console.log("MOON VOICE DISTRIBUTION inicializada.");
