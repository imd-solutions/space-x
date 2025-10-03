const API_URL = "https://api.spacexdata.com/v4";

export const getLaunches = async () => {
    const res = await fetch(`${API_URL}/launches`);
    return res.json();
};

export const getNextLaunch = async () => {
    const res = await fetch(`${API_URL}/launches/next`);
    return res.json();
};

export const getRockets = async () => {
    const res = await fetch(`${API_URL}/rockets`);
    return res.json();
};

export const getRocket = async (rocket: string) => {
    const res = await fetch(`${API_URL}/rockets/${rocket}`);
    return res.json();
};

export const getCompany = async () => {
    const res = await fetch(`${API_URL}/company`);
    return res.json();
};
