import { BaseRepository } from '#base-classes/repository.js';
import { sequelize } from '#db/index.js';
import { initUserModel, UserModel } from './users.model.js';

export class UserRepository extends BaseRepository<UserModel> {
    constructor() {
        // Initialize the model and pass it to the base class
        const model = initUserModel(sequelize);
        super(model);
    }

    async getByEmail(email: string) {
        return this.db.findOne({ where: { email } });
    }

    async incrementTokenVersion(userId: number): Promise<number> {
        // .increment returns [[affectedRows], affectedCount]
        const result = await this.db.increment('token_version', {
            by: 1,
            where: { id: userId },
        });

        // result[0][1] is usually the affected count in Sequelize
        return result[1] || 0;
    }
}
