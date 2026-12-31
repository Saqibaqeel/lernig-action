const tranform = (transform) => {
    return (req, res, next)=>{
        req.body = tranform(req.body)
        next()
    }

}