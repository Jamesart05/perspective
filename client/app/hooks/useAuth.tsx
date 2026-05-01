import axios from "axios"

type User = {
    name: string,
    email: string,
    password: string
}

type AuthResponse = {
  token: string
  user: User
}

// Partial<user>

export const useLogin = () => {
  const login = async(formData: Partial<User>): Promise<AuthResponse> => {
    try {
      const { data } = await axios.post<AuthResponse>(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, formData)
      return data
    } catch(error: unknown) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Something went wrong')
      }
      throw error
    }
  }

  return { login }
}
export const useLogout = async() => {
    return await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`)
}

export const useRegister = () => {
  const register = async (formData: User): Promise<AuthResponse> => {
    try {
      const { data } = await axios.post<AuthResponse>(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, formData)
      return data
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        throw new Error(err.response?.data?.message || 'Something went wrong')
      }
      throw err
    } 
  }

  return { register }
}