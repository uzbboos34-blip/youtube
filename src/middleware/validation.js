import { BedRequestError,InternalServerError } from "../utils/error.js"
import validations from "../validations/validations.js"

class UserMiddleware {
    register = (req, res, next) =>{
        try {
            const {error} = validations.registerSchema.validate(req.body)
            if (error) {
                next(new BedRequestError(400, error.details[0].message))
            }
            next()
        } catch (error) {
            throw next(new InternalServerError(500, error))
            
        }
    }
    login = (req, res, next) =>{
        try {
            const {error} = validations.loginSchema.validate(req.body)
            if (error) {
                next(new BedRequestError(400, error.details[0].message))
            }
            next()
        } catch (error) {
            throw next(new InternalServerError(500, error))
            
        }
    }
}

export default new UserMiddleware()