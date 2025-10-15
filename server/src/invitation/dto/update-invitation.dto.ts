import { PartialType } from '@nestjs/mapped-types';
import { CreateInvitationDto } from './create-invitation.dto.js';

export class UpdateInvitationDto extends PartialType(CreateInvitationDto) {}
