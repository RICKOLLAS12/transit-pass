import { EntryChannel, UserStatus } from '@prisma/client';
export declare class UpdateUserDto {
    fullName?: string;
    phone?: string;
    email?: string;
    password?: string;
    roleId?: string;
    channel?: EntryChannel;
    status?: UserStatus;
}
