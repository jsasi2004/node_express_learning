const getBody = async (req, res) => {
    const a = req.body;
    console.log(req.headers["aaa"]);
    res.json({ "a": "hi" });
};

module.exports = {
    getBody
};
