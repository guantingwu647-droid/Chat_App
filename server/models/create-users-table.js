'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class create - users - table extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  create - users - table.init({
    username: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'create-users-table',
  });
  return create - users - table;
};