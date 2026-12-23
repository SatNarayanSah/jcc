import {
  Equals, IsEmail, IsIn, IsOptional, IsString, IsUUID, Length, MaxLength, registerDecorator,
} from 'class-validator';
import { Omittable, PageQuery, SearchQuery, Trim, TrimToNull } from '../common/dto.js';
import { type Inquiry, INQUIRY_STATUSES, type InquiryStatus } from '../entities.js';

/** Local or international numbers with common separators; 7 to 15 digits. Stored as typed. */
function IsPhone() {
  return (target: object, propertyName: string) => registerDecorator({
    name: 'isPhone', target: target.constructor, propertyName,
    validator: {
      validate: (value: unknown) =>
        typeof value === 'string' && value.length <= 40 && /^\+?[\d\s().-]+$/.test(value)
        && /^\d{7,15}$/.test(value.replace(/\D/g, '')),
      defaultMessage: () => 'Enter a valid phone number, for example 98XXXXXXXX or +977 98XXXXXXXX.',
    },
  });
}

export class CreateInquiryDto {
  @IsUUID('4', { message: 'Reload the page and try again.' })
  submissionId: string;

  @Trim()
  @IsString({ message: 'Enter your full name.' })
  @Length(2, 100, { message: 'Enter your full name (2 to 100 characters).' })
  fullName: string;

  @Trim()
  @IsPhone()
  phone: string;

  @IsOptional() @TrimToNull()
  @IsEmail({}, { message: 'Enter a valid email address, or leave it blank.' })
  @MaxLength(254, { message: 'This email is too long.' })
  email?: string | null;

  @IsOptional() @TrimToNull()
  @IsString({ message: 'Enter a program name.' })
  @MaxLength(120, { message: 'The program can be at most 120 characters.' })
  programInterest?: string | null;

  @IsOptional() @TrimToNull()
  @IsString({ message: 'Enter a message.' })
  @MaxLength(1000, { message: 'The message can be at most 1,000 characters.' })
  message?: string | null;

  @Equals(true, { message: 'Tick the box so the college may contact you.' })
  consent: true;

  /** Honeypot. People never see this field; the form always sends it empty. */
  @IsOptional() @TrimToNull()
  @IsString()
  website?: string | null;
}

export class InquiryQuery extends PageQuery {
  @IsOptional()
  @IsIn(INQUIRY_STATUSES, { message: 'Choose a listed status.' })
  status?: InquiryStatus;
}

export class InquirySearchDto extends SearchQuery {
  @IsOptional()
  @IsIn(INQUIRY_STATUSES, { message: 'Choose a listed status.' })
  status?: InquiryStatus;
}

export class UpdateInquiryDto {
  @Omittable()
  @IsIn(INQUIRY_STATUSES, { message: 'Choose a listed status.' })
  status?: InquiryStatus;

  @Omittable() @Trim()
  @IsString({ message: 'Notes must be text.' })
  @MaxLength(5000, { message: 'Notes can be at most 5,000 characters.' })
  privateNotes?: string;
}

export const inquirySummary = (inquiry: Inquiry) => ({
  id: String(inquiry.id),
  fullName: inquiry.fullName,
  phone: inquiry.phone,
  email: inquiry.email,
  programInterest: inquiry.programInterest,
  status: inquiry.status,
  createdAt: inquiry.createdAt.toISOString(),
  updatedAt: inquiry.updatedAt.toISOString(),
});

export const inquiryDetail = (inquiry: Inquiry) => ({
  ...inquirySummary(inquiry),
  message: inquiry.message,
  consentAt: inquiry.consentAt.toISOString(),
  privateNotes: inquiry.privateNotes,
});
