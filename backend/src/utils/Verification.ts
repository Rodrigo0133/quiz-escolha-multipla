export function VerificateExist(params: [any]): boolean{
  return !params.some(u => u === "" || u === undefined || u === null);
}