const error = (err, req, res, next) => {
    console.error(err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "something went wrong"
    });
};

module.exports = error;
