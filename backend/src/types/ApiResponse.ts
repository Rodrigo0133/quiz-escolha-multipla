
export type ApiResponse<T> = | {
  sucess: true,
  message: string,
  data: T,
} | {
  sucess: false,
  message: false,
  data: never
}