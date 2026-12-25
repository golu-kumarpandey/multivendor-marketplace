const { DataTypes } = require("sequelize");
const { db } = require("../utils/db");
const bcrypt = require("bcrypt");

const Seller = db.define(
  "SellerRegister",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "name can not be empty",
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "email can not be empty",
        },
        isEmail: {
          msg: "it is not  valid email",
        },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        min: {
          msg: "password shuld min 3 char",
        },
      },
    },
    isAgree: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    role: {
      type: DataTypes.STRING,
      defaultValue: "seller",
    },
    status: {
      type: DataTypes.ENUM("pending", "active", "deActive"),
      defaultValue: "pending",
    },
    payment: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "inactive",
    },
    method: {
      type: DataTypes.STRING,
      defaultValue: "menualy",
    },
    image: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    shopInfo: {
      type: DataTypes.JSON,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    underscored: true,
    hooks: {
      beforeCreate: async (seller) => {
        seller.password = await bcrypt.hash(seller.password, 10);
      },
    },
  },
);

module.exports = Seller;
