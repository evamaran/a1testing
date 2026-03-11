import { navigateTo } from "../router/router.js";
export default function Login() {
  return /*HTML*/ `
      <main class="main">
      
     
      <div aria-live="assertive" class="toast-container toast-fail toast-hidden">
      <div class="toast-flex"> 
       <img class="toast-img" src="/public/icons/fail.png" alt="error icon">  
       <div>
       <h3>Failed log in!</h3>
       <p>Wrong email or password!</p>
       </div>
       </div>
       <img class="x-img" src="/public/icons/x-red.png" alt="close" role="button" aria-label="Close notification">
      </div>

      
      <div class="toast-container toast-success toast-hidden">
      <div class="toast-flex">
      <img class="toast-img" src="/public/icons/verified.png" alt="success icon">  
      <div> 
      <h3>Success!</h3>
        <p>
          Please check your email for instructions on how to verify your
          account.
        </p>
        </div>
        </div>
        <img class="x-img" src="/public/icons/green-x.png" alt="close" role="button" aria-label="Close notification">
      </div>

      <form id="login-form" class="desktop-form">
      <h1>Log in</h1>
        <div class="input-div">
          <label for="email-login-input">Email</label>
          <input
            class="input"
            id="email-login-input"
            type="email"
            placeholder="example@mail.com" 
          />
          <p class="hidden empty-field "> Email field cannot be empty. </p>

        </div>
        <div class="input-div">
          <label for="password-login-input">Password</label>
          <input
            class="input"
            id="password-login-input"
            type="password"
            placeholder="Enter password" 
          />
          <p class="hidden empty-field"> Password field cannot be empty. </p>

        </div>
        <p>Forgot your password? Click <a href="/sign-up" data-link> <strong> here </strong> </a> </p>
        <button class="btn-green" id="login-button" type="submit">
          Submit
        </button>
      </form>
    </main>
    `;
}
export function initLogin() {
  const form = document.getElementById("login-form");

  document.querySelector(".toast-fail .x-img").addEventListener("click", () => {
    document.querySelector(".toast-fail").classList.add("toast-hidden");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailInput = document.getElementById("email-login-input");
    const passwordInput = document.getElementById("password-login-input");
    const emptyFields = document.querySelectorAll(".empty-field");

    if (!emailInput.value || !passwordInput.value) {
      emailInput.classList.toggle("missing-input", !emailInput.value);
      passwordInput.classList.toggle("missing-input", !passwordInput.value);
      emptyFields[0].classList.toggle("hidden", !!emailInput.value);
      emptyFields[1].classList.toggle("hidden", !!passwordInput.value);
    } else if (
      emailInput.value === "teacher@example.com" &&
      passwordInput.value === "passcodexyz"
    ) {
      navigateTo("/dashboard");
    } else {
      document.querySelector(".toast-fail").classList.remove("toast-hidden");
      emptyFields[0].classList.add("hidden");
      emptyFields[1].classList.add("hidden");
    }
  });
}
