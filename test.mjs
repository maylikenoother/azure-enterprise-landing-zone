import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const policy = JSON.parse(readFileSync(new URL('policy.json', import.meta.url)))
assert.equal(policy.policyRule.then.effect,'audit')
assert.equal(policy.mode,'All')
function matches(rule, fields) {
  if (rule.allOf) return rule.allOf.every(x => matches(x, fields))
  if (rule.anyOf) return rule.anyOf.some(x => matches(x, fields))
  if ('exists' in rule) return String(Object.hasOwn(fields,rule.field)) === rule.exists
  if ('equals' in rule) return fields[rule.field] === rule.equals
  throw Error('Unsupported policy condition')
}
const group = {type:'Microsoft.Resources/subscriptions/resourceGroups'}
for (const [resource,expected] of [[group,true],[{...group,'tags[owner]':''},true],
  [{...group,'tags[owner]':'platform'},false],[{type:'Microsoft.Compute/virtualMachines'},false]]) {
  assert.equal(matches(policy.policyRule.if,resource),expected)
}
console.log('PASS: missing, empty, assigned and out-of-scope cases')