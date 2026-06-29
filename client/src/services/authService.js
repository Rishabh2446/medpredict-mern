import API from "./api";

export const signupUser = (formData) => {
    return API.post("/auth/signup", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

export const loginUser = (data) => {
    return API.post("/auth/login", data);
};