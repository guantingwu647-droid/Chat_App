import { UserModel } from './users.model.js';

export class UserDto {
    public id: number;
    public email: string;
    public username: string;

    constructor(user: UserModel) {
        this.id = user.id;
        this.email = user.email;
        this.username = user.username;
    }

    static fromUser(user: UserModel): UserDto {
        return new UserDto(user);
    }
}
