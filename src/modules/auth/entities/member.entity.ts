import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('members')
@Index(['socialProvider', 'socialIdToken'], { unique: true })
export class Member {
  @PrimaryGeneratedColumn({ name: 'member_id' })
  memberId: number;

  @Column({ name: 'social_provider', type: 'varchar' })
  socialProvider: string; // KAKAO, APPLE, GOOGLE, ...

  @Column({ name: 'social_id', type: 'varchar' })
  socialIdToken: string;

  @Column({ name: 'social_access_token', type: 'varchar' })
  socialAccessToken: string;

  @Column({ name: 'social_refresh_token', type: 'varchar', nullable: true })
  socialRefreshToken: string | null;

  @Column({ name: 'access_token', type: 'varchar', nullable: true })
  accessToken: string | null;

  @Column({ name: 'refresh_token', type: 'varchar', nullable: true })
  refreshToken: string | null;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  phone: string;

  @Column({ type: 'varchar' })
  gender: string;

  @Column({ name: 'birth_date', type: 'date' })
  birthDate: string; // 'YYYY-MM-DD'

  @Column({ type: 'varchar' })
  address: string;

  @Column({ type: 'varchar' })
  role: string; // MASTER, ADMIN, MEMBER

  @Column({ name: 'is_leader', type: 'varchar' })
  isLeader: string; // Y, N

  @Column({ type: 'varchar' })
  status: string; // ACTIVE, INACTIVE, WITHDRAWN

  @Column({ name: 'cell_id', type: 'int', nullable: true })
  cellId: number | null;

  @ManyToOne(() => Member, { nullable: true })
  @JoinColumn({ name: 'cell_id' })
  cell: Member | null;

  @Column({ name: 'last_login_at', type: 'datetime' })
  lastLoginAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}