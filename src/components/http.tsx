export const apiUrl = "http://localhost:8001/api/";
export const token = () => {
  const userInfo: string = localStorage.getItem("userInfo")!;
  const data = JSON.parse(userInfo);
  return data.token;
};
