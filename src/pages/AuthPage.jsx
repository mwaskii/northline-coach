import React from "react";
import { Field } from "../components/TicketBits.jsx";

export default function AuthPage({ mode, authForm, setAuthForm, authError, onLogin, onSignup, switchTo }) {
  return (
    <section className="nl-auth-view">
      <form className="nl-authcard" onSubmit={mode === "login" ? onLogin : onSignup}>
        <h2>{mode === "login" ? "Sign in" : "Create your account"}</h2>
        {authError && <p className="nl-formerror">{authError}</p>}
        {mode === "signup" && (
          <Field label="Full name">
            <input value={authForm.name} onChange={(e) => setAuthForm((f) => ({ ...f, name: e.target.value }))} placeholder="Jane Wanjiru" />
          </Field>
        )}
        <Field label="Username">
          <input value={authForm.username} onChange={(e) => setAuthForm((f) => ({ ...f, username: e.target.value }))} placeholder="janew" />
        </Field>
        <Field label="Password">
          <input type="password" value={authForm.password} onChange={(e) => setAuthForm((f) => ({ ...f, password: e.target.value }))} placeholder="••••••••" />
        </Field>
        <button className="nl-solidbtn nl-solidbtn--wide" type="submit">
          {mode === "login" ? "Sign in" : "Create account"}
        </button>
        <p className="nl-authswitch">
          {mode === "login" ? (
            <>New here? <button type="button" onClick={() => switchTo("signup")}>Create an account</button></>
          ) : (
            <>Already registered? <button type="button" onClick={() => switchTo("login")}>Sign in</button></>
          )}
        </p>
        <p className="nl-authhint">Admin demo login — username <code>admin</code>, password <code>admin123</code>.</p>
      </form>
    </section>
  );
}
