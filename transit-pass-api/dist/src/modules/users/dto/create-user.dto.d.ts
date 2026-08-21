import { EntryChannel } from '@prisma/client';
export declare class CreateUserDto {
    fullName: string;
    phone: string;
    email: string;
    password: string;
    roleId: string;
    channel?: EntryChannel;
}
