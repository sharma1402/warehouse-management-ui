
import api from '../lib/api'
import type { UserData } from '../context/AuthContext'

export type LoginResponse = {
  access: string
  refresh: string
  user: UserData
}

export async function loginUser(
  username: string,
  password: string
): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/login/', {
    username,
    password,
  })

  return response.data
}
