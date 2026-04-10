import { getUsers, createUser, updateUser, deleteUser} from "../models/userModel.js";
import jwt from "jsonwebtoken"
export const readUsers = async(req, res) => {
    const users = await getUsers()
    res.json({data: users})
}
export const addUser = async(req, res) => {
    const newUser = await createUser(req.body) 
    res.status(201).json({message: "user added successfully", data: newUser})
}


export const editUser = async(req, res) => {
    const id = req.params.id
    const user = await updateUser(id, req.body)
    res.status(200).json({message: "user updated successfully", data: user})
}

export const removeUser = async(req, res) => {
    const id  = req.params.id
    await deleteUser(id)
    res.status(200).json({message: "user deleted successfully"})
} 

export const login = async(req, res) => {
   console.log(req.founduser)
    const token = jwt.sign({id: req.founduser.id, email: req.founduser.email}, "eman")
    res.json({message: "Login successfully",token:token})
}
export const register = async (req, res) => {
    const newUser = await createUser(req.body) 
    res.status(201).json({message: "register completed", data: newUser})
}