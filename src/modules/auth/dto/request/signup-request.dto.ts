import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsString, IsDateString, IsOptional, Matches } from 'class-validator';

export class SignupRequestDto {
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
  
  @ApiProperty({ description: '소셜 로그인 Refresh Token', required: false })
  @IsOptional()
  @IsString()
  socialRefreshToken?: string;

  // 회원정보 5개.
  @ApiProperty({ description: '이름', example: '김경중' })
  @IsString()
  @IsNotEmpty()
  name: string;
  
  @ApiProperty({ description: '전화번호', example: '010-1234-5678' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^010-\d{4}-\d{4}$/, { message: '전화번호 형식이 올바르지 않습니다.' })
  phone: string;

  @ApiProperty({
    enum: ['male', 'female'],
    description: '성별',
  })
  @IsIn(['male', 'female'])
  gender: string;
  
  @ApiProperty({ description: '생년월일', example: '2000-01-01' })
  @IsDateString()
  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)  
  birthDate: string;
  
  @ApiProperty({ description: '주소' })
  @IsString()
  @IsNotEmpty()  
  address: string;
}