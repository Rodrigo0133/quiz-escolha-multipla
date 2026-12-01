export class AllErrors extends Error{
  constructor(
    public message: string,
    public code: "NOT_FOUND" | "INVALID",
    public StatusCode? : number,
  ){
    super(message)
    this.name = "AllErrors"
  }
}