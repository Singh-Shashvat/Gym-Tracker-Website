export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
export const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY;

export const AWS_CONFIG = {
  aws_project_region: import.meta.env.VITE_APP_AWS_PROJECT_REGION_DEV,
  aws_cognito_region: import.meta.env.VITE_APP_AWS_COGNITO_REGION_DEV,
  aws_user_pools_id: import.meta.env.VITE_APP_AWS_USER_POOLS_ID,
  aws_user_pools_web_client_id: import.meta.env
    .VITE_APP_AWS_USER_POOLS_WEB_CLIENT_ID,
};

export const GOOGLE_CONFIG = {
  googleMapsApiKey: import.meta.env.VITE_APP_PUBLIC_GOOGLE_MAPS_API_KEY,
  calendlyLink:
    import.meta.env.VITE_APP_CALENDLY_LINK ||
    "https://calendly.com/ibrahim-rebound/30min?hide_event_type_details=1&background_color=f7f7f7",
};

export const WORDPRESS_CONFIG = {
  wordpressDomain: import.meta.env.VITE_APP_WORDPRESS_DOMAIN,
  wordpressDemoVideoPath: import.meta.env.VITE_APP_WORDPRESS_DEMO_VIDEO_PATH,
};
