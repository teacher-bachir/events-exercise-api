/**
 * 
 * @param {import("express").Request} req 
 * @param {import("express").Response} res 
 * @param {(data?) => null} next 
 * @returns 
*/
export const notFound = (req, res, next) => {
    return next({
        error: `"${req.method} ${req.url}" does not exists in current server`,
        status: 404,
    });
};

/**
 * 
 * @param {{error:string, status?:number}} err
 * @param {import("express").Request} req 
 * @param {import("express").Response} res 
 * @param {(data?) => null} next 
 * @returns 
 */
export const errorHandler = (err, req, res, next) => {
    return res
        .status(err.status ?? 500)
        .json({ error: err });
};