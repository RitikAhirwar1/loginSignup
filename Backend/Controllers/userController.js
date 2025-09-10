// import { userModel } from "../Model/User.model"

const userModel = require("../Model/User.model.js")
const validator = require("validator")

const jwt = require("jsonwebtoken")

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET_KEY)
}

const bcrypt = require("bcrypt")

const userRegister = async (req, res) => {

    const { name, email, password } = req.body
    try {
        const response = await userModel.findOne({ email })
        if (response) {

            return res.send("User Already Exist")
        }
        //validation email formate & strong password
        if (!validator.isEmail(email)) {
            return res.send({ success: false, msg: "Enter Valid Email" })
        }
        if (password.length < 8) {
            return res.send({ success: false, msg: "Enter strong password" })
        }


        const hashPassword = await bcrypt.hash(password, 10)  //10 is solt round

        const hashUser = new userModel({ name, email, password: hashPassword })
        await hashUser.save();

        res.send({ success: true, msg: "User register successfully..." })

    } catch (error) {
        console.log(error)
        res.send({ success: false, msg: "user is not registered....", err: error.message })

    }
}
const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const User = await userModel.findOne({ email });
        if (!User) {
            return res.send({ success: false, msg: "Enter valid email" })
        }
        bcrypt.compare(password, User.password, (err, result) => {
            if (!result) {
                return res.send({ success: false, msg: "Enter valid password" })

            }
            const token = createToken(User._id);
            console.log("login successfully")
            res.send({ success: true, msg: "user login successfully", token: token })

        })
    } catch (error) {
        console.log(error)
        res.send({ success: false, msg: "user is not registered....", err: error.message })
    }
}


module.exports = { userLogin, userRegister }