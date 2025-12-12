import { AWS_CONFIG } from "../env.config";

export const awsAmplifyConfig = {
  aws_project_region: AWS_CONFIG.aws_project_region,
  aws_cognito_region: AWS_CONFIG.aws_cognito_region,
  aws_user_pools_id: AWS_CONFIG.aws_user_pools_id,
  aws_user_pools_web_client_id: AWS_CONFIG.aws_user_pools_web_client_id,

  aws_cognito_username_attributes: [],
  aws_cognito_social_providers: [],
  aws_cognito_signup_attributes: ["PHONE_NUMBER", "EMAIL"],
  aws_cognito_mfa_configuration: "OFF",
  aws_cognito_mfa_types: [],
  // aws_cognito_password_protection_settings: {
  // 	passwordPolicyMinLength: 8,
  // 	passwordPolicyCharacters: ['REQUIRES_LOWERCASE', 'REQUIRES_UPPERCASE', 'REQUIRES_NUMBERS', 'REQUIRES_SYMBOLS']
  // },
  aws_cognito_verification_mechanisms: ["EMAIL", "PHONE_NUMBER"],
};
