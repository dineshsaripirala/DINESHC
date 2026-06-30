(function () {
  const page = document.body.dataset.page;
  const navMenu = document.querySelector(".nav-menu");
  const menu = document.querySelector(".menu-toggle");

  if (menu && navMenu) {
    menu.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      menu.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll(".nav-links a, .nav-actions a").forEach((link) => {
    if (link.dataset.page === page) link.classList.add("active");
  });

  const session = JSON.parse(localStorage.getItem("stacklySession") || "null");
  const authLink = document.querySelector(".auth-link");
  const registerLink = document.querySelector(".register-link");
  const dashLink = document.querySelector(".dashboard-link");

  if (session && session.loggedIn) {
    if (authLink) authLink.classList.add("hidden");
    if (registerLink) registerLink.classList.add("hidden");
    if (dashLink) {
      dashLink.classList.remove("hidden");
      dashLink.href =
        session.role === "client" ? "client-dashboard.html" : "admin-dashboard.html";
    }
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }

  function validLowercaseEmail(value) {
    return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(value.trim());
  }

  function validName(value) {
    return /^[A-Za-z ]{2,}$/.test(value.trim());
  }

  function validAlpha(value) {
    return /^[A-Za-z]+$/.test(value.trim());
  }

  function validPhone(value) {
    return /^[0-9]{10}$/.test(value.trim());
  }

  function validContactPhone(value) {
    return /^[0-9]+$/.test(value.trim());
  }

  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = regName.value;
      const email = regEmail.value;
      const phone = regPhone.value;
      const password = regPassword.value;
      const message = registerMsg;

      if (!validName(name)) {
        message.textContent = "Enter a valid full name.";
        return;
      }

      if (!validLowercaseEmail(email)) {
        message.textContent = "Enter a valid lowercase email ID.";
        return;
      }

      if (!validPhone(phone)) {
        message.textContent = "Enter a valid 10 digit phone number.";
        return;
      }

      if (password.length < 6) {
        message.textContent = "Password must be minimum 6 characters.";
        return;
      }

      localStorage.setItem(
        "stacklyUser",
        JSON.stringify({ name, email, phone, password })
      );

      message.style.color = "#027a48";
      message.textContent = "Account created successfully. Redirecting to Sign In...";

      setTimeout(() => {
        location.href = "signin.html";
      }, 900);
    });
  }

  const signinForm = document.getElementById("signinForm");

  if (signinForm) {
    signinForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const email = signinEmail.value;
      const password = signinPassword.value;
      const role = signinRole.value;
      const message = signinMsg;

      if (!validLowercaseEmail(email)) {
        message.textContent = "Enter a valid lowercase email ID.";
        return;
      }

      if (password.length < 6) {
        message.textContent = "Password must be minimum 6 characters.";
        return;
      }

      if (!role) {
        message.textContent = "Please select a role.";
        return;
      }

      localStorage.setItem(
        "stacklySession",
        JSON.stringify({ loggedIn: true, email, role })
      );

      location.href = role === "client" ? "client-dashboard.html" : "admin-dashboard.html";
    });
  }

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    const contactFirstName = contactForm.querySelector("#firstName");
    const contactLastName = contactForm.querySelector("#lastName");
    const contactPhoneInput = contactForm.querySelector("#contactPhone");

    [contactFirstName, contactLastName].forEach((field) => {
      field.addEventListener("input", () => {
        field.value = field.value.replace(/[^A-Za-z]/g, "");
      });
    });

    contactPhoneInput.addEventListener("input", () => {
      contactPhoneInput.value = contactPhoneInput.value.replace(/[^0-9]/g, "");
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const message = contactMsg;

      if (!validAlpha(contactFirstName.value)) {
        message.textContent = "First Name accepts alphabets only.";
        return;
      }

      if (!validAlpha(contactLastName.value)) {
        message.textContent = "Last Name accepts alphabets only.";
        return;
      }

      if (!validLowercaseEmail(contactEmail.value)) {
        message.textContent = "Enter a valid lowercase email ID.";
        return;
      }

      if (!validContactPhone(contactPhoneInput.value)) {
        message.textContent = "Phone accepts numbers only.";
        return;
      }

      if (!contactMessage.value.trim()) {
        message.textContent = "Message cannot be empty.";
        return;
      }

      location.href = "404.html";
    });
  }

  const dashboard = document.querySelector(".dashboard-shell");

  if (dashboard) {
    if (!session || !session.loggedIn) {
      location.href = "signin.html";
      return;
    }

    const userLine = document.getElementById("userLine");

    if (userLine) {
      userLine.textContent =
        "Welcome, " + session.email + " - manage your retirement planning workspace.";
    }

    document.querySelectorAll(".dash-sidebar button[data-panel]").forEach((button) => {
      button.addEventListener("click", () => {
        document
          .querySelectorAll(".dash-sidebar button[data-panel]")
          .forEach((item) => item.classList.remove("active"));

        document
          .querySelectorAll(".dash-panel")
          .forEach((panel) => panel.classList.remove("active"));

        button.classList.add("active");
        document.getElementById(button.dataset.panel).classList.add("active");
      });
    });

    const logout = document.getElementById("logoutBtn");

    if (logout) {
      logout.addEventListener("click", () => {
        localStorage.removeItem("stacklySession");
        location.href = "index.html";
      });
    }
  }
})(); 
