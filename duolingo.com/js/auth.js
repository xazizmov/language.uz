(function () {
  const config = window.LINGO_CONFIG || {};
  const configured = Boolean(config.SUPABASE_URL && config.SUPABASE_ANON_KEY);
  let client = null;
  let clientError = "";
  if (configured && window.supabase) {
    try {
      client = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    } catch (error) {
      clientError = error.message || "неверные настройки";
    }
  }
  let callbacks = {};
  let authScreen;
  let authNotice = "";
  let activeMode = "login";

  const make = (tag, attrs, ...children) => {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([key, value]) => {
      if (key === "class") node.className = value;
      else if (key.startsWith("on")) node[key] = value;
      else node.setAttribute(key, value);
    });
    children.flat().filter(x => x != null).forEach(child => {
      node.append(child.nodeType ? child : document.createTextNode(child));
    });
    return node;
  };
  const showError = (node, message) => {
    node.textContent = message;
    node.hidden = !message;
    node.classList.toggle("success", Boolean(message) && node.dataset.success === "true");
  };
  const validEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const hideScreen = () => {
    if (authScreen) authScreen.remove();
    authScreen = null;
  };
  const showScreen = () => {
    hideScreen();
    activeMode = "login";
    authScreen = make("section", { id: "auth-screen", "aria-label": "Вход в LINGO" });
    document.body.append(authScreen);
    paintMode();
  };
  const finish = async (handler, value) => {
    if (handler) await handler(value);
    hideScreen();
  };
  const input = (label, type, autocomplete) => {
    const wrap = make("label", { class: "auth-field" });
    wrap.append(make("span", {}, label));
    const row = make("span", { class: "auth-input-row" });
    const field = make("input", {
      class: "inp",
      type,
      required: "required",
      autocomplete,
      "aria-label": label
    });
    row.append(field);
    if (type === "password") {
      const toggle = make("button", {
        class: "auth-toggle",
        type: "button",
        "aria-label": "Показать пароль",
        onclick: () => {
          field.type = field.type === "password" ? "text" : "password";
          toggle.textContent = field.type === "password" ? "Показать" : "Скрыть";
          toggle.setAttribute("aria-label", field.type === "password" ? "Показать пароль" : "Скрыть пароль");
        }
      }, "Показать");
      row.append(toggle);
    }
    wrap.append(row);
    return { wrap, field };
  };
  const paintMode = () => {
    const modes = [
      ["login", "Вход"],
      ["signup", "Регистрация"],
      ["reset", "Забыли пароль?"]
    ];
    const heading = activeMode === "login" ? "С возвращением!" : activeMode === "signup" ? "Создайте аккаунт" : "Восстановление пароля";
    const form = make("form", { class: "auth-form", novalidate: "novalidate", onsubmit: event => event.preventDefault() });
    const fields = {};
    if (activeMode === "signup") fields.name = input("Имя", "text", "name");
    fields.email = input("Электронная почта", "email", "email");
    if (activeMode !== "reset") fields.password = input("Пароль", "password", activeMode === "login" ? "current-password" : "new-password");
    if (activeMode === "signup") fields.confirm = input("Повторите пароль", "password", "new-password");
    Object.values(fields).forEach(item => form.append(item.wrap));
    const error = make("p", { class: "auth-error", role: "alert", hidden: "hidden" });
    const submit = make("button", { class: "bt auth-submit", type: "submit" },
      activeMode === "login" ? "Войти" : activeMode === "signup" ? "Зарегистрироваться" : "Отправить ссылку");
    form.append(error, submit);
    form.onsubmit = async event => {
      event.preventDefault();
      error.dataset.success = "false";
      showError(error, "");
      const email = fields.email.field.value.trim();
      const password = fields.password && fields.password.field.value;
      if (activeMode === "signup" && !fields.name.field.value.trim()) return showError(error, "Введите имя.");
      if (!validEmail(email)) return showError(error, "Введите корректный адрес электронной почты.");
      if (activeMode !== "reset" && password.length < 6) return showError(error, "Пароль должен содержать не менее 6 символов.");
      if (activeMode === "signup" && password !== fields.confirm.field.value) return showError(error, "Пароли не совпадают.");
      submit.disabled = true;
      submit.textContent = "Загрузка…";
      try {
        if (activeMode === "login") {
          await api.signIn(email, password);
        } else if (activeMode === "signup") {
          const result = await api.signUp(email, password, fields.name.field.value.trim());
          if (!result.session) {
            error.dataset.success = "true";
            showError(error, "Проверьте почту и подтвердите регистрацию, затем войдите.");
            submit.disabled = false;
            submit.textContent = "Зарегистрироваться";
            return;
          }
        } else {
          await api.resetPassword(email);
          error.dataset.success = "true";
          showError(error, "Если адрес зарегистрирован, на него отправлена ссылка для сброса пароля.");
          submit.disabled = false;
          submit.textContent = "Отправить ссылку";
          return;
        }
      } catch (reason) {
        showError(error, reason.message || "Не удалось выполнить запрос. Попробуйте ещё раз.");
        submit.disabled = false;
        submit.textContent = activeMode === "login" ? "Войти" : activeMode === "signup" ? "Зарегистрироваться" : "Отправить ссылку";
      }
    };

    const tabBar = make("div", { class: "auth-tabs", role: "tablist" },
      modes.map(([key, title]) => make("button", {
        class: "auth-tab" + (key === activeMode ? " active" : ""),
        type: "button",
        role: "tab",
        "aria-selected": key === activeMode,
        onclick: () => { activeMode = key; paintMode(); }
      }, title)));
    authScreen.replaceChildren(
      make("div", { class: "auth-card" },
        make("div", { class: "auth-brand" }, make("span", { class: "auth-logo" }, "LINGO"), make("span", { class: "auth-fox", "aria-hidden": "true" }, "🦊")),
        make("h1", {}, heading),
        make("p", { class: "auth-subtitle" }, "Учитесь каждый день — шаг за шагом"),
        authNotice ? make("p", { class: "auth-notice", role: "status" }, authNotice) : null,
        tabBar,
        form,
        make("div", { class: "auth-divider" }, "или"),
        make("button", {
          class: "bt sec auth-guest",
          type: "button",
          onclick: async () => {
            const button = authScreen.querySelector(".auth-guest");
            button.disabled = true;
            button.textContent = "Загрузка…";
            try { await finish(callbacks.onGuest, { notice: authNotice }); }
            catch (reason) {
              button.disabled = false;
              button.textContent = "Продолжить как гость";
              showError(error, reason.message || "Не удалось открыть демо-режим.");
            }
          }
        }, "Продолжить как гость"),
        make("p", { class: "auth-footnote" }, "В гостевом режиме прогресс хранится только в этом браузере.")
      )
    );
  };

  const api = {
    configured: Boolean(client),
    get notice() { return authNotice; },
    async signUp(email, password, name) {
      const { data, error } = await client.auth.signUp({ email, password, options: { data: { name } } });
      if (error) throw error;
      return data;
    },
    async signIn(email, password) {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data;
    },
    async signOut() {
      const { error } = await client.auth.signOut();
      if (error) throw error;
    },
    async resetPassword(email) {
      const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + window.location.pathname });
      if (error) throw error;
    },
    getSession() {
      return client.auth.getSession();
    },
    onAuthStateChange(callback) {
      return client.auth.onAuthStateChange(callback);
    },
    async getProgress(userId) {
      const { data, error } = await client.from("user_stats").select("data").eq("user_id", userId).maybeSingle();
      if (error) throw error;
      return data ? data.data : null;
    },
    async saveProgress(userId, progress) {
      const { error } = await client.from("user_stats").upsert({
        user_id: userId,
        data: progress,
        updated_at: new Date().toISOString()
      });
      if (error) throw error;
    },
    async init(handlers) {
      callbacks = handlers || {};
      if (!configured) {
        authNotice = "Демо-режим: Supabase не настроен";
        await finish(callbacks.onGuest, { notice: authNotice });
        return;
      }
      if (!client) {
        authNotice = clientError
          ? "Демо-режим: ошибка настройки Supabase — " + clientError
          : "Демо-режим: Supabase недоступен";
        await finish(callbacks.onGuest, { notice: authNotice });
        return;
      }
      const { data, error } = await api.getSession();
      if (error) {
        authNotice = "Не удалось проверить сессию: " + error.message;
        showScreen();
      } else if (data.session) {
        await finish(callbacks.onSession, data.session);
      } else {
        showScreen();
      }
      client.auth.onAuthStateChange((event, session) => {
        window.setTimeout(async () => {
          try {
            if (event === "SIGNED_IN" && session) await finish(callbacks.onSession, session);
            if (event === "SIGNED_OUT") {
              if (callbacks.onSignedOut) await callbacks.onSignedOut();
              showScreen();
            }
          } catch (reason) {
            console.error("LINGO auth state error:", reason);
            authNotice = "Не удалось загрузить аккаунт: " + (reason.message || "ошибка");
            showScreen();
          }
        }, 0);
      });
    }
  };
  window.LingoAuth = api;
})();
