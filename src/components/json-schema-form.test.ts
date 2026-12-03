import {describe,expect,it} from 'vitest';
import {initialSchemaValue,validateSchemaValue} from './json-schema-form';

describe('connector JSON Schema forms',()=>{
  const schema={type:'object',required:['host','port','credentials'],properties:{host:{type:'string'},port:{type:'integer',default:5432},credentials:{type:'object',required:['username','password'],properties:{username:{type:'string'},password:{type:'string',airbyte_secret:true}}},hidden:{type:'string',airbyte_hidden:true}}};
  it('builds defaults and nested object values',()=>{expect(initialSchemaValue(schema)).toEqual({port:5432,credentials:{}});});
  it('validates required nested values and types',()=>{expect(validateSchemaValue(schema,{host:'db',port:'5432',credentials:{username:'airbyte'}})).toEqual(['credentials.password is required','port must be an integer']);});
  it('ignores hidden fields',()=>{expect(initialSchemaValue(schema)).not.toHaveProperty('hidden');});
});
