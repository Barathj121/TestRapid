/**
 * AboutMeData
 */
export type AboutMeData = {
  shortDescription: string;
  longDescription: string;
};

/**
 * AboutMeInfo
 */
export type AboutMe = {
  aboutMeInfo: {
    biography: AboutMeData[];
    experience: AboutMeData[];
  };
};

/**
 * RecommendationData
 */
export type RecommendationData = {
  Description: string;
  initials: string;
  Justification: string;
};

/**
 * RecommendationInfo
 */
export type Recommendation = {
  recommendationInfo: {
    record1: RecommendationData[];
    record2: RecommendationData[];
  };
};
/**
 * OrganizationData
 */
export type OrganizationData = {
  Description: string;
  initials: string;
  SubmissionDate: string;
};
/**
 * OrganizationInfo
 */
export type Organization = {
  organizationInfo: {
    purchases: OrganizationData[];
  };
};

/**
 * Activity Data
 */
export type ActivityData = {
  Description: string;
  Justification: string;
};

/**
 * ActivityInfo
 */
export type Activity = {
  activityInfo: {
    pendingActivities: ActivityData[];
    pinnedActivities: ActivityData[];
  };
};

/**
 * AboutMeSection type
 */
export type Section<T> = {
  data: T[];
  title?: string;
};
