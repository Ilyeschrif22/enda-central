import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT,
});

let userProfile = null;

export async function initKeycloak() {
  if (keycloak.didInitialize) {
    return keycloak.authenticated;
  }

  const isPublicForm =
    window.location.pathname === "/form" ||
    /^\/forms(?:\/[^/]+)?$/.test(window.location.pathname);

  try {
    const authenticated = await keycloak.init({
      onLoad: isPublicForm ? "check-sso" : "login-required",
      checkLoginIframe: false,
      pkceMethod: "S256",
      redirectUri:
        window.location.origin + window.location.pathname + window.location.search
    });

    if (authenticated) {
      userProfile = await keycloak.loadUserProfile();
    }

    return authenticated;
  } catch (err) {
    console.error("Keycloak init failed", err);
    return false;
  }
}

export function getUser() {
  if (!keycloak.tokenParsed) {
    return null;
  }

  return {
    ...keycloak.tokenParsed,
    ...(userProfile?.attributes || {}),
  };
}

export function login() {
  keycloak.login();
}

export function logout() {
  keycloak.logout({
    redirectUri: window.location.origin + "/",
  });
}

export function getToken() {
  return keycloak.token;
}

export async function refreshToken(minValidity = 30) {
  await keycloak.updateToken(minValidity);
  return keycloak.token;
}

export default keycloak;