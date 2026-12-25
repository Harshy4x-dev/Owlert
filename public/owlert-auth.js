import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.0";

const SUPABASE_URL = "https://mcbwffafkeamvunqwzfh.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_UhGqfZL1n-sjHZgsP5-BKA_1yMX2O4Y";
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const byId = (id) => document.getElementById(id);
const status = byId("am");
const authForm = byId("af");
const monitorForm = byId("f");
const monitorList = byId("list");
const authButton = byId("ab");

function showMessage(message, isError = false) {
  if (!status) return;
  status.textContent = message;
  status.style.color = isError ? "var(--down, #dc2626)" : "";
}

function safeText(element, value) {
  element.textContent = value ?? "";
}

function normaliseUrl(value) {
  const trimmed = value.trim();
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const parsed = new URL(candidate);
  if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Use a valid HTTP or HTTPS address.");
  return parsed.toString();
}

async function loadMonitors(user) {
  if (!user || !monitorList) return;
  const { data, error } = await supabase
    .from("owlert_monitors")
    .select("id,name,target_url,monitor_type,is_active,created_at")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    const message = byId("m");
    if (message) safeText(message, "Could not load your monitors. Please refresh and try again.");
    return;
  }

  monitorList.replaceChildren();
  for (const monitor of data || []) {
    const item = document.createElement("li");
    const details = document.createElement("div");
    const name = document.createElement("strong");
    const url = document.createElement("small");
    const state = document.createElement("span");
    safeText(name, monitor.name);
    safeText(url, monitor.target_url);
    safeText(state, monitor.is_active ? "◷ Awaiting first check" : "Paused");
    state.className = "s mu";
    details.append(name, url);
    item.append(details, state);
    monitorList.append(item);
  }

  const total = byId("t");
  if (total) safeText(total, String(data?.length ?? 0));
}

async function syncSession(session) {
  const user = session?.user;
  const loginLink = document.querySelector('nav a[href="#login"]');
  if (loginLink) {
    loginLink.textContent = user ? "Account" : "Log in";
    loginLink.href = user ? "#overview" : "#login";
    loginLink.setAttribute("aria-label", user ? "Signed-in account" : "Log in");
  }
  if (user) {
    await loadMonitors(user);
    const hint = byId("m");
    if (hint) safeText(hint, `Signed in as ${user.email || "your account"}. Monitors are saved securely.`);
  } else {
    const hint = byId("m");
    if (hint) safeText(hint, "Sign in to save monitors to your OWLERT account.");
  }
}

authForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = authForm.querySelector('input[type="email"]')?.value.trim();
  const password = authForm.querySelector('input[type="password"]')?.value;
  const isSignup = location.hash === "#signup";
  if (!email || !password) return showMessage("Enter your email and password.", true);

  authButton.disabled = true;
  authButton.textContent = isSignup ? "Creating account…" : "Signing in…";
  showMessage("");

  try {
    const result = isSignup
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (result.error) throw result.error;

    if (isSignup && !result.data.session) {
      showMessage("Account created. Check your email to confirm your address, then log in.");
    } else {
      showMessage("You're signed in. Loading your monitors…");
      location.hash = "#overview";
      await syncSession(result.data.session);
    }
  } catch (error) {
    showMessage(error instanceof Error ? error.message : "Authentication failed. Please try again.", true);
  } finally {
    authButton.disabled = false;
    authButton.textContent = isSignup ? "Create account" : "Log in";
  }
});

monitorForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = byId("u");
  const message = byId("m");
  const submit = monitorForm.querySelector("button");
  const { data: sessionData } = await supabase.auth.getSession();
  const user = sessionData.session?.user;

  if (!user) {
    if (message) safeText(message, "Please log in before adding a monitor.");
    location.hash = "#login";
    return;
  }

  try {
    const targetUrl = normaliseUrl(input?.value || "");
    const parsed = new URL(targetUrl);
    const name = parsed.hostname.replace(/^www\./, "");
    if (submit) { submit.disabled = true; submit.textContent = "Saving…"; }

    const { error } = await supabase.from("owlert_monitors").insert({
      owner_id: user.id,
      name,
      target_url: targetUrl,
      monitor_type: "website",
      interval_seconds: 300,
      timeout_ms: 10000
    });
    if (error) throw error;

    if (input) input.value = "";
    if (message) safeText(message, "Monitor saved. The scheduled monitoring service is the next setup step.");
    await loadMonitors(user);
  } catch (error) {
    if (message) safeText(message, error instanceof Error ? error.message : "Could not save this monitor.");
  } finally {
    if (submit) { submit.disabled = false; submit.textContent = "Add monitor"; }
  }
});

const accountLink = document.querySelector('nav a[href="#login"]');
if (accountLink) {
  const logout = document.createElement("button");
  logout.type = "button";
  logout.textContent = "Log out";
  logout.className = "btn";
  logout.hidden = true;
  logout.addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();
    if (error) showMessage("Could not sign out. Please try again.", true);
    else { location.hash = "#home"; showMessage("You have been signed out."); }
  });
  accountLink.insertAdjacentElement("afterend", logout);
  supabase.auth.onAuthStateChange((_event, session) => {
    logout.hidden = !session?.user;
    void syncSession(session);
  });
}

