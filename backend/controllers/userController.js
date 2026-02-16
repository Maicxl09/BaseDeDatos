import { createUser } from '../models/userModel.js';
export const saveUser = async (req, res) => {
    const {name} = req.body;
    await createUser(name);
    res.json({ message: 'Usuario guardado'});
};

//Manejar la logica de negocio y las respuestas http