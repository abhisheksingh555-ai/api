
import User from "../models/model.user.js";
import { hashPassword } from "../utils/password.util.js";

const registerService = async ({ name, email, password }) => {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error("User already exists");
    }
    const hashedPassword = await hashPassword(password);
    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });
    return {
        id: user._id,
        name: user.name,
        email: user.email
    };
};

export default registerService;