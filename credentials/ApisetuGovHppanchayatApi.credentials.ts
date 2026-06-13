import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovHppanchayatApi implements ICredentialType {
        name = 'N8nDevApisetuGovHppanchayatApi';

        displayName = 'Apisetu Gov Hppanchayat API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovHppanchayat/apisetu-gov-hppanchayat.svg', dark: 'file:../nodes/ApisetuGovHppanchayat/apisetu-gov-hppanchayat.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/hppanchayat/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/hppanchayat/v3',
                        description: 'The base URL of your Apisetu Gov Hppanchayat API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
