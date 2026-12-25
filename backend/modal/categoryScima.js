const { DataTypes } = require("sequelize");
const { db } = require("../utils/db");

const CategoryScima = db.define(
  "CategoryScima",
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
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "category_scima_name_idx",
        fields: ["name"],
      },
    ],
  },
);

module.exports = CategoryScima;
