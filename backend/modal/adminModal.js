const { DataTypes } = require("sequelize");
const { db } = require("../utils/db");
const bcrypt = require("bcrypt");

const Admin = db.define(
  "Admin",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: null,
    },
    role: {
      type: DataTypes.ENUM("user", "admin", "seller"),
      allowNull: false,
      defaultValue: "user",
    },
  },
  {
    timestamps: true,
    underscored: true,
    hooks: {
      beforeCreate: async (admin) => {
        admin.password = await bcrypt.hash(admin.password, 10);
      },
    },
  },
);

module.exports = Admin;
