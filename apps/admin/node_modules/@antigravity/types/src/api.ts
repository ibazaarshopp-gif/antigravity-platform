export type ApiSuccess<T> = {
  data: T
  message?: string
}

export type ApiError = {
  error: string
  code?: string
  details?: Record<string, string[]>
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

export type PaginatedResponse<T> = ApiSuccess<T[]> & {
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

export type FormState<T = undefined> =
  | { success: true; data?: T; message?: string }
  | { success: false; errors?: Record<string, string[]>; message?: string }
  | undefined
