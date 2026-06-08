
export interface CreateUserDTO {
  username:     string;
  password:     string;
  gateway:      number;
  connectionId: number;
  country?:     string;
  isAdmin?:     boolean;
}
