import User from "../models/model.user.js";
import { comparePassword } from "../utils/password.util.js";
import { generateAccessToken, generateRefreshToken } from "../utils/token.util.js";

const loginService = async ({ email, password }) => {
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
        throw new Error("Invalid email or password");
    }
    const isPasswordValid = await comparePassword(
        password,
        existingUser.password
    );
    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }
    const accessToken = await generateAccessToken(existingUser._id.toString());
    const refreshToken = await generateRefreshToken(existingUser._id.toString());
    return {
        user: {
            id: existingUser._id,
            name: existingUser.name,
            email: existingUser.email
        },
        accessToken,
        refreshToken
    };
};

export default loginService;