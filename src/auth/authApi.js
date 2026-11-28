import { encryptLogin } from "./encryptLogin"
import { request , getCSRF } from "../api/client"
export const adminLoginPath = '/MSMAdmin2627/login'
export const othersLogin = '/login'

export async function verifyAccount( signal) {

  try{
    return await request('/user',{signal})
  }catch (error) {
    if (error.status === 401) return null
    throw error
  }
}

export async function signIn(credentials, signal,isAdmin) {
  const csrf= await getCSRF(signal)
  //const path=
  const ticket=await request(`/auth/challenge`,{
    method:"POST",
    csrf,
    signal
  })
 

  const jwe = await encryptLogin(credentials,ticket)
  const path = isAdmin ? '/admin/login' : '/operations/login'
   const { user } = await request(path, {
    method: 'POST',
    body: { jwe },
    csrf,
    signal,
  })

  return user
}

export async function signOut() {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      await submitLogout()
      return
    } catch (error) {
      // لو الـ CSRF انتهى، هات واحد جديد وحاول مرة واحدة.
      if (error.status === 419 && attempt === 0) continue

      const needsConfirmation =
        error.status === 401 ||
        error.name === 'TimeoutError' ||
        error instanceof TypeError

      if (needsConfirmation) {
        const user = await verifyAccount(AbortSignal.timeout(8000))
        if (user === null) return
      }

      throw error
    }
  }
}
async function submitLogout() {
  const signal = AbortSignal.timeout(8000)
  const csrf = await getCSRF(signal)

  await request('/logout', {
    method: 'POST',
    csrf,
    signal,
  })
}
