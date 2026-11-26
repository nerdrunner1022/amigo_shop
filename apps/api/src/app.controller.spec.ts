import { AppController } from './app.controller.js';

describe('AppController', () => {
  describe('root', () => {
    it('returns a healthy status', () => {
      const appController = new AppController();
      expect(appController.getHealth()).toEqual({ status: 'ok' });
    });
  });
});
