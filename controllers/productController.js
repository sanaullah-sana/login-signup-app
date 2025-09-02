import { ProductModel } from "../model/Prod.js";

export const handleGetAllProducts  = async (req, res) => {
    try {
        const prodsData = await ProductModel.find();
       return res.json(prodsData);
    } catch (error) {
        
    }
}

export const handlePostProduct =  async (req , res) => {
    try {
     const {name, desc, price} = req.body;
   const newproduct = new ProductModel({
    name,
    desc,
    price
   })
   await newproduct.save();
   res.json({message: 'Data Added Successfully to MongoDB'})
    } catch (error) {
        
    }
}

export const handleDeleteProduct = async (req, res) => {
try {
    const { id } = req.params;
    const deleted = await ProductModel.findByIdAndDelete(id);
    if(!deleted) {
        return res.status(404).json({ message: 'Product not found' });
    }
    res.json({message: 'Product Deleted Successfully'})
} catch (error) {
    
}
}

export const handleUpdateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const updated = await ProductModel.findByIdAndUpdate(id, updateData, { new: true });

        if (!updated) {
            return res.status(404).json({ message: 'Product Not Found' });
        }

        return res.json({ message: 'Product Updated Successfully', updated });
    } catch (error) {
        console.error('Update error:', error);
        return res.status(500).json({ message: 'Server Error' });
    }
}


export const handleUpdatePartialProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updated = await ProductModel.findByIdAndUpdate(id, updateData, { new: true });

    if (!updated) {
      return res.status(404).json({ message: 'Product Not Found' });
    }

    return res.json({ message: 'Product Partially Updated', updated });
  } catch (error) {
    console.error('Patch error:', error);
    return res.status(500).json({ message: 'Server Error' });
  }
}