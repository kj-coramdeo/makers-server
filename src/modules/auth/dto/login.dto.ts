import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsIn(['KAKAO', 'APPLE', 'GOOGLE'])
  socialProvider: string;

  @IsString()
  @IsNotEmpty()
  accessToken: string;
  
  @IsString()
  refreshToken: string;
}