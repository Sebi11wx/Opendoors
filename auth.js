(() => {
  const $ = selector => document.querySelector(selector);
  const form = $("#login-form");
  if (!form) return;

  let mode = "signin";
  let session = null;
  const config = window.OPENDOORS_AUTH || {};
  const configured = Boolean(config.url && config.publishableKey && !config.url.includes("YOUR_") && !config.publishableKey.includes("YOUR_"));
  const client = configured && window.supabase?.createClient
    ? window.supabase.createClient(config.url, config.publishableKey)
    : null;
  window.openDoorsSupabase = client;
  const isRomanian = () => document.documentElement.lang === "ro";
  const isRussian = () => document.documentElement.lang === "ru";

  function setMessage(text, error = false) {
    const element = $("#login-message");
    element.textContent = text;
    element.classList.toggle("is-error", error);
  }

  function setMode(nextMode) {
    mode = nextMode;
    const ro = isRomanian();
    const ru = isRussian();
    const signup = mode === "signup";
    $("#login-title").textContent = signup ? (ru ? "Создать аккаунт" : ro ? "Creează un cont" : "Create your account") : (ru ? "С возвращением" : ro ? "Bine ai revenit" : "Welcome back");
    $("#login-description").textContent = signup ? (ru ? "Создайте аккаунт, чтобы сохранять понравившиеся модели." : ro ? "Creează un cont pentru a-ți salva modelele preferate." : "Create an account to save your favorite designs.") : (ru ? "Войдите, чтобы сохранить понравившиеся модели." : ro ? "Păstrează la îndemână modelele tale preferate." : "Sign in to keep your favorite designs close.");
    $("#login-submit").textContent = signup ? (ru ? "Создать аккаунт" : ro ? "Creează contul" : "Create account") : (ru ? "Продолжить" : ro ? "Continuă" : "Continue");
    $("#login-sign-in").textContent = signup ? (ru ? "У меня уже есть аккаунт · Войти" : ro ? "Am deja un cont · Autentificare" : "I already have an account · Sign in") : (ru ? "Впервые здесь? Создать аккаунт" : ro ? "Cont nou · Creează un cont" : "New here? Create an account");
    $("#login-password").autocomplete = signup ? "new-password" : "current-password";
    $("#login-nickname-label").hidden = !signup;
    $("#login-nickname").hidden = !signup;
    $("#login-nickname").required = signup;
  }

  function updateHeader() {
    const trigger = $("#profile-trigger");
    const profileWrap = $("#profile-menu-wrap");
    const login = $("#login-button");
    const user = session?.user;
    if (!user) {
      profileWrap.hidden = false;
      trigger.hidden = false;
      login.hidden = false;
      $("#login-button-label").textContent = isRussian() ? "Войти" : isRomanian() ? "Autentificare" : "Log in";
      trigger.setAttribute("aria-expanded", "false");
      $("#profile-menu").hidden = true;
      trigger.setAttribute("aria-label", isRussian() ? "Настройки аккаунта" : isRomanian() ? "Setările contului" : "Account settings");
      $("#profile-avatar").title = isRussian() ? "Настройки аккаунта" : isRomanian() ? "Setările contului" : "Account settings";
      $("#sign-in-account-menu").hidden = false;
      $("#switch-account-menu").hidden = true;
      $("#signout-account-menu").hidden = true;
      return;
    }
    const nickname = String(user.user_metadata?.nickname || "").trim();
    const emailName = user.email?.split("@")[0] || "Member";
    const displayName = nickname || emailName;
    const initials = displayName.split(/[\s._-]+/).filter(Boolean).slice(0, 2).map(part => Array.from(part)[0]).join("").toLocaleUpperCase() || "O";
    const allowedAvatarColors = ["clay", "olive", "sand", "ink"];
    const storedAvatarColor = user.user_metadata?.avatar_color;
    const avatarColor = allowedAvatarColors.includes(storedAvatarColor) ? storedAvatarColor : "clay";
    profileWrap.hidden = false;
    trigger.hidden = false;
    login.hidden = true;
    $("#sign-in-account-menu").hidden = true;
    $("#switch-account-menu").hidden = false;
    $("#signout-account-menu").hidden = false;
    trigger.setAttribute("aria-label", isRussian() ? `Настройки аккаунта: ${displayName}` : isRomanian() ? `Setările contului: ${displayName}` : `Account settings: ${displayName}`);
    $("#profile-avatar").title = displayName;
    $("#profile-avatar").dataset.color = avatarColor;
    $("#account-avatar").textContent = initials;
    $("#account-avatar").dataset.color = avatarColor;
    $("#account-name").textContent = nickname || (isRussian() ? "Пользователь OpenDoors" : isRomanian() ? "Membru OpenDoors" : "OpenDoors member");
    $("#account-email").textContent = user.email || "";
    $("#profile-nickname").value = nickname;
    const active = document.querySelector(`[data-avatar-color="${avatarColor}"]`) || document.querySelector('[data-avatar-color="clay"]');
    document.querySelectorAll(".avatar-swatch").forEach(button => {
      const selected = button === active;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function localizeAccount() {
    const ro = isRomanian();
    const ru = isRussian();
    $("#profile-trigger").setAttribute("aria-label", ru ? "Открыть настройки аккаунта" : ro ? "Deschide setările contului" : "Open account settings");
    $("#account-eyebrow").textContent = ru ? "АККАУНТ OPENDOORS" : ro ? "CONT OPENDOORS" : "OPENDOORS ACCOUNT";
    $("#account-title").textContent = ru ? "Профиль" : ro ? "Profilul tău" : "Your profile";
    $("#account-subtitle").textContent = ru ? "Управляйте аккаунтом и личными данными." : ro ? "Gestionează contul și datele personale." : "Manage your account and personal details.";
    $("#nickname-label").textContent = ru ? "Имя пользователя" : ro ? "Pseudonim" : "Nickname";
    $("#profile-nickname").placeholder = ru ? "Как к вам обращаться?" : ro ? "Cum preferi să-ți spunem?" : "How should we call you?";
    $("#save-profile").textContent = ru ? "Сохранить" : ro ? "Salvează" : "Save";
    $("#avatar-label").textContent = ru ? "Цвет профиля" : ro ? "Culoarea avatarului" : "Profile color";
    $(".avatar-swatches").setAttribute("aria-label", ru ? "Выберите цвет аватара" : ro ? "Alege culoarea avatarului" : "Choose an avatar color");
    const swatchLabels = ru ? ["Терракотовый", "Оливковый", "Песочный", "Графитовый"] : ro ? ["Teracotă", "Măsliniu", "Nisip", "Ardezie"] : ["Clay", "Olive", "Sand", "Slate"];
    document.querySelectorAll(".avatar-swatch").forEach((button, index) => button.setAttribute("aria-label", swatchLabels[index]));
    $("#new-email-label").textContent = ru ? "Изменить электронную почту" : ro ? "Schimbă adresa de e-mail" : "Change email address";
    $("#new-email").placeholder = ru ? "Новый адрес электронной почты" : ro ? "Adresa nouă de e-mail" : "New email address";
    $("#save-email").textContent = ru ? "Обновить" : ro ? "Actualizează" : "Update";
    $("#new-password-label").textContent = ru ? "Изменить пароль" : ro ? "Schimbă parola" : "Change password";
    $("#new-password").placeholder = ru ? "Не менее 6 символов" : ro ? "Cel puțin 6 caractere" : "At least 6 characters";
    $("#confirm-password").placeholder = ru ? "Повторите новый пароль" : ro ? "Confirmă parola nouă" : "Confirm new password";
    $("#save-password").textContent = ru ? "Обновить пароль" : ro ? "Actualizează parola" : "Update password";
    $("#profile-menu-heading").textContent = ru ? "Настройки аккаунта" : ro ? "Setări cont" : "Account settings";
    $("#sign-in-account-menu").textContent = ru ? "Войти или создать аккаунт" : ro ? "Autentificare sau creare cont" : "Sign in or create account";
    $("#open-account-settings").textContent = ru ? "Данные профиля" : ro ? "Detalii profil" : "Profile details";
    $("#open-email-settings").textContent = ru ? "Изменить электронную почту" : ro ? "Schimbă adresa de e-mail" : "Change email";
    $("#open-password-settings").textContent = ru ? "Изменить пароль" : ro ? "Schimbă parola" : "Change password";
    $("#switch-account-menu").textContent = ru ? "Сменить аккаунт" : ro ? "Schimbă contul" : "Switch account";
    $("#signout-account-menu").textContent = ru ? "Выйти" : ro ? "Deconectare" : "Sign out";
    $("#switch-account").textContent = ru ? "Сменить аккаунт" : ro ? "Schimbă contul" : "Switch account";
    $("#account-signout").textContent = ru ? "Выйти" : ro ? "Deconectare" : "Sign out";
    $("#close-account").setAttribute("aria-label", ru ? "Закрыть" : ro ? "Închide" : "Close");
  }

  function accountMessage(id, text, error = false) {
    const element = $(id);
    element.textContent = text;
    element.classList.toggle("is-error", error);
  }

  function closeProfileMenu() {
    $("#profile-menu").hidden = true;
    $("#profile-trigger").setAttribute("aria-expanded", "false");
  }

  function openProfileMenu() {
    localizeAccount();
    const menu = $("#profile-menu");
    menu.hidden = !menu.hidden;
    $("#profile-trigger").setAttribute("aria-expanded", String(!menu.hidden));
  }

  function openLogin() {
    closeProfileMenu();
    setMode("signin");
    $("#login-overlay").hidden = false;
    $("#login-email").focus();
  }

  function openAccount() {
    if (!session?.user) return;
    closeProfileMenu();
    updateHeader();
    localizeAccount();
    $("#new-email").value = "";
    $("#new-password").value = "";
    $("#confirm-password").value = "";
    $("#account-overlay").hidden = false;
  }

  if (client) {
    client.auth.getSession().then(({ data }) => {
      session = data.session;
      updateHeader();
    }).catch(() => {});
    client.auth.onAuthStateChange((_event, nextSession) => {
      session = nextSession;
      updateHeader();
      if (!session) $("#account-overlay").hidden = true;
    });
  }

  // Render the account icon immediately while the saved Supabase session loads.
  updateHeader();

  $("#login-button").addEventListener("click", () => {
    if (session?.user) openAccount();
    else openLogin();
  });
  $("#profile-trigger").addEventListener("click", openProfileMenu);
  document.addEventListener("click", event => { if (!event.target.closest("#profile-menu-wrap")) closeProfileMenu(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !$("#profile-menu").hidden) { closeProfileMenu(); $("#profile-trigger").focus(); } });
  function focusAccountSetting(fieldId) {
    closeProfileMenu();
    if (!session?.user) { openLogin(); return; }
    openAccount();
    window.requestAnimationFrame(() => $(fieldId).focus());
  }
  $("#sign-in-account-menu").addEventListener("click", openLogin);
  $("#open-account-settings").addEventListener("click", () => focusAccountSetting("#profile-nickname"));
  $("#open-email-settings").addEventListener("click", () => focusAccountSetting("#new-email"));
  $("#open-password-settings").addEventListener("click", () => focusAccountSetting("#new-password"));
  $("#switch-account-menu").addEventListener("click", () => { closeProfileMenu(); $("#switch-account").click(); });
  $("#signout-account-menu").addEventListener("click", () => { closeProfileMenu(); $("#account-signout").click(); });
  $("#close-account").addEventListener("click", () => { $("#account-overlay").hidden = true; });
  $("#account-overlay").addEventListener("click", event => { if (event.target.id === "account-overlay") event.currentTarget.hidden = true; });

  // Replace the earlier demo control listener with a sign-in / account-creation switch.
  const oldModeButton = $("#login-sign-in");
  const modeButton = oldModeButton.cloneNode(true);
  oldModeButton.replaceWith(modeButton);
  modeButton.addEventListener("click", () => {
    setMode(mode === "signin" ? "signup" : "signin");
    setMessage(configured
      ? (isRussian() ? "Введите данные, чтобы продолжить." : isRomanian() ? "Introdu datele pentru a continua." : "Enter your details to continue.")
      : (isRussian() ? "Сначала добавьте данные Supabase в auth-config.js." : isRomanian() ? "Completează mai întâi datele Supabase din auth-config.js." : "Add your Supabase details to auth-config.js first."));
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!client) {
      setMessage(isRussian() ? "Вход пока не настроен. Проверьте файл auth-config.js." : isRomanian() ? "Autentificarea nu este configurată. Verifică auth-config.js." : "Account sign-in is not configured. Check auth-config.js.", true);
      return;
    }
    const submit = $("#login-submit");
    submit.disabled = true;
    setMessage(isRussian() ? "Обработка…" : isRomanian() ? "Se procesează…" : "Working…");
    const email = $("#login-email").value.trim();
    const password = $("#login-password").value;
    try {
      if (mode === "signup") {
        const nickname = $("#login-nickname").value.trim();
        const signupOptions = { data: { nickname, avatar_color: "clay" } };
        if (location.protocol === "http:" || location.protocol === "https:") {
          signupOptions.emailRedirectTo = new URL(location.pathname, location.origin).toString();
        }
        const { data, error } = await client.auth.signUp({
          email,
          password,
          options: signupOptions
        });
        if (error) throw error;
        if (data.session) {
          setMessage(isRussian() ? "Аккаунт создан. Вы вошли в систему." : isRomanian() ? "Cont creat. Ești autentificat." : "Account created. You are signed in.");
        } else {
          setMessage(isRussian() ? "Аккаунт создан. Подтвердите адрес электронной почты, затем войдите." : isRomanian() ? "Cont creat. Confirmă adresa din mesajul primit pe e-mail, apoi autentifică-te." : "Account created. Confirm your email address, then sign in.");
          setMode("signin");
        }
      } else {
        const { error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage(isRussian() ? "Вход выполнен." : isRomanian() ? "Autentificare reușită." : "You are signed in.");
        window.setTimeout(() => { $("#login-overlay").hidden = true; }, 600);
      }
    } catch (error) {
      const ro = isRomanian();
      const ru = isRussian();
      const errorMessage = typeof error?.message === "string" ? error.message : "";
      const errorCode = typeof error?.code === "string" ? error.code : "";
      const emailRateLimited = errorCode === "over_email_send_rate_limit" || /email.*rate.?limit|rate.?limit.*email/i.test(errorMessage);
      const rateLimited = error?.status === 429 || emailRateLimited || /rate.?limit|too many requests|security purposes.*after/i.test(errorMessage);
      const friendly = {
        "Invalid login credentials": ru ? "Неверный адрес электронной почты или пароль." : ro ? "E-mail sau parolă incorectă." : "The email or password is incorrect.",
        "User already registered": ru ? "Для этого адреса уже создан аккаунт. Войдите." : ro ? "Există deja un cont pentru această adresă. Autentifică-te." : "An account already exists for this email. Please sign in.",
        "Password should be at least 6 characters": ru ? "Пароль должен содержать не менее 6 символов." : ro ? "Parola trebuie să aibă cel puțin 6 caractere." : "Your password must contain at least 6 characters."
      };
      const rateLimitMessage = emailRateLimited
        ? (ru
          ? "Достигнут лимит отправки писем. Настройте собственный SMTP-сервер в Supabase: Authentication → SMTP Settings."
          : ro
            ? "A fost atinsă limita de trimitere a e-mailurilor. Configurează un server SMTP propriu în Supabase: Authentication → SMTP Settings."
            : "The email sending limit has been reached. Configure a custom SMTP provider in Supabase: Authentication → SMTP Settings.")
        : (ru
          ? "Слишком много запросов на регистрацию. Подождите и попробуйте снова позже. Если ограничение сохраняется, проверьте Authentication → Rate Limits в Supabase."
          : ro
            ? "Au fost prea multe cereri de înregistrare. Așteaptă și încearcă din nou mai târziu. Dacă limita persistă, verifică Authentication → Rate Limits în Supabase."
            : "Too many sign-up requests. Wait and try again later. If the limit persists, check Authentication → Rate Limits in Supabase.");
      if (!rateLimited && !friendly[errorMessage]) {
        console.error("OpenDoors authentication request failed", {
          status: error?.status,
          code: errorCode,
          message: errorMessage || "Unknown authentication error"
        });
      }
      setMessage(rateLimited ? rateLimitMessage : friendly[errorMessage] || (ru ? "Не удалось выполнить запрос. Проверьте данные и попробуйте ещё раз." : ro ? "Nu am putut finaliza solicitarea. Verifică datele și încearcă din nou." : "We could not complete that request. Check your details and try again."), true);
    } finally {
      submit.disabled = false;
    }
  }, true);

  $("#profile-form").addEventListener("submit", async event => {
    event.preventDefault();
    const nickname = $("#profile-nickname").value.trim();
    const selected = document.querySelector(".avatar-swatch.is-selected")?.dataset.avatarColor || "clay";
    const button = $("#save-profile");
    button.disabled = true;
    try {
      const { data, error } = await client.auth.updateUser({ data: { nickname, avatar_color: selected } });
      if (error) throw error;
      session = { ...session, user: data.user };
      updateHeader();
      accountMessage("profile-message", isRussian() ? "Профиль сохранён." : isRomanian() ? "Profilul a fost salvat." : "Your profile has been saved.");
    } catch {
      accountMessage("profile-message", isRussian() ? "Не удалось сохранить профиль. Попробуйте ещё раз." : isRomanian() ? "Profilul nu a putut fi salvat. Încearcă din nou." : "We could not save your profile. Please try again.", true);
    } finally { button.disabled = false; }
  });

  document.querySelectorAll(".avatar-swatch").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".avatar-swatch").forEach(item => {
      const chosen = item === button;
      item.classList.toggle("is-selected", chosen);
      item.setAttribute("aria-pressed", String(chosen));
    });
    $("#account-avatar").dataset.color = button.dataset.avatarColor;
  }));

  $("#email-form").addEventListener("submit", async event => {
    event.preventDefault();
    const email = $("#new-email").value.trim();
    if (!email) {
      accountMessage("email-message", isRussian() ? "Введите новый адрес электронной почты." : isRomanian() ? "Introdu adresa nouă de e-mail." : "Enter your new email address.", true);
      return;
    }
    const button = $("#save-email");
    button.disabled = true;
    try {
      const { error } = await client.auth.updateUser({ email });
      if (error) throw error;
      accountMessage("email-message", isRussian() ? "Проверьте почту и подтвердите новый адрес." : isRomanian() ? "Verifică mesajele de confirmare trimise pe e-mail." : "Check your email for the confirmation message.");
    } catch {
      accountMessage("email-message", isRussian() ? "Не удалось изменить адрес. Проверьте его и попробуйте снова." : isRomanian() ? "Adresa nu a putut fi actualizată. Verifică și încearcă din nou." : "We could not update that email. Check it and try again.", true);
    } finally { button.disabled = false; }
  });

  $("#password-form").addEventListener("submit", async event => {
    event.preventDefault();
    const password = $("#new-password").value;
    const confirmation = $("#confirm-password").value;
    if (password.length < 6) {
      accountMessage("password-message", isRussian() ? "Пароль должен содержать не менее 6 символов." : isRomanian() ? "Parola trebuie să aibă cel puțin 6 caractere." : "Use at least 6 characters for your password.", true);
      return;
    }
    if (password !== confirmation) {
      accountMessage("password-message", isRussian() ? "Пароли не совпадают." : isRomanian() ? "Parolele nu se potrivesc." : "The passwords do not match.", true);
      return;
    }
    const button = $("#save-password");
    button.disabled = true;
    try {
      const { error } = await client.auth.updateUser({ password });
      if (error) throw error;
      $("#new-password").value = "";
      $("#confirm-password").value = "";
      accountMessage("password-message", isRussian() ? "Пароль изменён." : isRomanian() ? "Parola a fost schimbată." : "Your password has been changed.");
    } catch {
      accountMessage("password-message", isRussian() ? "Не удалось изменить пароль. Попробуйте ещё раз." : isRomanian() ? "Parola nu a putut fi schimbată. Încearcă din nou." : "We could not change your password. Please try again.", true);
    } finally { button.disabled = false; }
  });

  $("#account-signout").addEventListener("click", async () => {
    if (!client) return;
    const button = $("#account-signout");
    button.disabled = true;
    try {
      const { error } = await client.auth.signOut();
      if (error) throw error;
      session = null;
      closeProfileMenu();
      $("#account-overlay").hidden = true;
      $("#login-email").value = "";
      $("#login-password").value = "";
      setMode("signin");
      setMessage(isRussian() ? "Вы вышли из аккаунта." : isRomanian() ? "Te-ai deconectat." : "You have been signed out.");
      updateHeader();
    } catch {
      accountMessage("profile-message", isRussian() ? "Не удалось выйти из аккаунта. Попробуйте ещё раз." : isRomanian() ? "Deconectarea nu a reușit. Încearcă din nou." : "Sign out failed. Please try again.", true);
    } finally {
      button.disabled = false;
    }
  });

  $("#switch-account").addEventListener("click", async () => {
    if (!client) return;
    const button = $("#switch-account");
    button.disabled = true;
    try {
      const { error } = await client.auth.signOut();
      if (error) throw error;
      session = null;
      updateHeader();
      $("#account-overlay").hidden = true;
      $("#login-email").value = "";
      $("#login-password").value = "";
      setMode("signin");
      setMessage(isRussian() ? "Войдите с другим аккаунтом." : isRomanian() ? "Autentifică-te cu un alt cont." : "Sign in with a different account.");
      $("#login-overlay").hidden = false;
      $("#login-email").focus();
    } catch {
      accountMessage("profile-message", isRussian() ? "Не удалось сменить аккаунт. Попробуйте ещё раз." : isRomanian() ? "Contul nu a putut fi schimbat. Încearcă din nou." : "Could not switch accounts. Please try again.", true);
    } finally {
      button.disabled = false;
    }
  });

  $("#language-select").addEventListener("change", () => {
    setMode(mode);
    localizeAccount();
    updateHeader();
  });

  setMode("signin");
  localizeAccount();
  updateHeader();
})();
