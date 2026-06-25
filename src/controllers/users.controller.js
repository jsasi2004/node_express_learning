const usersData = require('../models/user.model');

const authRegister = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(422).json({ message: "All fields are required" });
    }
    const existingUser = usersData.find(user => user.email === email);
    if (existingUser) {
        return res.status(409).json({ message: "Email already exists" });
    }
    usersData.push({ name, email, password });
    return res.status(201).json({ name, email });
};
const authLogin = async ( req, res)=>{
    const {email,password} = req.body;
    if(!email || !password){
        return res.status(422).json({message:"Credentials required"});
    }
    const existingUser = usersData.find(user => user.email === email);
    if(existingUser){
        if(existingUser.password === password){
            return res.status(200).json({message:`Welcome ${existingUser.name}`});
        }else{
            return res.status(401).json({message:"Invalid Password"});
        }
    }else{
        return res.status(404).json({message:"User not found"});
    }
}

const getUserByNameAndId = async (req, res) => {
    console.log("DEBUG:> a");
    res.send(req.params);
};

const getUserByIdAndName = async (req, res) => {
    res.send(req.params);
};

const getAllUsers = async (req, res) => {
    res.send(req.query);
};

module.exports = {
    authRegister,
    getUserByNameAndId,
    getUserByIdAndName,
    getAllUsers,
    authLogin
};
