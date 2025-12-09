import type { NewsItem } from "../modules/NewsTypes";
import axiosInstance from "../axiosInstance";

export const getNewsItem = async () :Promise<NewsItem[]> => {
    const response = await axiosInstance.get ("/Wikis/GetNews");
    return response.data;
}
