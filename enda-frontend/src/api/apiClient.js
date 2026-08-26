import keycloak, { initKeycloak } from "../services/KeycloakService";

const TOKEN_MIN_VALIDITY_SECONDS = 30;

async function getAccessToken() {
  if (!keycloak.didInitialize) {
    await initKeycloak();
  }

  if (!keycloak.authenticated) {
    return null;
  }

  try {
    await keycloak.updateToken(TOKEN_MIN_VALIDITY_SECONDS);
    return keycloak.token || null;
  } catch (err) {
    console.error("[apiClient] Impossible de rafraîchir le jeton Keycloak", err);
    throw err;
  }
}

export async function apiFetch(url, options = {}) {
  const token = await getAccessToken();

  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401 && token) {
    try {
      // keycloak-js updateToken() resolves to a boolean (did a refresh happen)
      // — the actual token is re-exposed on keycloak.token afterward.
      await keycloak.updateToken(0);
      const freshToken = keycloak.token || token;
      if (freshToken) {
        const retryHeaders = new Headers(options.headers || {});
        retryHeaders.set("Authorization", `Bearer ${freshToken}`);
        return fetch(url, { ...options, headers: retryHeaders });
      }
    } catch (err) {
      console.error("[apiClient] Jeton 401 et rafraîchissement impossible", err);
    }
  }

  return response;
}

export default apiFetch;