import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export class LoginRequestDto {
  @ApiProperty({
    enum: ['KAKAO', 'APPLE', 'GOOGLE'],
    description: '소셜 로그인 제공자',
  })
  @IsIn(['KAKAO', 'APPLE', 'GOOGLE'])
  socialProvider: string;

  @ApiProperty({ description: '소셜 로그인 ID Token' })
  @IsString()
  @IsNotEmpty()
  idToken: string;

  @ApiProperty({ description: '소셜 로그인 Access Token' })
  @IsString()
  @IsNotEmpty()
  socialAccessToken: string;
  
  @ApiProperty({ description: '소셜 로그인 Refresh Token' })
  @IsString()
  socialRefreshToken: string;
}