import { Entity, Column, ManyToOne } from "typeorm";
import { TenantBaseEntity } from "./TenantBaseEntity";
import { User } from "./User";

@Entity("refresh_tokens")
export class RefreshToken extends TenantBaseEntity {
  @Column()
  token: string;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  user: User;

  @Column()
  expiresAt: Date;

  @Column({ default: false })
  isRevoked: boolean;
}
