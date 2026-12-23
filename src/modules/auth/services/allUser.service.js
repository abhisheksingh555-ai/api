import User from "../models/model.user.js";

export const allUserService = async (filter = {}) => {
  const users = await User.find(filter).select("-password");

  return users;
};