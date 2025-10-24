import '@testing-library/jest-dom';
import fetchMock from 'jest-fetch-mock';
import 'whatwg-fetch';
import { TextEncoder, TextDecoder } from 'util';


fetchMock.enableMocks();

if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder as typeof global.TextEncoder;
}

if (typeof global.TextDecoder === 'undefined') {
  global.TextDecoder = TextDecoder as typeof global.TextDecoder;
}