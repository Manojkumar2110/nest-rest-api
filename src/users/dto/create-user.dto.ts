import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';
export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email:string;
  
  @IsNotEmpty()
  @IsEnum(['Intern','Engineer','Admin'],{message:'role must be Intern, Engineer or Admin'})
  role:'Intern'|'Engineer'|'Admin';
}