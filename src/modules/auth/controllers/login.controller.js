
import { ZodError } from "zod";
import loginSchema from "../validators/login.validator.js";
import loginService from "../services/login.service.js";

const loginController = async (req, res) => {
    try {
        const validatedData = loginSchema.parse(req.body);
        const result = await loginService(validatedData);
        res.cookie("refreshToken", result.refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/api/v1/auth",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                user: result.user,
                accessToken: result.accessToken
            }
        });

    } catch (err) {
        // Validation errors
        if (err instanceof ZodError) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: err.issues.map(issue => ({
                    field: issue.path.join("."),
                    message: issue.message
                }))
            });
        }

        // Invalid credentials
        if (err.message === "Invalid email or password") {
            return res.status(401).json({
                success: false,
                message: err.message
            });
        }

        console.error("Login error:", err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export default loginController;
