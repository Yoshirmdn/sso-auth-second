function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Environment variable ${name} belum diisi`);
  return value;
}

/** Env server. Dibaca lazy supaya `next build` tidak gagal bila env belum ada. */
export const env = {
  get ssoIssuer() {
    return required("SSO_ISSUER");
  },
  get ssoClientId() {
    return required("SSO_CLIENT_ID");
  },
  get ssoClientSecret() {
    return required("SSO_CLIENT_SECRET");
  },
};
