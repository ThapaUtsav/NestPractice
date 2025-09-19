import { LoggingInterceptor } from './intercept.interceptor';

describe('InterceptInterceptor', () => {
  it('should be defined', () => {
    expect(new LoggingInterceptor()).toBeDefined();
  });
});
