import type {goals, counters, values, cards, CarouselItem, Protocol } from "@/api/modules/HomeTypes"
import axiosInstance from "../axiosInstance";

export const getGoals = async () :Promise<goals[]> => {
    const response = await axiosInstance.get ("/goals");
    return response.data;
}

export const getCounters = async () :Promise<counters[]> => {
    const response = await axiosInstance.get ("/counters");
    return response.data;
}

export const getValues = async () :Promise<values[]> => {
    const response = await axiosInstance.get ("/values");
    return response.data;
}

export const getCards = async () :Promise<cards[]> => {
    const response = await axiosInstance.get ("/cards");
    return response.data;
}

export const getCarousel = async () :Promise<CarouselItem[]> => {
    const response = await axiosInstance.get ("/Carousel");
    return response.data;
}

export const getProtocol = async () :Promise<Protocol[]> => {
    const response = await axiosInstance.get ("/Protocol");
    return response.data;
}

