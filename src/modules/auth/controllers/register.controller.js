
import { ZodError } from "zod";
import registerSchema from "../validators/register.validator.js";
import registerService from "../services/register.service.js";

const registerController = async (req, res) => {
    try {
        const validatedData = registerSchema.parse(req.body);
        const user = await registerService(validatedData);
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user
        });

    } catch (err) {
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
        if (err.message === "User already exists") {
            return res.status(409).json({
                success: false,
                message: err.message
            });
        }
        console.error("Registration error:", err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export default registerController;
