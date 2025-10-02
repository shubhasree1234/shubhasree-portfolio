export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete' | 'write';
  requestResourceData?: any;
};

export class FirestorePermissionError extends Error {
  constructor(public context: SecurityRuleContext) {
    const message = `
FirestoreError: Missing or insufficient permissions: The following request was denied by Firestore Security Rules:
{
  "auth": {
    "uid": "...",
    "token": {
      "name": "...",
      "picture": "...",
      "email": "...",
      "email_verified": ...
    }
  },
  "method": "${context.operation}",
  "path": "/databases/(default)/documents/${context.path}",
  "request": {
    "resource": {
      "data": ${JSON.stringify(context.requestResourceData, null, 2)}
    }
  }
}`;

    super(message);
    this.name = 'FirestorePermissionError';
  }
}
