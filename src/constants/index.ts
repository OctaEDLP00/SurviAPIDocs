/**
 * Mapa constante de códigos HTTP.
 * Usamos 'as const' para congelar los valores literales y permitir la inferencia estricta.
 */
export const HTTP_STATUS_MAP = {
  200: "OK",
  201: "Created",
  202: "Accepted",
  204: "No Content",
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  405: "Method Not Allowed",
  429: "Too Many Requests",
  500: "Internal Server Error",
  502: "Bad Gateway",
  503: "Service Unavailable",
} as const;

/**
 * Utility Type Genérico para obtener respuestas HTTP tipadas.
 * * @template Format - Define la estructura de salida: 'object' | 'tuple'. Por defecto 'object'.
 */
export type HttpResponse<Format extends "object" | "tuple" = "object"> = {
  [Code in keyof typeof HTTP_STATUS_MAP]: Format extends "object"
    ? { code: Code; nameCode: (typeof HTTP_STATUS_MAP)[Code] }
    : [Code, (typeof HTTP_STATUS_MAP)[Code]];
}[keyof typeof HTTP_STATUS_MAP];
