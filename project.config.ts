export type Environment = 'QAS' | 'PROD';


export interface UserCredentials {
  username: string;
  password: string;
}

export interface ProjectConfig {
  environment: Environment;
  baseUrls: Record<Environment, string>;
  credentials: Record<Environment, UserCredentials>;
}


export const config: ProjectConfig = {
  environment: process.env.TEST_ENV === 'PROD' ? 'PROD' : 'QAS',
  baseUrls: {
    QAS: 'https://www.amazon.com', // Using Amazon.com for both QAS and PROD
    PROD: 'https://www.amazon.com',
  },
  credentials: {
    QAS: {
      username: 'your_qas_email@example.com', // Replace with your QAS Amazon email
      password: 'your_qas_password', // Replace with your QAS Amazon password
    },
    PROD: {
      username: 'your_prod_email@example.com', // Replace with your PROD Amazon email
      password: 'your_prod_password', // Replace with your PROD Amazon password
    },
  },
};


export function getBaseUrl(): string {
  return config.baseUrls[config.environment];
}

export function getCredentials(): UserCredentials {
  return config.credentials[config.environment];
}
