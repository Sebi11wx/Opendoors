(() => {
  const $ = selector => document.querySelector(selector);
  const form = $("#login-form");
  if (!form) return;

  let mode = "signin";
  let session = null;
  const config = window.OPENDOORS_AUTH || {};
  const ready = Boolean(config.url && config.publishableKey && !config.url.includes("YOUR_") && !config.publishableKey.includes("YOUR_"));
  const client = ready && window.supabase?.createClient
    ? window.supabase.createClient(config.url, config.publishableKey)
    : null;
  const ro = () => document.documentElement.lang === "ro";

  function message(text, error = false) {
    const target = $("#login-message");
    target.textContent = text;
    target.style.color = error ? "#a33224" : "";
  }

  function setMode(next) {
    mode = next;
    const creating = mode === "signup";
    $("#login-title").textContent = creating
      ? (ro() ? "Creează un cont" : "Create your account")
      : (ro() ? "Bine ai revenit" : "Welcome back");
    $("#login-description").textContent = creating
      ? (ro() ? "Creează un cont pentru a-ți salva modelele preferate." : "Create an account to save your favorite designs.")
      : (ro() ? "Păstrează la îndemână modelele tale preferate." : "Sign in to keep your favorite designs close.");
    $("#login-submit").textContent = creating
      ? (ro() ? "Creează contul" : "Create account")
      : (ro() ? "Continuă" : "Continue");
    $("#login-sign-in").textContent = creating
      ? (ro() ? "Am deja un cont · Autentificare" : "I already have an account · Sign in")
      : (ro() ? "Cont nou · Creează un cont" : "New here? Create an account");
    $("#login-password").autocomplete = creating ? "new-password" : "current-password";
  }

  function setHeaderButton() {
    $("#login-button").textContent = session ? (ro() ? "Deconectare" : "Sign out") : (ro() ? "Autentificare" : "Log in");
  }

  if (client) {
    client.auth.getSession().then(({ data }) => { session = data.session; setHeaderButton(); });
    client.auth.onAuthStateChange((_event, nextSession) => { session = nextSession; setHeaderButton(); });
  }

  $("#login-button").onclick = async () => {
    if (session && client) {
      const { error } = await client.auth.signOut();
      if (error) message(ro() ? "Deconectarea nu a reușit. Încearcă din nou." : "Sign out failed. Please try again.", true);
      return;
    }
    $("#login-overlay").hidden = false;
    setMode("signin");
    message(ready
      ? (ro() ? "Introdu adresa de e-mail și parola." : "Enter your email and password.")
      : (ro() ? "Autentificarea nu este configurată încă. Consultă AUTH_SETUP.md." : "Account sign-in is not configured yet. See AUTH_SETUP.md."));
    $("#login-email").focus();
  };

  // Replace the earlier demo button listener so this control switches account modes.
  const modeButton = $("#login-sign-in");
  const cleanModeButton = modeButton.cloneNode(true);
  modeButton.replaceWith(cleanModeButton);
  cleanModeButton.addEventListener("click", () => {
    setMode(mode === "signin" ? "signup" : "signin");
    message(ready
      ? (ro() ? "Folosește o adresă de e-mail validă și o parolă de cel puțin 6 caractere." : "Use a valid email address and a password with at least 6 characters.")
      : (ro() ? "Configurează Supabase urmând pașii din AUTH_SETUP.md." : "Set up Supabase by following AUTH_SETUP.md."));
  });

  // Capture the submit event before the old demo handler can handle it.
  form.addEventListener("submit", async event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!client) {
      message(ro()
        ? "Autentificarea nu este configurată. Completează valorile din auth-config.js și urmează AUTH_SETUP.md."
        : "Account sign-in is not configured. Add your values to auth-config.js and follow AUTH_SETUP.md.", true);
      return;
    }

    const button = $("#login-submit");
    button.disabled = true;
    message(ro() ? "Se procesează…" : "Working…");
    const email = $("#login-email").value.trim();
    const password = $("#login-password").value;
    try {
      if (mode === "signup") {
        const { data, error } = await client.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${location.origin}${location.pathname}` }
        });
        if (error) throw error;
        if (data.session) {
          message(ro() ? "Cont creat. Ești autentificat." : "Account created. You are signed in.");
        } else {
          message(ro()
            ? "Cont creat. Verifică e-mailul pentru a confirma adresa, apoi autentifică-te."
            : "Account created. Check your email to confirm your address, then sign in.");
          setMode("signin");
        }
      } else {
        const { error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        message(ro() ? "Autentificare reușită." : "You are signed in.");
        window.setTimeout(() => { $("#login-overlay").hidden = true; }, 700);
      }
    } catch (error) {
      const known = {
        "Invalid login credentials": ro() ? "E-mail sau parolă incorectă." : "The email or password is incorrect.",
        "User already registered": ro() ? "Există deja un cont pentru această adresă. Autentifică-te." : "An account already exists for this email. Please sign in.",
        "Password should be at least 6 characters": ro() ? "Parola trebuie să aibă cel puțin 6 caractere." : "Your password must contain at least 6 characters."
      };
      message(known[error.message] || (ro()
        ? "Solicitarea nu a putut fi finalizată. Verifică datele și încearcă din nou."
        : "We could not complete that request. Check your details and try again."), true);
    } finally {
      button.disabled = false;
    }
  }, true);

  $("#language-select").addEventListener("change", () => {
    setMode(mode);
    setHeaderButton();
    if (!ready) message(ro()
      ? "Autentificarea nu este configurată încă. Consultă AUTH_SETUP.md."
      : "Account sign-in is not configured yet. See AUTH_SETUP.md.");
  });
})();
