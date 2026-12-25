const { formidable } = require("formidable");
const cloudinary = require("cloudinary").v2;
const { Op } = require("sequelize");
const Category = require("../../modal/categoryScima");

const createSlug = (value) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getFieldValue = (field) => (Array.isArray(field) ? field[0] : field);

const categoryAdd = async (req, res) => {
  try {
    const form = formidable({});
    const [fields, files] = await form.parse(req);

    const name = getFieldValue(fields.name);
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        status: false,
        message: "Category name is required",
      });
    }

    const imageFile = getFieldValue(files.image);
    if (!imageFile?.filepath) {
      return res.status(400).json({
        status: false,
        message: "Category image is required",
      });
    }

    cloudinary.config({
      cloud_name: process.env.CLOUD_NAME,
      api_key: process.env.API_KEY,
      api_secret: process.env.API_SECRET,
      secure: true,
    });

    const result = await cloudinary.uploader.upload(imageFile.filepath, {
      folder: "categories",
    });

    if (!result?.url) {
      return res.status(404).json({
        status: false,
        message: "Image upload failed",
      });
    }

    const categoryData = {
      name: name.trim(),
      slug: createSlug(name),
      image: result.secure_url || result.url,
    };

    const category = await Category.create(categoryData);

    return res.status(201).json({
      status: true,
      message: "Category added successfully",
      data: category,
    });
  } catch (error) {
    console.error("category add error:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error",
    });
  }
};

const getCategory = async (req, res) => {
  const { page, searchValue, perPage } = req.query;

  try {
    let skipPage = "";
    if (perPage && page) {
      skipPage = parseInt(perPage, 10) * (parseInt(page, 10) - 1);
    }

    if (searchValue && page && perPage) {
      const { count, rows } = await Category.findAndCountAll({
        where: {
          name: {
            [Op.like]: `%${searchValue.trim()}%`,
          },
        },
        limit: parseInt(perPage, 10),
        offset: skipPage,
        order: [["created_at", "DESC"]],
      });

      return res.status(200).json({
        status: true,
        totalCategory: count,
        categories: rows,
      });
    } else if (searchValue === "" && page && perPage) {
      const { count, rows } = await Category.findAndCountAll({
        limit: parseInt(perPage, 10),
        offset: skipPage,
        order: [["created_at", "DESC"]],
      });

      return res.status(200).json({
        status: true,
        totalCategory: count,
        categories: rows,
      });
    } else {
      const { count, rows } = await Category.findAndCountAll({
        order: [["created_at", "DESC"]],
      });

      return res.status(200).json({
        status: true,
        totalCategory: count,
        categories: rows,
      });
    }
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      status: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  categoryAdd,
  getCategory,
};
