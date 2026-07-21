export const PAGBANK_API =
  process.env.NODE_ENV === "production"
    ? "https://api.pagseguro.com"
    : "https://sandbox.api.pagseguro.com";

export const PAGBANK_TOKEN = process.env.PAGBANK_TOKEN!;