import Jwt from "jsonwebtoken";
import pool from "../database/config.js"
import bcrypt from "bcrypt"
import { join, extname } from "path";
class UserService {
        async register(body, file){
        const {username, password} = body
        
        const filename = Date.now() + extname(file.name)
        console.log(join(process.cwd(),"uploads",filename));
        
        await file.mv(join(process.cwd(),"src","uploads",filename))
        
        const passHash = await bcrypt.hash(password,10)

        const newUser = await pool.query("insert into users(username, password, avatar) values($1, $2, $3) RETURNING *", [username, passHash, filename])
        
        let id = newUser.rows[0].id

        return{
            status:201,
            message:"Yangi user qo'shildi",
            accessToken:Jwt.sign({id,username},process.env.JWT_SECRET)
        }
    }

    async login(body){
        const {username, password} = body

        const existUsername = await pool.query("select * from users where username=$1",[username])

        if (!existUsername.rows.length) {
            return{
                status:404,
                message:"Username or password wrong"
            }
        }
        if (!await bcrypt.compare(password,existUsername.rows[0].password)) {
            return{
                status:404,
                message:"Username or password wrong"
            }
        }
        return{
            status:201,
            message:"User successfull login",
            accessToken:Jwt.sign({id:existUsername.rows[0].id,username:existUsername.rows[0].username},process.env.JWT_SECRET)
        }

    }

    async getAllUsers(){
        const users = await pool.query("SELECT * FROM users");
            
            return{
                status:200,
                message:"Users fetched successfully",
                data:users.rows
            }
    }
}

export default new UserService()