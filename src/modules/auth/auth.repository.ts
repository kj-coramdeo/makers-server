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
    return this.memberRepo.findOne({ where: { socialProvider, socialIdToken: idToken } });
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

  async createMember(data: Partial<Member>): Promise<Member> {
    const member = this.memberRepo.create(data);   // 엔티티 객체만 만듦 (아직 DB에 안 들어감)
    const saved = await this.memberRepo.save(member);   // INSERT 실행, memberId가 채워진 엔티티를 반환
    return saved;           
  }
}