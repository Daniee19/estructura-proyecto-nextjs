export type User = {
  id: string;
  name: string;
  email: string;
};

//Es lo que enviamos, no necesariamente lo que recibimos.
export type CreateUserDTO = {
  name: string;
  email: string;
}