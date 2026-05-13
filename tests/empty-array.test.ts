import { test, expect } from '@playwright/test';
import { StatusCodes } from "http-status-codes";

let baseURL: string = 'http://localhost:3000/users';

test.describe('User management API - Initial State', () => {

    test('all users: should return empty array when no users', async ({ request }) => {
        const response = await request.get(`${baseURL}`);

        expect(response.status()).toBe(StatusCodes.OK);

        const responseBody = await response.json();
        expect(Array.isArray(responseBody)).toBe(true);
        expect(responseBody.length).toBe(0);

        const text = await response.text();
        expect(text).toBe('[]');
    });

});