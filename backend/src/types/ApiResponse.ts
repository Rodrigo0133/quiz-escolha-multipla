
export type ApiResponse<T> = | {
  sucess: true,
  message: string,
  data: T,
} | {
  sucess: false,
  message: string,
  data?: never
}
