import axios from "axios";
export const login = async (data) => {
  const response = await axios.post(
    "http://localhost:9000/api/v1/user/login",
    { email: data.email, password: data.password },
    { withCredentials: true }
  );
  return response.data;
};

export const signUp = async (data) => {
  const response = await axios.post(
    "http://localhost:9000/api/v1/user/sign-up",
    {
      name: data.name,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
    },
    {
      withCredentials: true,
    }
  );

  return response.data;
};
