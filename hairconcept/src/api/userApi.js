import API from "./api";


// SIGNUP
export const signup = async (
  formData
) => {
  try {

    const res = await API.post(
      "/auth/signup",
      formData
    );

    return res.data;

  } catch (error) {

    throw (
      error.response?.data || {
        message:
          "Signup failed",
      }
    );

  }
};


// LOGIN
export const login = async (
  formData
) => {
  try {

    const res = await API.post(
      "/auth/login",
      formData
    );

    return res.data;

  } catch (error) {

    throw (
      error.response?.data || {
        message:
          "Login failed",
      }
    );

  }
};


// GET PROFILE
export const getUserProfile =
  async () => {
    try {

      const res = await API.get(
        "/auth/profile"
      );

      return res.data;

    } catch (error) {

      throw (
        error.response?.data || {
          message:
            "Failed to fetch profile",
        }
      );

    }
  };


// FORGOT PASSWORD
export const forgotPassword =
  async (email) => {
    try {

      const res = await API.post(
        "/auth/forgot-password",
        { email }
      );

      return res.data;

    } catch (error) {

      throw (
        error.response?.data || {
          message:
            "Failed to send reset email",
        }
      );

    }
  };


// RESET PASSWORD
export const resetPassword =
  async (
    token,
    newPassword
  ) => {
    try {

      const res = await API.put(
        `/auth/reset-password/${token}`,
        {
          password: newPassword,
        }
      );

      return res.data;

    } catch (error) {

      throw (
        error.response?.data || {
          message:
            "Password reset failed",
        }
      );

    }
  };