import mongoose from "mongoose";

const prodSchema = new mongoose.Schema({
    name : String,
    desc : String,
    price : Number
})

export const ProductModel = mongoose.model('prods', prodSchema);