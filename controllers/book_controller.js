import Book from '../models/Book.js';

export async function getAllBooks(req, resp) {
    const books = await Book.find();
    resp.json(books);
    
}

export async function getBookById(req, resp) {
    try {
        const id = req.params.id;
        const book = await Book.findById(id);

        if(book){
            resp.json(!book)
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


export async function addBook(req, resp) {
    try {
        const book = await Book.create(req.body);

        resp.status(201).json(book);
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

export async function deleteBook(req, resp) {
    const id = req.params.id;
    await Book.findByIdAndDelete(id);
    resp.json({
        message: "Livre supprimé avec succès"
    });
    
}


export async function updateBook(req, resp) {
    const id = req.params.id;
    const data = req.body;
    const book = await Book.findByIdAndUpdate(
        id,
        data,
        {new: true, runValidators: true}
    )
    if(book){
        resp.json(book)
    }else{
        resp.status(404).json({message: "Livre introuvable"})
    }
    
}