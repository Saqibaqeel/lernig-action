const Food = require("../models/food");
const mongoose = require ('mongoose')

const createFood = async (req, res) => {
  const { name, price, desc, quantity, area } = req.body;
  try {
    const newFood = new Food({ name, price, desc, quantity, area });
    await newFood.save();
    res.status(201).json(newFood);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};



const searchFood = async (req, res) => {
    try {
        const { name, price, area } = req.query;

        let filter = {};

        // 🔍 Name filter
        if (name) {
            filter.name = { $regex: name, $options: "i" };
        }

        // 📍 Area filter
        if (area) {
            filter.area = { $regex: area, $options: "i" };
        }

        // 💰 Price filter (exact match)
        if (price) {
            filter.price = Number(price);
        }

        const foods = await Food.find(filter);

        res.status(200).json({
            success: true,
            data: foods
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getFood = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // Default to page 1
    const pageLimit = 10;

    const total = await Food.countDocuments();

    const totalPage = Math.ceil(total / pageLimit);

    const foods = await Food.find()
      .skip((page - 1) * pageLimit)
      .limit(pageLimit);

    res.status(200).json({
      success: true,
      currentPage: page,
      nextPage: page < totalPage ? page + 1 : null,
      previousPage: page > 1 ? page - 1 : null,
      total,
      totalPage,
      data: foods,
    });
  } catch (error) {
    console.log("Error while getting foods:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


module.exports = { createFood, searchFood, getFood};
