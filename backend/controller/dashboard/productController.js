const asyncHandler = require("express-async-handler");
const { formidable } = require("formidable");
const cloudinary = require("cloudinary").v2;
const { Op } = require("sequelize");
const Product = require("../../modal/productModal");
const AppError = require("../../utils/appError");
const successResponse = require("../../utils/response");

const createSlug = (value) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getFieldValue = (field) => (Array.isArray(field) ? field[0] : field);

const createProduct = asyncHandler(async (req, res, next) => {
  const form = formidable({ multiples: true });
  const [fields, files] = await form.parse(req);

  let name = getFieldValue(fields.name);
  const description = getFieldValue(fields.description);
  const price = getFieldValue(fields.price);
  const discount = getFieldValue(fields.discount);
  const stock = getFieldValue(fields.stock);
  const category = getFieldValue(fields.category);
  const brand = getFieldValue(fields.brand);
  const shopName = getFieldValue(fields.shopName);

  const imageFiles = files.images
    ? Array.isArray(files.images)
      ? files.images
      : [files.images]
    : [];

  if (!name || !String(name).trim()) {
    return next(new AppError("Product name is required", 400));
  }
  if (price === undefined || price === null || price === "") {
    return next(new AppError("Product price is required", 400));
  }
  if (!category || !String(category).trim()) {
    return next(new AppError("Product category is required", 400));
  }

  name = String(name).trim();
  const slug = createSlug(name);

  cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
    secure: true,
  });

  let allImageUrl = [];
  for (let i = 0; i < imageFiles.length; i++) {
    const file = imageFiles[i];
    if (!file?.filepath) continue;
    const result = await cloudinary.uploader.upload(file.filepath, {
      folder: "products",
    });
    allImageUrl = [...allImageUrl, result.secure_url || result.url];
  }

  const product = await Product.create({
    name,
    slug,
    description: description ? String(description).trim() : "",
    price: Number(price),
    discount: discount ? Number(discount) : 0,
    stock: stock ? parseInt(stock, 10) : 0,
    category: String(category).trim(),
    brand: brand ? String(brand).trim() : "",
    shop_name: shopName ? String(shopName).trim() : "",
    image: allImageUrl[0] || "",
    images: allImageUrl,
    seller_id: req.id,
  });

  successResponse(res, 201, {
    message: "Product added successfully",
    data: product,
  });
});

const getProducts = asyncHandler(async (req, res) => {
  const { page, searchValue, perPage } = req.query;
  const sellerId = req.id;

  const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
  const parsedPerPage = Math.max(parseInt(perPage, 10) || 5, 1);
  const skipPage = parsedPerPage * (parsedPage - 1);

  if (searchValue && String(searchValue).trim()) {
    const query = `%${String(searchValue).trim()}%`;
    const { count, rows } = await Product.findAndCountAll({
      where: {
        seller_id: sellerId,
        [Op.or]: [
          { name: { [Op.like]: query } },
          { category: { [Op.like]: query } },
          { brand: { [Op.like]: query } },
          { description: { [Op.like]: query } },
        ],
      },
      limit: parsedPerPage,
      offset: skipPage,
      order: [["created_at", "DESC"]],
    });

    return res.status(200).json({
      status: true,
      products: rows,
      totalProduct: count,
    });
  } else {
    const { count, rows } = await Product.findAndCountAll({
      where: {
        seller_id: sellerId,
      },
      limit: parsedPerPage,
      offset: skipPage,
      order: [["created_at", "DESC"]],
    });

    return res.status(200).json({
      status: true,
      products: rows,
      totalProduct: count,
    });
  }
});

const getProduct = asyncHandler(async (req, res, next) => {
  const { productId } = req.params;
  const sellerId = req.id;

  const product = await Product.findOne({
    where: {
      product_id: productId,
      seller_id: sellerId,
    },
  });

  if (!product) {
    return next(new AppError("Product not found", 404));
  }

  return res.status(200).json({
    status: true,
    product,
  });
});

const productUpdate = asyncHandler(async (req, res, next) => {
  let {
    name,
    description,
    stock,
    price,
    discount,
    brand,
    category,
    productId,
  } = req.body;
  const sellerId = req.id;

  if (!productId) {
    return next(new AppError("Product ID is required", 400));
  }

  const existing = await Product.findOne({
    where: {
      product_id: productId,
      seller_id: sellerId,
    },
  });

  if (!existing) {
    return next(new AppError("Product not found", 404));
  }

  const trimmedName = name !== undefined ? String(name).trim() : existing.name;
  const slug = createSlug(trimmedName);

  await existing.update({
    name: trimmedName,
    slug,
    category:
      category !== undefined ? String(category).trim() : existing.category,
    description:
      description !== undefined
        ? String(description).trim()
        : existing.description,
    stock:
      stock !== undefined && stock !== ""
        ? parseInt(stock, 10)
        : existing.stock,
    price: price !== undefined && price !== "" ? Number(price) : existing.price,
    discount:
      discount !== undefined && discount !== ""
        ? Number(discount)
        : existing.discount,
    brand: brand !== undefined ? String(brand).trim() : existing.brand,
  });

  return res.status(200).json({
    status: true,
    product: existing,
    message: "Product updated successfully",
  });
});

const productImageUpdate = asyncHandler(async (req, res, next) => {
  const form = formidable({ multiples: true });
  const [fields, files] = await form.parse(req);

  const oldImage = getFieldValue(fields.oldImage);
  const productId = getFieldValue(fields.productId);
  const newImageFile = getFieldValue(files.newImage);
  const sellerId = req.id;

  if (!productId || !oldImage || !newImageFile?.filepath) {
    return next(
      new AppError("Product ID, old image, and new image are required", 400),
    );
  }

  const product = await Product.findOne({
    where: {
      product_id: productId,
      seller_id: sellerId,
    },
  });

  if (!product) {
    return next(new AppError("Product not found", 404));
  }

  cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
    secure: true,
  });

  const result = await cloudinary.uploader.upload(newImageFile.filepath, {
    folder: "products",
  });

  if (!result?.url) {
    return next(new AppError("Image upload failed", 500));
  }

  const newUrl = result.secure_url || result.url;
  const currentImages = Array.isArray(product.images)
    ? [...product.images]
    : product.image
      ? [product.image]
      : [];

  const index = currentImages.findIndex((img) => img === oldImage);
  if (index !== -1) {
    currentImages[index] = newUrl;
  } else {
    currentImages.push(newUrl);
  }

  await product.update({
    images: currentImages,
    image: currentImages[0] || newUrl,
  });

  return res.status(200).json({
    status: true,
    product,
    message: "Product image updated successfully",
  });
});

module.exports = {
  createProduct,
  getProducts,
  getProduct,
  productUpdate,
  productImageUpdate,
};
