targetScope = 'subscription'
var policy = loadJsonContent('policy.json')
resource definition 'Microsoft.Authorization/policyDefinitions@2023-04-01' = {
  name: 'audit-group-owner'
  properties: policy
}
resource assignment 'Microsoft.Authorization/policyAssignments@2022-06-01' = {
  name: 'audit-group-owner'
  properties: {
    policyDefinitionId: definition.id
    displayName: policy.displayName
  }
}