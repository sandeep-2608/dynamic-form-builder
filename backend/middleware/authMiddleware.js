const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
      errors: ["Invalid or missing token"],
    });
  }

  next();
};

export default authMiddleware;
