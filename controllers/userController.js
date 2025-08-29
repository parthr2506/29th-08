const prisma = require("../prisma/index");
const cookieToken = require("../utils/cookieToken");

exports.signup = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !password || !email) {
            return res.status(400).json({
                success: false,
                message: "Please Provide All Items"
            });
        }

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password
            }
        });

        cookieToken(user, res);
    } catch (error) {
        console.error("Signup failed:", error);

        if (error.code === 'P2002') {
            return res.status(409).json({
                success: false,
                message: "Email already in use"
            });
        }
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please Provide Fields"
            });
        }

        const user = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid User"
            });
        }
        if (user.password !== password) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        cookieToken(user, res);
    } catch (error) {
        console.error("Login failed:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

exports.logout = async (req, res, next) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });
    } catch (error) {
        console.error("Logout failed:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};
