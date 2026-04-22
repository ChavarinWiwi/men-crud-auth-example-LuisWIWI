import jwt from 'jsonwebtoken'

import User from "../models/User.js";
import asyncHanfler from "../utils/appError.js";
import AppError from '../utils/appError.js';
import { HTTP_STATUS} from '../utils/httpCodes.js';

const signToken = (user) =>
    jwt.sign(
        {
            userId: user._id,
            email: user.email
        },
           process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || 'id' }
        
    );
    export const register = asyncHandler(asyc (req, res, next) => {
        const { name, email, password } = req.body;
        
        const existingUser = await User.findOne ({ email });

        if ( existingUser) {
            return next (new AppError('User alredy in use', HTTP_STATUS.BAD_REQUEST));
        }

        const user = await User.create({
            name,
            email,
            password
        });
        const token =singToken(user);
        return res.status(HTTP_STATUS.CREATED).json({
            succes: true,
            message: "User registered succesfully",
            data:{
                user,
                token
            }
        });

    });