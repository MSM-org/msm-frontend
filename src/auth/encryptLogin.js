import { CompactEncrypt, importSPKI } from 'jose';

export async function encryptLogin(body, ticket) {
  const publicKey = await importSPKI(ticket.public_key, 'RSA-OAEP-256');

  const payload = new TextEncoder().encode(
    JSON.stringify({
      user_name: body.user_name,
      password: body.password,
      challenge: ticket.challenge,
    })
  );

  return new CompactEncrypt(payload)
    .setProtectedHeader({
      alg: 'RSA-OAEP-256',
      enc: 'A256GCM',
      kid: ticket.kid,
    })
    .encrypt(publicKey);
}