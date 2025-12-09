export type FeedbackTypesEnum = 1 | 2 | 3 | 4;

export type ContactUsPayload = {
  name: string;
  phone: string;
  email: string;
  job: string;
  organization: string;
  relation: string;
  message: string;
};

export type ContactUsResponse = {
  success: boolean;
  message: string;
};

export interface Feedback {
  id: number;
  name: string;
  firstName: string;
  secondName: string;
  thirdName: string;
  dateCreatedModel: string; 
  dateUpdated: string;      
  comment: string;
  rate: number;
  telephone: string;
  mobile: string;
  email: string;
  brandId?: number | null;
  branchId?: number | null;
  employeeId?: number | null;
  type: FeedbackTypesEnum;
  employeeName: string;
  brandName: string;
  branchName: string;
  subject: string;
  statusId?: number | null;
  feedBackCategoryId?: number | null;
  feedBackCategoryName: string;

  hide: boolean;
  processId?: number | null;
  processName: string;
  lastUpdatedById: string;
  lastUpdatedByName: string;
}
