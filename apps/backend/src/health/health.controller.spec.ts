import { HealthController } from './health.controller';

describe('HealthController', () => {
  let healthController: HealthController;

  beforeEach(() => {
    healthController = new HealthController();
  });

  describe('health', () => {
    it('should report that the application is healthy', () => {
      expect(healthController.getHealth()).toEqual({ status: 'ok' });
    });
  });
});
