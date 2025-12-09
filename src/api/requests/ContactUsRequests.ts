import axiosInstance from "../axiosInstance";
import type { ContactUsPayload, ContactUsResponse } from "../modules/ContactUsTypes";

export async function sendContactUsRequest(
  data: ContactUsPayload
) {
  const res = await axiosInstance.post(
    "/GENFeedBack/PostAnonymous",
    data
  );

  return res.data;
}