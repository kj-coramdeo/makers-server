import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Member } from "./entities/member.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class AuthRepository {
  constructor(
    @InjectRepository(Member) private readonly memberRepo: Repository<Member>
  ) {}

  async findOne(socialProvider: string, idToken: string): Promise<Member | null> {
    return this.memberRepo.findOne({ where: { socialProvider, socialId: idToken } });
  }

  async updateSocialTokens(
    memberId: number,
    { socialAccessToken, socialRefreshToken }: { socialAccessToken: string; socialRefreshToken: string; }) {
    await this.memberRepo.update(memberId, { socialAccessToken, socialRefreshToken });
  }

  async updateSocialAccessToken(
    memberId: number,
    socialAccessToken: string
  ) {
    await this.memberRepo.update(memberId, { socialAccessToken });
  }

  async updateTokens(
    memberId: number,
    { accessToken, refreshToken }: { accessToken: string; refreshToken: string; }
  ) {
    await this.memberRepo.update(memberId, { accessToken, refreshToken });
  }
}