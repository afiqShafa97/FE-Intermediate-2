export interface User {
  username: string
  password: string
}

export interface AuthActionResult {
  success: boolean
  message?: string
}

export interface RegisterPayload {
  username: string
  password: string
  confirmPassword: string
}

export interface LoginPayload {
  username: string
  password: string
}

export interface ChangePasswordPayload {
  newPassword: string
  confirmPassword: string
}

export interface AuthStoreState {
  user: User | null
  isAuthenticated: boolean
  register: (payload: RegisterPayload) => AuthActionResult
  login: (payload: LoginPayload) => AuthActionResult
  logout: () => void
  changePassword: (payload: ChangePasswordPayload) => AuthActionResult
}
