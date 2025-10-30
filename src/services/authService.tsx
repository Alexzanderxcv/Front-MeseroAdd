import enviroments from "../enviroments";

export interface LoginResponse {
  token: string;
  username: string;
  role: string;
}

interface LoginCredentials {
  username: string;
  password: string;
}

export const setToken = (token: string) => {
  localStorage.setItem("token", token);
};

export const getToken = (): string | null => {
  return localStorage.getItem("token");
};

export const clearToken = () => {
  localStorage.removeItem("token");
};

export const login = async ({ username, password }: LoginCredentials): Promise<LoginResponse> => {
  const { apiPathBase, apiUrl, apiAuth } = enviroments;
  const API_URL = `${apiPathBase}${apiUrl}${apiAuth}/login`;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Credenciales incorrectas o error en el servidor");
  }

  const result = await response.json();
  console.log("🧩 Respuesta completa del backend:", result);

  // ⚠️ Aquí tomamos el "data" interno si existe
  const data = result.data || result;

  // ✅ Guardamos el token si existe
  if (data.token) setToken(data.token);

  // Retornamos datos estandarizados
  return {
    token: data.token || data.accessToken,
    username: data.username,
    role: data.role || data.rol,
  };
};
