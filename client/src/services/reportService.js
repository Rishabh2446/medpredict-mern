import API from "./api";

export const createReport = (data) => {
    return API.post("/report/create", data);
};

export const getMyReports = () => {
    return API.get("/report/myreports");
};