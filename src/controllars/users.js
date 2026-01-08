import userService from "../services/users.js"
import  {BedRequestError,ConflicError,NotFoundError}from "../utils/error.js";
class UserControllar {
    async register(req, res){
        const file =req.files.file
        const data = await userService.register(req.body, file)
        return res.status(data.status).json(data)
    }
    async login(req, res, next){
        const data = await userService.login(req.body)
        if (data.status === 404) {
            throw next(new NotFoundError(data.status,data.message))
        }
        return res.status(data.status).json(data)
    }
    async getAllUsers(req, res){
        const data = await userService.getAllUsers()
        return res.status(data.status).json(data)
    }
}

export default new UserControllar()