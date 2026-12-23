# Subscription governance for a landing zone

An operations team needs an owner for each resource group before it can route cost and incident reports.

## Design

Azure Policy evaluates resource properties. All mode includes resource groups. A policy definition holds the rule and an assignment binds it to a scope.

Start with an audit assignment at one subscription. Review findings with owners before considering wider management group scope. This is the ownership control within a larger landing zone.

## Implementation

main.bicep loads policy.json. The rule targets only resource groups where the owner tag is absent or empty. test.mjs interprets the operators used here against local fixtures.

## Trade-off

Deny would stop an untagged creation but could disrupt existing deployment pipelines. Audit exposes the size of the problem first.

## Troubleshooting

For an unexpected finding, verify the assignment scope and exemptions, inspect the resource group itself and allow time for evaluation. Whitespace and invalid team names remain gaps.

## Reproduce locally

Run from this directory with Node.js 24. The check uses synthetic inputs and does not need Azure credentials.

```sh
node test.mjs
```

Missing and empty values triggered findings. A tagged group and an unrelated VM did not. The fixture interpreter covers only these operators.

This is an offline lab. Azure resources have not been deployed. The Bicep template has not been compiled.

## Design review

**Why not inherit a tag from the subscription?** Shared subscriptions can contain resources owned by several teams. A common default could conceal missing accountability.
