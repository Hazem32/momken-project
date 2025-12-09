import type { CardItem } from "../modules/ActivitiesTypes";
import axiosInstance from "../axiosInstance";

export const getCardItem = async () :Promise<CardItem[]> => {
    const response = await axiosInstance.get ("/Wikis/GetByCatName/Activities");
    return response.data;
}