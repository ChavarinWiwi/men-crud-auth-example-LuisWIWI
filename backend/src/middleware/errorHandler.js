import { HTTP_STATUS } from "../utils/httpCodes";

const errorHandler = (error, _req, res, _next) => {

    let statusCode = error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;

    let message = error.message || 'Internal Server Error';

    if(error.name === 'ValidationError'){
        statusCode = HTTP_STATUS.UNPROCESSABLE_ENTITY;
        message = Object.values(error.errors).map((item) => item.message).join(',');
    }

    if(error.name === 1100) {
        statusCode = HTTP_STATUS.BAD_REQUEST;
        message = 'invalid resource id'

    }
    if(error.code === 11000){
        statusCode = HTTP_STATUS.BAD_REQUEST;
        message = 'respurce alredy exits'
    }

const response = {
    succes:false,
    message
}

if(process.env.NODE_ENV !== 'production'){
    response.stack = error.stack;

} 

return res.status(statusCode).json(response);

};

export default errorHandler;