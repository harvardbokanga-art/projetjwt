import Category from "../models/Category.js";


export async function getAllCategory(req, resp) {
    const categories = await Category.find().populate("Category");
    resp.json(categories);
    
}

export async function getCategoryById(req, resp) {
    try {
        const id = req.params.id;
        const category = await Category.findById(id);

        if(category){
            resp.json(!category)
        }else{
            resp.status(404).json({
                message: "Livre introuvable"
            })
        }
    }catch(error){
        resp.status(400).json({
            message: "Identifiant invalide"
        })
    }
    
}


export async function addCategory(req, resp) {
    try {
        const category = await Category.create(req.body);

        resp.status(201).json(category);
    }catch (error){
        if(error.name === "ValidationError"){
            return resp.status(400).json({
                message: error.message
            })
        }
        resp.status(500).json({
            message: "Erreur interne du serveur"
        })
    }
    
}

export async function deleteCategory(req, resp) {
    const id = req.params.id;
    await Category.findByIdAndDelete(id);
    resp.json({
        message: "Livre supprimé avec succès"
    });
    
}


export async function updateCategory(req, resp) {
    const id = req.params.id;
    const data = req.body;
    const category = await Category.findByIdAndUpdate(
        id,
        data,
        {new: true, runValidators: true}
    )
    if(category){
        resp.json(category)
    }else{
        resp.status(404).json({message: "Livre introuvable"})
    }
    
}