import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovHppanchayat implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Hppanchayat',
                name: 'N8nDevApisetuGovHppanchayat',
                icon: { light: 'file:./apisetu-gov-hppanchayat.svg', dark: 'file:./apisetu-gov-hppanchayat.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Himachal Pradesh\'s Parivar Patra portal issues online certificates for DigiLocker integration.',
                defaults: { name: 'Apisetu Gov Hppanchayat' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovHppanchayatApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
