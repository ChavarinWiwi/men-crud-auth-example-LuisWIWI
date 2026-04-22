import { HTTP_STATUS } from "../utils/httpCodes";

const notFoundHandler = (req,res) =>
    {
        res.status(HTTP_STATUS.NOT_FOUND).json({
            succes:false,
            message: `Route not found: ${req.originalUrl}`
        });

}

export default notFoundHandler;