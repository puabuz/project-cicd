import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/index__.js';
 
describe('GET /ping', () => {
  it('should return pong', async () => {
    //if(process.version.startsWith('v24')){
    //  throw new Error('Node < 24 version')
    //}
    console.log('-------------------------------')
    console.log('XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX')
    console.log(process.version.startsWith('v24'))
    console.log('-------------------------------')
    const res = await request(app).get('/ping');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('pong');
  });
});